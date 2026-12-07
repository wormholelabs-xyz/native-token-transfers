// Recipient account read for the Solana send recipient check, on a web3.js connection.
import { PublicKey } from "@solana/web3.js";

import {
  SOLANA_ACCOUNT_DATA_BYTES_MAX,
  type SolanaRecipientAddressReader,
} from "./solana-recipient.js";
import { hex32FromBytes, hex32ToBytes } from "./types.js";

/** The web3.js Connection method that buildSolanaRecipientAddressReader reads. */
export interface SolanaRecipientAccountConnection {
  getAccountInfo(
    address: PublicKey,
    commitment: "confirmed"
  ): Promise<{
    owner: PublicKey;
    executable: boolean;
    data: Uint8Array;
  } | null>;
}

export function buildSolanaRecipientAddressReader(
  connection: SolanaRecipientAccountConnection
): SolanaRecipientAddressReader {
  return {
    async readRecipientAddressState(recipient) {
      const recipientAddress = new PublicKey(hex32ToBytes(recipient));
      const account = await connection.getAccountInfo(
        recipientAddress,
        "confirmed"
      );
      if (account && account.data.length > SOLANA_ACCOUNT_DATA_BYTES_MAX)
        throw new Error(
          `account data is ${account.data.length} bytes; the runtime maximum is ${SOLANA_ACCOUNT_DATA_BYTES_MAX}`
        );
      return {
        account: account
          ? {
              ownerProgram: hex32FromBytes(account.owner.toBytes()),
              executable: account.executable,
              accountData: account.data,
            }
          : undefined,
        addressIsOnCurve: PublicKey.isOnCurve(recipientAddress.toBytes()),
      };
    },
  };
}
