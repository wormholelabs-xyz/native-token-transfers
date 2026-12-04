// Writes fixtures/sandbox.ts and fixtures/derived.ts from the file of a recorded integration run
// (CANTON_NTT_FIXTURE_OUT of ../integration/sandbox.test.ts):
//
//   bun canton/ts/__tests__/fixtures/writeSandboxFixtures.ts <recording.json>
//   bun run prettier --write canton/ts/__tests__/fixtures
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readCreatedEventBlob } from "@wormhole-foundation/sdk-canton";

interface RecordedExchange {
  url: string;
  method: string;
  request?: unknown;
  status: number;
  body: unknown;
}

interface Recording {
  setup: {
    guardianGovernance: string;
    burning: { managerAddress: string };
    locking: { managerAddress: string };
    [key: string]: unknown;
  };
  named: { [key: string]: unknown };
  recorded: RecordedExchange[];
}

interface Envelope {
  commandId: string;
  commands: Array<{ ExerciseCommand?: { contractId: string } }>;
  [key: string]: unknown;
}

const FIXTURES_DIR = path.dirname(fileURLToPath(import.meta.url));
const SUBMIT_PATH = "/v2/commands/submit-and-wait-for-transaction";
const ACTIVE_CONTRACTS_PATH = "/v2/state/active-contracts";
const MANAGERS_PATH = "/v1/managers";

function namedValue(recording: Recording, key: string): unknown {
  const value = recording.named[key];
  if (value === undefined) throw new Error(`the recording has no "${key}"`);
  return value;
}

function namedExchange(recording: Recording, key: string): RecordedExchange {
  const exchange = namedValue(recording, key) as RecordedExchange;
  if (exchange.status !== 200)
    throw new Error(`"${key}" has status ${exchange.status}, expected 200`);
  return exchange;
}

function committedSubmitIndex(recording: Recording, commandId: string): number {
  const indexes = recording.recorded.flatMap((exchange, index) =>
    exchange.url === SUBMIT_PATH &&
    exchange.status === 200 &&
    (exchange.request as { commands?: { commandId?: string } } | undefined)
      ?.commands?.commandId === commandId
      ? [index]
      : []
  );
  if (indexes.length !== 1)
    throw new Error(
      `${indexes.length} committed submissions of ${commandId}, expected 1`
    );
  return indexes[0]!;
}

function lastExchangeBefore(
  recording: Recording,
  beforeIndex: number,
  matches: (exchange: RecordedExchange) => boolean,
  description: string
): RecordedExchange {
  for (let index = beforeIndex - 1; index >= 0; index--) {
    const exchange = recording.recorded[index]!;
    if (matches(exchange)) {
      if (exchange.status !== 200)
        throw new Error(
          `the ${description} read has status ${exchange.status}`
        );
      return exchange;
    }
  }
  throw new Error(`no ${description} read before exchange ${beforeIndex}`);
}

/**
 * The reads a committed command was built from: the last flow of its kind for its manager, the last
 * /v1/managers and the last active-contracts read before the submission, and the submission's transaction.
 */
function committedOperation(
  recording: Recording,
  envelopeKey: string,
  flowName: "transfer" | "mint" | "release",
  managerAddress: string
) {
  const envelope = namedValue(recording, envelopeKey) as Envelope;
  const submitIndex = committedSubmitIndex(recording, envelope.commandId);
  const flowPrefix = `/v1/flows/${flowName}?manager=${managerAddress}`;
  const flow = lastExchangeBefore(
    recording,
    submitIndex,
    (exchange) => exchange.url.startsWith(flowPrefix),
    flowPrefix
  );
  const managers = lastExchangeBefore(
    recording,
    submitIndex,
    (exchange) => exchange.url === MANAGERS_PATH,
    MANAGERS_PATH
  );
  const holdings = lastExchangeBefore(
    recording,
    submitIndex,
    (exchange) => exchange.url === ACTIVE_CONTRACTS_PATH,
    ACTIVE_CONTRACTS_PATH
  );
  const transaction = (
    recording.recorded[submitIndex]!.body as {
      transaction: { commandId: string };
    }
  ).transaction;
  if (transaction.commandId !== envelope.commandId)
    throw new Error(`the transaction of ${envelopeKey} has another command id`);
  return {
    envelope,
    flowUrl: flow.url,
    flow: flow.body,
    managers: managers.body,
    holdings: holdings.body,
    transaction,
  };
}

