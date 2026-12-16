import { encoding } from "@wormhole-foundation/sdk-base";

// A hand-written protobuf encoding of a created event blob (transaction.proto), for tests that
// need a blob with chosen signatories. The create argument is opaque.

function varint(value: number | bigint): number[] {
  let remaining = BigInt(value);
  const bytes: number[] = [];
  do {
    let byte = Number(remaining & 0x7fn);
    remaining >>= 7n;
    if (remaining > 0n) byte |= 0x80;
    bytes.push(byte);
  } while (remaining > 0n);
  return bytes;
}

const tag = (field: number, wireType: number) =>
  varint((field << 3) | wireType);
const bytesField = (field: number, bytes: number[] | Uint8Array) => [
  ...tag(field, 2),
  ...varint(bytes.length),
  ...bytes,
];
const stringField = (field: number, text: string) =>
  bytesField(field, encoding.bytes.encode(text));

export interface MockBlobContract {
  contractId: string;
  /** "<package id>:<module>:<entity>" */
  templateId: string;
  signatories: string[];
  packageName?: string;
}

/** The base64 created event blob of a contract with the given envelope */
export function mockCreatedEventBlob(contract: MockBlobContract): string {
  const [packageId, module, entity] = contract.templateId.split(":") as [
    string,
    string,
    string,
  ];
  const identifier = [
    ...stringField(1, packageId),
    ...module.split(".").flatMap((segment) => stringField(2, segment)),
    ...entity.split(".").flatMap((segment) => stringField(3, segment)),
  ];
  const createdAt = new Uint8Array(8);
  new DataView(createdAt.buffer).setBigInt64(0, 1_732_000_000_000_000n, true);
  const fatContractInstance = [
    ...bytesField(1, encoding.hex.decode(contract.contractId)),
    ...stringField(2, contract.packageName ?? "mock-registry"),
    ...bytesField(3, identifier),
    ...bytesField(4, [0x0a, 0x03, 0xff, 0xfe, 0xfd]),
    ...[...contract.signatories]
      .sort()
      .flatMap((party) => stringField(5, party)),
    ...tag(7, 1),
    ...createdAt,
    ...bytesField(8, [0x01, 0x02]),
    ...bytesField(9, [...varint(1), ...varint(0), ...varint(0)]),
  ];
  return encoding.b64.encode(
    new Uint8Array([
      ...stringField(1, "2.1"),
      ...bytesField(2, fatContractInstance),
    ])
  );
}

/** A disclosed contract of a registry answer, with a blob that matches it */
export function mockRegistryContract(
  contract: MockBlobContract,
  synchronizerId: string
) {
  return {
    templateId: contract.templateId,
    contractId: contract.contractId,
    createdEventBlob: mockCreatedEventBlob(contract),
    synchronizerId,
  };
}
