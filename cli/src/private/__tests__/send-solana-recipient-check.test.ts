import { afterAll, describe, expect, test } from "bun:test";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { encoding } from "@wormhole-foundation/sdk-base";

import { runSend, type SendArguments } from "../commands.js";
import {
  SOLANA_SYSTEM_PROGRAM_ID,
  SPL_TOKEN_PROGRAM_ID,
  type SolanaRecipientAddressReader,
  type SolanaRecipientAddressState,
} from "../solana-recipient.js";
import { hex32ToBytes, parseHex32, type Hex32 } from "../types.js";
import { retiredCanburnRegistryJson } from "./fixtures/registry.js";

const TOKEN_ACCOUNT_BYTES = 165;
const RECIPIENT_HEX32 = parseHex32("aa".repeat(32));
const RECIPIENT_BASE58 = encoding.b58.encode(hex32ToBytes(RECIPIENT_HEX32));

const registryDirectory = fs.mkdtempSync(
  path.join(os.tmpdir(), "ntt-send-recipient-")
);
const registryPath = path.join(registryDirectory, "registry.json");
fs.writeFileSync(registryPath, JSON.stringify(retiredCanburnRegistryJson()));
afterAll(() => fs.rmSync(registryDirectory, { recursive: true, force: true }));

const TOKEN_ACCOUNT_STATE: SolanaRecipientAddressState = {
  account: {
    ownerProgram: SPL_TOKEN_PROGRAM_ID,
    executable: false,
    accountData: new Uint8Array(TOKEN_ACCOUNT_BYTES),
  },
  addressIsOnCurve: false,
};
const PREFUNDED_OFF_CURVE_STATE: SolanaRecipientAddressState = {
  account: {
    ownerProgram: SOLANA_SYSTEM_PROGRAM_ID,
    executable: false,
    accountData: new Uint8Array(0),
  },
  addressIsOnCurve: false,
};

function readerReturning(addressState: SolanaRecipientAddressState) {
  const readRecipients: Hex32[] = [];
  const reader: SolanaRecipientAddressReader = {
    async readRecipientAddressState(recipient) {
      readRecipients.push(recipient);
      return addressState;
    },
  };
  return { reader, readRecipients };
}

describe("runSend to Solana", () => {
  test.each([
    [
      "Canton",
      "a token-account",
      TOKEN_ACCOUNT_STATE,
      /is not a wallet: it is a token account/,
    ],
    [
      "Ethereum",
      "a token-account",
      TOKEN_ACCOUNT_STATE,
      /is not a wallet: it is a token account/,
    ],
    [
      "Canton",
      "a prefunded off-curve",
      PREFUNDED_OFF_CURVE_STATE,
      /is not a wallet: it is off the ed25519 curve/,
    ],
    [
      "Ethereum",
      "a prefunded off-curve",
      PREFUNDED_OFF_CURVE_STATE,
      /is not a wallet: it is off the ed25519 curve/,
    ],
  ] as const)(
    "%s -> Solana: %s recipient stops the send before the confirmation",
    async (sourceChain, _recipientName, addressState, expectedError) => {
      const { reader, readRecipients } = readerReturning(addressState);
      const sendArguments: SendArguments = {
        deployments: registryPath,
        deployment: "canburn",
        amount: "1",
        from: sourceChain,
        to: "Solana",
        recipient: RECIPIENT_BASE58,
        acceptRawRecipient: false,
        acceptUnchecksummedAddress: false,
        forceUnjournaledRetry: false,
        dryRun: false,
        yes: false,
      };
      await expect(
        runSend(sendArguments, {
          connectSolanaRecipientAddressReader: async () => reader,
        })
      ).rejects.toThrow(expectedError);
      expect(readRecipients).toEqual([RECIPIENT_HEX32]);
    }
  );
});