function flowAt(recording: Recording, key: string) {
  const exchange = namedExchange(recording, key);
  return { flowUrl: exchange.url, flow: exchange.body };
}

function mintNotFound(recording: Recording): unknown {
  const notFound = recording.recorded.filter(
    (exchange) =>
      exchange.url.startsWith("/v1/flows/mint?") && exchange.status === 404
  );
  if (notFound.length !== 1)
    throw new Error(`${notFound.length} mint flows answered 404, expected 1`);
  return notFound[0]!.body;
}

function sandboxFixture(recording: Recording) {
  const setup = recording.setup;
  const stale = namedValue(recording, "staleRejection") as RecordedExchange;
  return {
    setup: recording.setup,
    managers: namedValue(recording, "managers"),
    burnTransfer: committedOperation(
      recording,
      "burnTransferEnvelope",
      "transfer",
      setup.burning.managerAddress
    ),
    lockTransfer: committedOperation(
      recording,
      "lockTransferEnvelope",
      "transfer",
      setup.locking.managerAddress
    ),
    mint: {
      ...committedOperation(
        recording,
        "mintEnvelope",
        "mint",
        setup.burning.managerAddress
      ),
      vaa: namedValue(recording, "mintVaa"),
    },
    release: {
      ...committedOperation(
        recording,
        "releaseEnvelope",
        "release",
        setup.locking.managerAddress
      ),
      vaa: namedValue(recording, "releaseVaa"),
    },
    releaseMissingPreapproval: namedValue(
      recording,
      "releaseMissingPreapproval"
    ),
    mintNotFound: mintNotFound(recording),
    staleRejection: { status: stale.status, body: stale.body },
    mintDuplicateError: namedValue(recording, "mintDuplicateError"),
    mintReplayError: namedValue(recording, "mintReplayError"),
    releaseReplayError: namedValue(recording, "releaseReplayError"),
    releaseBelowLedgerReplayError: namedValue(
      recording,
      "releaseBelowLedgerReplayError"
    ),
    executed: {
      vaa: namedValue(recording, "executedVaa"),
      before: flowAt(recording, "executedFlowBefore"),
      after: flowAt(recording, "executedFlowAfter"),
    },
    pause: {
      envelope: namedValue(recording, "pauseEnvelope"),
      acs: namedValue(recording, "pauseAcs"),
    },
    unpause: {
      envelope: namedValue(recording, "unpauseEnvelope"),
      acs: namedValue(recording, "pausedAcs"),
      managers: namedValue(recording, "pausedManagers"),
    },
    setPeerFull: {
      envelope: namedValue(recording, "setPeerFullEnvelope"),
      acs: namedValue(recording, "setPeerFullAcs"),
      ...flowAt(recording, "setPeerFullFlow"),
      managers: namedValue(recording, "setPeerFullManagers"),
    },
    setOwner: {
      envelope: namedValue(recording, "setOwnerEnvelope"),
      acs: namedValue(recording, "setOwnerAcs"),
    },
    accept: {
      envelope: namedValue(recording, "acceptEnvelope"),
      acs: namedValue(recording, "acceptAcs"),
      ...flowAt(recording, "acceptFlow"),
      managers: namedValue(recording, "acceptManagers"),
    },
    acceptBack: {
      ...flowAt(recording, "acceptBackFlow"),
      managers: namedValue(recording, "acceptBackManagers"),
    },
  };
}

// Protobuf rewriting of a created event blob (Versioned { version, payload: FatContractInstance }).

const WIRE_VARINT = 0;
const WIRE_FIXED64 = 1;
const WIRE_LENGTH_DELIMITED = 2;
const FAT_CONTRACT_CREATE_ARG = 4;
const FAT_CONTRACT_NON_MAINTAINER_SIGNATORIES = 5;
const VERSIONED_PAYLOAD = 2;
const VALUE_RECORD = 13;
const VALUE_PARTY = 7;
const RECORD_FIELDS = 1;
const RECORD_FIELD_VALUE = 1;

interface ProtoField {
  field: number;
  wireType: number;
  /** The value bytes after the tag and, for a length-delimited field, after the length */
  content: Uint8Array;
}

function readVarint(bytes: Uint8Array, start: number): [number, number] {
  let result = 0;
  let shift = 0;
  for (let position = start; position < start + 10; position++) {
    const byte = bytes[position];
    if (byte === undefined) throw new Error("truncated varint");
    result += (byte & 0x7f) * 2 ** shift;
    shift += 7;
    if (byte < 0x80) return [result, position + 1];
  }
  throw new Error("varint longer than 10 bytes");
}

