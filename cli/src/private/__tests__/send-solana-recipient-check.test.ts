import { afterAll, describe, expect, test } from "bun:test";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { encoding } from "@wormhole-foundation/sdk-base";

import { runSend, type SendArguments } from "../commands.js";
import {
  SPL_TOKEN_PROGRAM_ID,
  type SolanaRecipientAddressReader,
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

function tokenAccountReader() {
  const readRecipients: Hex32[] = [];
  const reader: SolanaRecipientAddressReader = {
    async readRecipientAddressState(recipient) {
      readRecipients.push(recipient);
      return {
        account: {
          ownerProgram: SPL_TOKEN_PROGRAM_ID,
          executable: false,
          accountData: new Uint8Array(TOKEN_ACCOUNT_BYTES),
        },
        addressIsOnCurve: false,
      };
    },
  };
  return { reader, readRecipients };
}

describe("runSend to Solana", () => {
  test.each([["Canton"], ["Ethereum"]])(
    "%s -> Solana: a token-account recipient stops the send before the confirmation",
    async (sourceChain) => {
      const { reader, readRecipients } = tokenAccountReader();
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
      ).rejects.toThrow(/is not a wallet: it is a token account/);
      expect(readRecipients).toEqual([RECIPIENT_HEX32]);
    }
  );
});
