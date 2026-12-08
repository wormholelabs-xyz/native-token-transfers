// Recipient account read for the Solana send recipient check, on a @solana/kit RPC.
import {
  getAddressDecoder,
  getAddressEncoder,
  isOffCurveAddress,
  type GetAccountInfoApi,
  type Rpc,
} from "@solana/kit";

import { bytesOfSolanaRpcBase64Data } from "./solana-rpc.js";
import {
  SOLANA_ACCOUNT_DATA_BYTES_MAX,
  type SolanaRecipientAddressReader,
} from "./solana-recipient.js";
import { hex32FromBytes, hex32ToBytes } from "./types.js";

export function buildSolanaRecipientAddressReader(
  rpc: Rpc<GetAccountInfoApi>
): SolanaRecipientAddressReader {
  return {
    async readRecipientAddressState(recipient) {
      const recipientAddress = getAddressDecoder().decode(
        hex32ToBytes(recipient)
      );
      const { value: account } = await rpc
        .getAccountInfo(recipientAddress, {
          commitment: "confirmed",
          encoding: "base64",
        })
        .send();
      const accountData = account
        ? bytesOfSolanaRpcBase64Data(account.data)
        : undefined;
      if (accountData && accountData.length > SOLANA_ACCOUNT_DATA_BYTES_MAX)
        throw new Error(
          `account data is ${accountData.length} bytes; the runtime maximum is ${SOLANA_ACCOUNT_DATA_BYTES_MAX}`
        );
      return {
        account:
          account && accountData
            ? {
                ownerProgram: hex32FromBytes(
                  Uint8Array.from(getAddressEncoder().encode(account.owner))
                ),
                executable: account.executable,
                accountData,
              }
            : undefined,
        addressIsOnCurve: !isOffCurveAddress(recipientAddress),
      };
    },
  };
}
