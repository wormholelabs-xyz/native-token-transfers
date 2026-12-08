// Solana send recipient check. release_inbound pays the associated token account of the VAA
// recipient, so the recipient must be a wallet authority, not a token account or a mint.
import { encoding } from "@wormhole-foundation/sdk-base";

import type { Deployment, SolanaChainConfig } from "./config.js";
import type { ResolvedRecipient } from "./recipient.js";
import {
  hex32ToBytes,
  parseSolanaAddressBytes32,
  type Hex32,
} from "./types.js";

export const SOLANA_SYSTEM_PROGRAM_ID = parseSolanaAddressBytes32(
  "11111111111111111111111111111111"
);
export const SPL_TOKEN_PROGRAM_ID = parseSolanaAddressBytes32(
  "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
);
export const SPL_TOKEN_2022_PROGRAM_ID = parseSolanaAddressBytes32(
  "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"
);
export const SOLANA_LOADER_PROGRAM_IDS: readonly Hex32[] = [
  "BPFLoaderUpgradeab1e11111111111111111111111",
  "BPFLoader1111111111111111111111111111111111",
  "BPFLoader2111111111111111111111111111111111",
  "LoaderV411111111111111111111111111111111111",
  "NativeLoader1111111111111111111111111111111",
].map(parseSolanaAddressBytes32);
export const SOLANA_SYSVAR_OWNER_ID = parseSolanaAddressBytes32(
  "Sysvar1111111111111111111111111111111111111"
);
/** MAX_PERMITTED_DATA_LENGTH of the Solana runtime. */
export const SOLANA_ACCOUNT_DATA_BYTES_MAX = 10 * 1024 * 1024;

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

const SPL_TOKEN_MINT_BYTES = 82;
const SPL_TOKEN_ACCOUNT_BYTES = 165;
const SPL_TOKEN_MULTISIG_BYTES = 355;
// Token-2022 pads an extended mint to the account size, then writes the account type at this offset.
// An extended account never has the multisig size: Token-2022 adds padding to avoid it.
const TOKEN_2022_ACCOUNT_TYPE_OFFSET = SPL_TOKEN_ACCOUNT_BYTES;
const TOKEN_2022_ACCOUNT_TYPE_MINT = 1;
const TOKEN_2022_ACCOUNT_TYPE_TOKEN_ACCOUNT = 2;

export type SolanaRecipientAccountKind =
  | { kind: "SystemOwnedAccount" }
  | { kind: "SystemOwnedOffCurveAddress" }
  | { kind: "MissingOnCurveAddress" }
  | { kind: "TokenMultisig"; tokenProgram: Hex32 }
  | { kind: "OtherProgramOwnedAccount"; ownerProgram: Hex32 }
  | { kind: "TokenAccount"; tokenProgram: Hex32 }
  | { kind: "TokenMint"; tokenProgram: Hex32 }
  | { kind: "UnknownTokenProgramAccount"; tokenProgram: Hex32 }
  | { kind: "ExecutableAccount"; ownerProgram: Hex32 }
  | { kind: "LoaderOwnedAccount"; loaderProgram: Hex32 }
  | { kind: "SysvarAccount" }
  | { kind: "MissingOffCurveAddress" };

function isTokenProgram(programId: Hex32): boolean {
  return (
    programId === SPL_TOKEN_PROGRAM_ID ||
    programId === SPL_TOKEN_2022_PROGRAM_ID
  );
}

function classifyTokenProgramAccount(
  tokenProgram: Hex32,
  accountData: Uint8Array
): SolanaRecipientAccountKind {
  const byteLength = accountData.length;
  if (byteLength === SPL_TOKEN_MULTISIG_BYTES)
    return { kind: "TokenMultisig", tokenProgram };
  if (byteLength === SPL_TOKEN_ACCOUNT_BYTES)
    return { kind: "TokenAccount", tokenProgram };
  if (byteLength === SPL_TOKEN_MINT_BYTES)
    return { kind: "TokenMint", tokenProgram };
  if (
    tokenProgram === SPL_TOKEN_2022_PROGRAM_ID &&
    byteLength > TOKEN_2022_ACCOUNT_TYPE_OFFSET
  ) {
    const accountType = accountData[TOKEN_2022_ACCOUNT_TYPE_OFFSET];
    if (accountType === TOKEN_2022_ACCOUNT_TYPE_TOKEN_ACCOUNT)
      return { kind: "TokenAccount", tokenProgram };
    if (accountType === TOKEN_2022_ACCOUNT_TYPE_MINT)
      return { kind: "TokenMint", tokenProgram };
  }
  return { kind: "UnknownTokenProgramAccount", tokenProgram };
}

export function classifySolanaRecipientAccount(
  addressState: SolanaRecipientAddressState
): SolanaRecipientAccountKind {
  const account = addressState.account;
  if (!account)
    return addressState.addressIsOnCurve
      ? { kind: "MissingOnCurveAddress" }
      : { kind: "MissingOffCurveAddress" };
  if (account.executable)
    return { kind: "ExecutableAccount", ownerProgram: account.ownerProgram };
  // Lamports sent to an off-curve address (an ATA not yet created) make it system-owned.
  if (account.ownerProgram === SOLANA_SYSTEM_PROGRAM_ID)
    return addressState.addressIsOnCurve
      ? { kind: "SystemOwnedAccount" }
      : { kind: "SystemOwnedOffCurveAddress" };
  if (isTokenProgram(account.ownerProgram))
    return classifyTokenProgramAccount(
      account.ownerProgram,
      account.accountData
    );
  if (SOLANA_LOADER_PROGRAM_IDS.includes(account.ownerProgram))
    return { kind: "LoaderOwnedAccount", loaderProgram: account.ownerProgram };
  if (account.ownerProgram === SOLANA_SYSVAR_OWNER_ID)
    return { kind: "SysvarAccount" };
  return {
    kind: "OtherProgramOwnedAccount",
    ownerProgram: account.ownerProgram,
  };
}

