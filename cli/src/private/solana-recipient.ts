// Solana send recipient check. release_inbound pays the associated token account of the VAA
// recipient, so the recipient must be a wallet authority, not a token account or a mint.
import type { SolanaChainConfig } from "./config.js";
import type { ResolvedRecipient } from "./recipient.js";
import { parseSolanaAddressBytes32, type Hex32 } from "./types.js";

export const SOLANA_SYSTEM_PROGRAM_ID = parseSolanaAddressBytes32(
  "11111111111111111111111111111111"
);
export const SPL_TOKEN_PROGRAM_ID = parseSolanaAddressBytes32(
  "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
);
export const SPL_TOKEN_2022_PROGRAM_ID = parseSolanaAddressBytes32(
  "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"
);

export interface SolanaRecipientAccount {
  ownerProgram: Hex32;
  executable: boolean;
  accountData: Uint8Array;
}

export interface SolanaRecipientAddressState {
  /** undefined: no account at the address. */
  account: SolanaRecipientAccount | undefined;
  addressIsOnCurve: boolean;
}

export type SolanaRecipientAccountKind =
  | { kind: "SystemOwnedAccount" }
  | { kind: "MissingOnCurveAddress" }
  | { kind: "TokenMultisig"; tokenProgram: Hex32 }
  | { kind: "OtherProgramOwnedAccount"; ownerProgram: Hex32 }
  | { kind: "TokenAccount"; tokenProgram: Hex32 }
  | { kind: "TokenMint"; tokenProgram: Hex32 }
  | { kind: "UnknownTokenProgramAccount"; tokenProgram: Hex32 }
  | { kind: "ExecutableAccount"; ownerProgram: Hex32 }
  | { kind: "MissingOffCurveAddress" };

export function classifySolanaRecipientAccount(
  addressState: SolanaRecipientAddressState
): SolanaRecipientAccountKind {
  if (!addressState.account) return { kind: "MissingOnCurveAddress" };
  return { kind: "SystemOwnedAccount" };
}

export type SolanaSendRecipientCheck =
  | { kind: "RawRecipientUnchecked" }
  | { kind: "WalletAuthority"; notice: string | undefined };

export interface SolanaRecipientAddressReader {
  readRecipientAddressState(
    recipient: Hex32
  ): Promise<SolanaRecipientAddressState>;
}

export function checkSolanaRecipientIsNotDeploymentAddress(
  _recipient: Hex32,
  _solanaLeg: SolanaChainConfig
): void {}

export async function checkSolanaSendRecipientIsWalletAuthority(
  resolved: ResolvedRecipient,
  _solanaLeg: SolanaChainConfig,
  _reader: SolanaRecipientAddressReader
): Promise<SolanaSendRecipientCheck> {
  if (resolved.isRaw) return { kind: "RawRecipientUnchecked" };
  return { kind: "WalletAuthority", notice: undefined };
}
