// Writes fixtures/sandbox.ts from the file of a recorded integration run
// (CANTON_NTT_FIXTURE_OUT of ../integration/sandbox.test.ts):
//
//   bun canton/ts/__tests__/fixtures/writeSandboxFixtures.ts <recording.json>
//   bun run prettier --write canton/ts/__tests__/fixtures
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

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
    releaseBelowLedger: {
      vaa: namedValue(recording, "releaseBelowLedgerVaa"),
      replayError: namedValue(recording, "releaseBelowLedgerReplayError"),
    },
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
      ...flowAt(recording, "proposeFlow"),
      managers: namedValue(recording, "proposeManagers"),
    },
    accept: {
      envelope: namedValue(recording, "acceptEnvelope"),
      ...flowAt(recording, "acceptFlow"),
      managers: namedValue(recording, "acceptManagers"),
    },
    acceptBack: {
      ...flowAt(recording, "acceptBackFlow"),
      managers: namedValue(recording, "acceptBackManagers"),
    },
  };
}

const SANDBOX_HEADER = `// Recorded on a local Canton 3.7.3 sandbox (dpm sandbox) with the NTT flow service
// (canton/disclosure/service) and the core disclosure service (guardiand canton-disclosure-service)
// in front of it: the setup of __tests__/integration/daml (SdkSetup:sdkSetup), then the integration
// test (__tests__/integration/sandbox.test.ts) with CANTON_NTT_FIXTURE_OUT set. Party ids and
// contract ids are from that sandbox only.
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
  fs.writeFileSync(
    path.join(FIXTURES_DIR, "sandbox.ts"),
    `${SANDBOX_HEADER}export const SANDBOX = ${JSON.stringify(sandbox, null, 2)};\n`
  );
}

main();