function encodeVarint(value: number): number[] {
  const bytes: number[] = [];
  let rest = value;
  for (let count = 0; count < 10; count++) {
    if (rest < 0x80) {
      bytes.push(rest);
      return bytes;
    }
    bytes.push(rest % 0x80 | 0x80);
    rest = Math.floor(rest / 0x80);
  }
  throw new Error(`varint ${value} longer than 10 bytes`);
}

function parseProto(bytes: Uint8Array): ProtoField[] {
  const fields: ProtoField[] = [];
  let position = 0;
  while (position < bytes.length) {
    const [tag, afterTag] = readVarint(bytes, position);
    const field = Math.floor(tag / 8);
    const wireType = tag % 8;
    if (wireType === WIRE_VARINT) {
      const [, end] = readVarint(bytes, afterTag);
      fields.push({ field, wireType, content: bytes.subarray(afterTag, end) });
      position = end;
    } else if (wireType === WIRE_FIXED64) {
      fields.push({
        field,
        wireType,
        content: bytes.subarray(afterTag, afterTag + 8),
      });
      position = afterTag + 8;
    } else if (wireType === WIRE_LENGTH_DELIMITED) {
      const [length, start] = readVarint(bytes, afterTag);
      if (start + length > bytes.length) throw new Error("truncated field");
      fields.push({
        field,
        wireType,
        content: bytes.subarray(start, start + length),
      });
      position = start + length;
    } else {
      throw new Error(`unsupported wire type ${wireType}`);
    }
  }
  return fields;
}

function serializeProto(fields: readonly ProtoField[]): Uint8Array {
  const bytes: number[] = [];
  for (const { field, wireType, content } of fields) {
    bytes.push(...encodeVarint(field * 8 + wireType));
    if (wireType === WIRE_LENGTH_DELIMITED)
      bytes.push(...encodeVarint(content.length));
    bytes.push(...content);
  }
  return new Uint8Array(bytes);
}

function lengthDelimited(field: number, content: Uint8Array): ProtoField {
  return { field, wireType: WIRE_LENGTH_DELIMITED, content };
}

function onlyField(fields: readonly ProtoField[], field: number): ProtoField {
  const matching = fields.filter((entry) => entry.field === field);
  if (matching.length !== 1)
    throw new Error(`${matching.length} fields ${field}, expected 1`);
  return matching[0]!;
}

/** Replaces the FatContractInstance of a created event blob */
function rewriteFatContract(
  blob: string,
  rewrite: (fields: ProtoField[]) => ProtoField[]
): string {
  const versioned = parseProto(Buffer.from(blob, "base64"));
  const rewritten = versioned.map((entry) =>
    entry.field === VERSIONED_PAYLOAD
      ? lengthDelimited(
          VERSIONED_PAYLOAD,
          serializeProto(rewrite(parseProto(entry.content)))
        )
      : entry
  );
  return Buffer.from(serializeProto(rewritten)).toString("base64");
}

/** Sets the record field at fieldIndex of the create argument to a Party value */
function withPartyArgument(
  fields: ProtoField[],
  fieldIndex: number,
  party: string
): ProtoField[] {
  return fields.map((entry) => {
    if (entry.field !== FAT_CONTRACT_CREATE_ARG) return entry;
    const record = onlyField(parseProto(entry.content), VALUE_RECORD);
    const recordFields = parseProto(record.content);
    if (recordFields[fieldIndex]?.field !== RECORD_FIELDS)
      throw new Error(`the create argument has no field ${fieldIndex}`);
    const partyValue = serializeProto([
      lengthDelimited(VALUE_PARTY, new TextEncoder().encode(party)),
    ]);
    recordFields[fieldIndex] = lengthDelimited(
      RECORD_FIELDS,
      serializeProto([lengthDelimited(RECORD_FIELD_VALUE, partyValue)])
    );
    return lengthDelimited(
      FAT_CONTRACT_CREATE_ARG,
      serializeProto([
        lengthDelimited(VALUE_RECORD, serializeProto(recordFields)),
      ])
    );
  });
}