export type SolanaSendRecipientCheck =
  | { kind: "RawRecipientUnchecked" }
  | { kind: "WalletAuthority"; notice: string | undefined };

export interface SolanaRecipientAddressReader {
  readRecipientAddressState(
    recipient: Hex32
  ): Promise<SolanaRecipientAddressState>;
}

const RAW_OVERRIDE_ADVICE =
  "pass the wallet address, or --recipient-raw with --i-accept-raw-recipient";

function notWalletError(recipientDescription: string, reason: string): Error {
  return new Error(
    `${recipientDescription} is not a wallet: ${reason}. The transfer pays the associated token account of the recipient; ${RAW_OVERRIDE_ADVICE}`
  );
}

/** Offline: the deployment's own mint and manager, and the token programs, are never a wallet. */
export function checkSolanaRecipientIsNotDeploymentAddress(
  recipient: Hex32,
  recipientDescription: string,
  solanaLeg: SolanaChainConfig
): void {
  const deploymentAddresses: [Hex32, string][] = [
    [parseSolanaAddressBytes32(solanaLeg.mint), "the deployment mint"],
    [
      parseSolanaAddressBytes32(solanaLeg.manager),
      "the deployment manager program",
    ],
    [SPL_TOKEN_PROGRAM_ID, "the SPL Token program"],
    [SPL_TOKEN_2022_PROGRAM_ID, "the Token-2022 program"],
  ];
  for (const [deploymentAddress, addressName] of deploymentAddresses) {
    if (recipient === deploymentAddress)
      throw notWalletError(recipientDescription, `it is ${addressName}`);
  }
}

function hex32ToBase58(value: Hex32): string {
  return encoding.b58.encode(hex32ToBytes(value));
}

function checkSolanaRecipientAccountKindIsWalletAuthority(
  accountKind: SolanaRecipientAccountKind,
  recipientDescription: string
): string | undefined {
  switch (accountKind.kind) {
    case "SystemOwnedAccount":
    case "MissingOnCurveAddress":
    case "TokenMultisig":
      return undefined;
    case "OtherProgramOwnedAccount":
      return `${recipientDescription} is an account owned by program ${hex32ToBase58(accountKind.ownerProgram)} (for example a smart wallet); that program must be able to sign for its token account`;
    case "TokenAccount":
      throw notWalletError(
        recipientDescription,
        `it is a token account of ${hex32ToBase58(accountKind.tokenProgram)}`
      );
    case "TokenMint":
      throw notWalletError(
        recipientDescription,
        `it is a mint of ${hex32ToBase58(accountKind.tokenProgram)}`
      );
    case "UnknownTokenProgramAccount":
      throw notWalletError(
        recipientDescription,
        `it is an account of ${hex32ToBase58(accountKind.tokenProgram)} with an unknown layout`
      );
    case "ExecutableAccount":
      throw notWalletError(recipientDescription, "it is a program");
    case "LoaderOwnedAccount":
      throw notWalletError(
        recipientDescription,
        `it is an account of the loader ${hex32ToBase58(accountKind.loaderProgram)} (program data or a buffer)`
      );
    case "SysvarAccount":
      throw notWalletError(recipientDescription, "it is a sysvar");
    case "MissingOffCurveAddress":
      throw notWalletError(
        recipientDescription,
        "it has no account and is off the ed25519 curve, so no key signs for it (for example an associated token account not yet created)"
      );
    case "SystemOwnedOffCurveAddress":
      throw notWalletError(
        recipientDescription,
        "it is off the ed25519 curve, so no key signs for it; it holds only lamports (for example an associated token account not yet created that received SOL)"
      );
  }
}

/**
 * SECURITY: a token account or mint as recipient strands the funds in an associated token account
 * that no wallet controls. A failed read fails the check.
 */
export async function checkSolanaSendRecipientIsWalletAuthority(
  resolved: ResolvedRecipient,
  deployment: Deployment,
  reader: SolanaRecipientAddressReader
): Promise<SolanaSendRecipientCheck> {
  if (resolved.isRaw) return { kind: "RawRecipientUnchecked" };
  const solanaLeg = deployment.chains.Solana;
  if (!solanaLeg)
    throw new Error(`deployment "${deployment.name}" has no Solana leg`);
  checkSolanaRecipientIsNotDeploymentAddress(
    resolved.recipient,
    resolved.description,
    solanaLeg
  );
  let addressState: SolanaRecipientAddressState;
  try {
    addressState = await reader.readRecipientAddressState(resolved.recipient);
  } catch (err) {
    throw new Error(
      `${resolved.description}: the account read failed (${(err as Error).message}); the send stops`
    );
  }
  const notice = checkSolanaRecipientAccountKindIsWalletAuthority(
    classifySolanaRecipientAccount(addressState),
    resolved.description
  );
  return { kind: "WalletAuthority", notice };
}
