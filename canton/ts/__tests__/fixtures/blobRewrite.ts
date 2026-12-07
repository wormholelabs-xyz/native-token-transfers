// Protobuf rewriting of a recorded created event blob (Versioned { version, payload: FatContractInstance }),
// for contract states beyond the recorded run. The rewritten blob keeps the recorded contract id.
import { Buffer } from "node:buffer";

const WIRE_VARINT = 0;
const WIRE_FIXED64 = 1;
const WIRE_LENGTH_DELIMITED = 2;
const VERSIONED_PAYLOAD = 2;
const FAT_CONTRACT_CREATE_ARG = 4;
const FAT_CONTRACT_NON_MAINTAINER_SIGNATORIES = 5;
const FAT_CONTRACT_NON_SIGNATORY_STAKEHOLDERS = 6;
const VALUE_PARTY = 7;
const VALUE_OPTIONAL = 10;
const VALUE_RECORD = 13;
const RECORD_FIELDS = 1;
const RECORD_FIELD_VALUE = 1;
const OPTIONAL_VALUE = 1;

/** Fields of the ntt 0.12.0 NttManager record; pendingAdmin is the last */
const NTT_MANAGER_FIELD_COUNT = 18;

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

function partyValue(party: string): Uint8Array {
  return serializeProto([
    lengthDelimited(VALUE_PARTY, new TextEncoder().encode(party)),
  ]);
}

/**
 * An NttManager blob recorded with pendingAdmin None (dropped as a trailing None), re-encoded with
 * pendingAdmin = Some(pendingAdmin) and that party as an observer, as ProposeAdminTransfer leaves it.
 */
export function withNttManagerPendingAdmin(
  blob: string,
  pendingAdmin: string
): string {
  return rewriteFatContract(blob, (fields) => {
    const withArgument = fields.map((entry) => {
      if (entry.field !== FAT_CONTRACT_CREATE_ARG) return entry;
      const record = onlyField(parseProto(entry.content), VALUE_RECORD);
      const recordFields = parseProto(record.content);
      if (recordFields.length !== NTT_MANAGER_FIELD_COUNT - 1)
        throw new Error(
          `the NttManager has ${recordFields.length} fields, expected ${NTT_MANAGER_FIELD_COUNT - 1} (pendingAdmin None)`
        );
      const someParty = serializeProto([
        lengthDelimited(
          VALUE_OPTIONAL,
          serializeProto([
            lengthDelimited(OPTIONAL_VALUE, partyValue(pendingAdmin)),
          ])
        ),
      ]);
      recordFields.push(
        lengthDelimited(
          RECORD_FIELDS,
          serializeProto([lengthDelimited(RECORD_FIELD_VALUE, someParty)])
        )
      );
      return lengthDelimited(
        FAT_CONTRACT_CREATE_ARG,
        serializeProto([
          lengthDelimited(VALUE_RECORD, serializeProto(recordFields)),
        ])
      );
    });
    const lastSignatory = withArgument.findLastIndex(
      (entry) => entry.field === FAT_CONTRACT_NON_MAINTAINER_SIGNATORIES
    );
    if (lastSignatory < 0) throw new Error("the blob has no signatories");
    withArgument.splice(
      lastSignatory + 1,
      0,
      lengthDelimited(
        FAT_CONTRACT_NON_SIGNATORY_STAKEHOLDERS,
        new TextEncoder().encode(pendingAdmin)
      )
    );
    return withArgument;
  });
}