/** Replaces the non-maintainer signatories, in place of the first one */
function withSignatories(
  fields: ProtoField[],
  signatories: readonly string[]
): ProtoField[] {
  const first = fields.findIndex(
    (entry) => entry.field === FAT_CONTRACT_NON_MAINTAINER_SIGNATORIES
  );
  if (first < 0) throw new Error("the blob has no signatories");
  const others = fields.filter(
    (entry) => entry.field !== FAT_CONTRACT_NON_MAINTAINER_SIGNATORIES
  );
  others.splice(
    first,
    0,
    ...[...signatories]
      .sort()
      .map((party) =>
        lengthDelimited(
          FAT_CONTRACT_NON_MAINTAINER_SIGNATORIES,
          new TextEncoder().encode(party)
        )
      )
  );
  return others;
}

const PROPOSAL_ADMIN_FIELD_INDEX = 0;

function derivedFixture(
  sandbox: ReturnType<typeof sandboxFixture>,
  guardianGovernance: string
) {
  const proposal = (
    sandbox.accept.acs as Array<{
      contractEntry: {
        JsActiveContract: {
          createdEvent: {
            createdEventBlob: string;
            createArgument: { admin: string };
          };
        };
      };
    }>
  )[0]!.contractEntry.JsActiveContract.createdEvent;
  const admin = proposal.createArgument.admin;
  const recorded = readCreatedEventBlob(proposal.createdEventBlob);
  if (recorded.signatories.join() !== [admin, guardianGovernance].sort().join())
    throw new Error("the recorded proposal is not signed by its admin and gg");
  const byGuardianGovernance = rewriteFatContract(
    proposal.createdEventBlob,
    (fields) =>
      withSignatories(
        withPartyArgument(
          fields,
          PROPOSAL_ADMIN_FIELD_INDEX,
          guardianGovernance
        ),
        [guardianGovernance]
      )
  );
  const withoutGuardianGovernance = rewriteFatContract(
    proposal.createdEventBlob,
    (fields) => withSignatories(fields, [admin])
  );
  if (
    readCreatedEventBlob(byGuardianGovernance).signatories.join() !==
    guardianGovernance
  )
    throw new Error("the derived gg proposal is not signed by gg alone");
  if (
    readCreatedEventBlob(withoutGuardianGovernance).signatories.join() !== admin
  )
    throw new Error(
      "the derived 0.7.x proposal is not signed by its admin alone"
    );
  return { byGuardianGovernance, withoutGuardianGovernance };
}

const SANDBOX_HEADER = `// Recorded on a local Canton 3.7.3 sandbox (dpm sandbox) with the NTT flow service
// (canton/disclosure/service) and the core disclosure service (guardiand canton-disclosure-service)
// in front of it: the setup of __tests__/integration/daml (SdkSetup:sdkSetup), then the integration
// test (__tests__/integration/sandbox.test.ts) with CANTON_NTT_FIXTURE_OUT set. Party ids and
// contract ids are from that sandbox only.
// Regenerate with writeSandboxFixtures.ts; do not edit by hand.
`;

const DERIVED_HEADER = `// Contracts derived from the recorded sandbox run (fixtures/sandbox.ts) for cases the run did not
// record. Each blob is a recorded blob with the named fields re-encoded; the contract id is unchanged.
// Regenerate with writeSandboxFixtures.ts; do not edit by hand.
`;

function main(): void {
  const recordingFile = process.argv[2];
  if (!recordingFile)
    throw new Error("usage: writeSandboxFixtures.ts <recording.json>");
  const recording = JSON.parse(
    fs.readFileSync(recordingFile, "utf8")
  ) as Recording;
  const sandbox = sandboxFixture(recording);
  const derived = derivedFixture(sandbox, recording.setup.guardianGovernance);
  fs.writeFileSync(
    path.join(FIXTURES_DIR, "sandbox.ts"),
    `${SANDBOX_HEADER}export const SANDBOX = ${JSON.stringify(sandbox, null, 2)};\n`
  );
  fs.writeFileSync(
    path.join(FIXTURES_DIR, "derived.ts"),
    `${DERIVED_HEADER}
/**
 * accept.acs[0] (the AdminTransferProposal of SdkOwnedAdmin to SdkOther) with admin = guardianGovernance:
 * the proposal gg makes when it hands the role back. Its only signatory is gg (admin and
 * guardianGovernance are one party).
 */
export const PROPOSAL_BY_GUARDIAN_GOVERNANCE_BLOB = ${JSON.stringify(derived.byGuardianGovernance)};

/** accept.acs[0] signed by its admin alone (the 0.7.x form): guardianGovernance is missing */
export const PROPOSAL_WITHOUT_GUARDIAN_GOVERNANCE_BLOB = ${JSON.stringify(derived.withoutGuardianGovernance)};
`
  );
}

main();
