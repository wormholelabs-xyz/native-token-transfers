import { describe, expect, test } from "bun:test";
import { encoding } from "@wormhole-foundation/sdk-base";

import { requireDeployment, validateRegistry } from "../config.js";
import { resolveSendRecipient } from "../recipient.js";
import {
  SOLANA_SYSTEM_PROGRAM_ID,
  SPL_TOKEN_2022_PROGRAM_ID,
  SPL_TOKEN_PROGRAM_ID,
  checkSolanaSendRecipientIsWalletAuthority,
  classifySolanaRecipientAccount,
  type SolanaRecipientAddressReader,
  type SolanaRecipientAccountKind,
  type SolanaRecipientAddressState,
} from "../solana-recipient.js";
import {
  hex32ToBytes,
  parseHex32,
  parseSolanaAddressBytes32,
  type Hex32,
} from "../types.js";
import { retiredCanburnRegistryJson } from "./fixtures/registry.js";

const registry = validateRegistry(retiredCanburnRegistryJson());
const solanaLeg = requireDeployment(registry, "canburn").chains.Solana!;

const BPF_LOADER_UPGRADEABLE_PROGRAM_ID = parseSolanaAddressBytes32(
  "BPFLoaderUpgradeab1e11111111111111111111111"
);
const SMART_WALLET_PROGRAM_ID = parseHex32("44".repeat(32));
const RECIPIENT_HEX32 = parseHex32("aa".repeat(32));
const RECIPIENT_BASE58 = encoding.b58.encode(hex32ToBytes(RECIPIENT_HEX32));

const TOKEN_MINT_BYTES = 82;
const TOKEN_ACCOUNT_BYTES = 165;
const TOKEN_MULTISIG_BYTES = 355;
const TOKEN_2022_ACCOUNT_TYPE_OFFSET = 165;

function accountData(byteLength: number, token2022AccountType?: number) {
  const data = new Uint8Array(byteLength);
  if (token2022AccountType !== undefined)
    data[TOKEN_2022_ACCOUNT_TYPE_OFFSET] = token2022AccountType;
  return data;
}

function ownedAccount(
  ownerProgram: Hex32,
  data: Uint8Array,
  executable = false
): SolanaRecipientAddressState {
  return {
    account: { ownerProgram, executable, accountData: data },
    addressIsOnCurve: false,
  };
}

const REFUSED = "refused";
const ACCEPTED = "accepted";
const ACCEPTED_WITH_NOTICE = "accepted with notice";

const ADDRESS_STATE_CASES: [
  string,
  SolanaRecipientAddressState,
  SolanaRecipientAccountKind["kind"],
  typeof REFUSED | typeof ACCEPTED | typeof ACCEPTED_WITH_NOTICE,
][] = [
  [
    "SPL Token account",
    ownedAccount(SPL_TOKEN_PROGRAM_ID, accountData(TOKEN_ACCOUNT_BYTES)),
    "TokenAccount",
    REFUSED,
  ],
  [
    "SPL Token mint",
    ownedAccount(SPL_TOKEN_PROGRAM_ID, accountData(TOKEN_MINT_BYTES)),
    "TokenMint",
    REFUSED,
  ],
  [
    "SPL Token multisig",
    ownedAccount(SPL_TOKEN_PROGRAM_ID, accountData(TOKEN_MULTISIG_BYTES)),
    "TokenMultisig",
    ACCEPTED,
  ],
  [
    "SPL Token account of unknown size",
    ownedAccount(SPL_TOKEN_PROGRAM_ID, accountData(200, 2)),
    "UnknownTokenProgramAccount",
    REFUSED,
  ],
  [
    "SPL Token empty account",
    ownedAccount(SPL_TOKEN_PROGRAM_ID, accountData(0)),
    "UnknownTokenProgramAccount",
    REFUSED,
  ],
  [
    "Token-2022 account",
    ownedAccount(SPL_TOKEN_2022_PROGRAM_ID, accountData(TOKEN_ACCOUNT_BYTES)),
    "TokenAccount",
    REFUSED,
  ],
  [
    "Token-2022 mint",
    ownedAccount(SPL_TOKEN_2022_PROGRAM_ID, accountData(TOKEN_MINT_BYTES)),
    "TokenMint",
    REFUSED,
  ],
  [
    "Token-2022 account with extensions",
    ownedAccount(SPL_TOKEN_2022_PROGRAM_ID, accountData(170, 2)),
    "TokenAccount",
    REFUSED,
  ],
  [
    "Token-2022 mint with extensions",
    ownedAccount(SPL_TOKEN_2022_PROGRAM_ID, accountData(234, 1)),
    "TokenMint",
    REFUSED,
  ],
  [
    "Token-2022 extended account, uninitialized type",
    ownedAccount(SPL_TOKEN_2022_PROGRAM_ID, accountData(170, 0)),
    "UnknownTokenProgramAccount",
    REFUSED,
  ],
  [
    "Token-2022 extended account, unknown type",
    ownedAccount(SPL_TOKEN_2022_PROGRAM_ID, accountData(170, 3)),
    "UnknownTokenProgramAccount",
    REFUSED,
  ],
  [
    "Token-2022 account between mint and account size",
    ownedAccount(SPL_TOKEN_2022_PROGRAM_ID, accountData(100)),
    "UnknownTokenProgramAccount",
    REFUSED,
  ],
  [
    "Token-2022 multisig",
    ownedAccount(SPL_TOKEN_2022_PROGRAM_ID, accountData(TOKEN_MULTISIG_BYTES)),
    "TokenMultisig",
    ACCEPTED,
  ],
  [
    "executable program account",
    ownedAccount(BPF_LOADER_UPGRADEABLE_PROGRAM_ID, accountData(36), true),
    "ExecutableAccount",
    REFUSED,
  ],
  [
    "executable account owned by a token program",
    ownedAccount(SPL_TOKEN_PROGRAM_ID, accountData(TOKEN_MULTISIG_BYTES), true),
    "ExecutableAccount",
    REFUSED,
  ],
  [
    "system-owned wallet",
    ownedAccount(SOLANA_SYSTEM_PROGRAM_ID, accountData(0)),
    "SystemOwnedAccount",
    ACCEPTED,
  ],
  [
    "missing on-curve address",
    { account: undefined, addressIsOnCurve: true },
    "MissingOnCurveAddress",
    ACCEPTED,
  ],
  [
    "missing off-curve address (an ATA not yet created)",
    { account: undefined, addressIsOnCurve: false },
    "MissingOffCurveAddress",
    REFUSED,
  ],
  [
    "other-program-owned account with data",
    ownedAccount(SMART_WALLET_PROGRAM_ID, accountData(TOKEN_ACCOUNT_BYTES)),
    "OtherProgramOwnedAccount",
    ACCEPTED_WITH_NOTICE,
  ],
];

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

function resolveSolanaRecipient(recipientBase58: string) {
  return resolveSendRecipient(
    "Solana",
    registry,
    { recipient: recipientBase58 },
    {}
  );
}

describe("classifySolanaRecipientAccount", () => {
  test.each(ADDRESS_STATE_CASES)(
    "%s classifies as the expected kind",
    (_caseName, addressState, expectedKind) => {
      expect(classifySolanaRecipientAccount(addressState).kind).toBe(
        expectedKind
      );
    }
  );
});

describe("checkSolanaSendRecipientIsWalletAuthority", () => {
  test.each(ADDRESS_STATE_CASES)(
    "%s gets the expected verdict",
    async (_caseName, addressState, _expectedKind, expectedVerdict) => {
      const { reader, readRecipients } = readerReturning(addressState);
      const check = checkSolanaSendRecipientIsWalletAuthority(
        resolveSolanaRecipient(RECIPIENT_BASE58),
        solanaLeg,
        reader
      );
      if (expectedVerdict === REFUSED) {
        await expect(check).rejects.toThrow(/not a wallet/);
      } else {
        const result = await check;
        expect(result.kind).toBe("WalletAuthority");
        if (result.kind !== "WalletAuthority") return;
        if (expectedVerdict === ACCEPTED_WITH_NOTICE)
          expect(result.notice).toMatch(/owned by program/);
        else expect(result.notice).toBeUndefined();
      }
      expect(readRecipients).toEqual([RECIPIENT_HEX32]);
    }
  );

  test.each([
    ["the deployment mint", solanaLeg.mint],
    ["the deployment manager program", solanaLeg.manager],
    ["the SPL Token program", "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"],
    ["the Token-2022 program", "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"],
  ])("%s is refused before any read", async (_caseName, recipientBase58) => {
    const { reader, readRecipients } = readerReturning({
      account: undefined,
      addressIsOnCurve: true,
    });
    await expect(
      checkSolanaSendRecipientIsWalletAuthority(
        resolveSolanaRecipient(recipientBase58),
        solanaLeg,
        reader
      )
    ).rejects.toThrow(/not a wallet/);
    expect(readRecipients).toEqual([]);
  });

  test("a failed account read fails the check", async () => {
    const reader: SolanaRecipientAddressReader = {
      async readRecipientAddressState() {
        throw new Error("fetch failed: 503");
      },
    };
    await expect(
      checkSolanaSendRecipientIsWalletAuthority(
        resolveSolanaRecipient(RECIPIENT_BASE58),
        solanaLeg,
        reader
      )
    ).rejects.toThrow(/account read failed.*503/);
  });

  test("the default recipient is checked", async () => {
    const tokenAccountRecipient = resolveSendRecipient(
      "Solana",
      registry,
      {},
      { solanaAddress: RECIPIENT_BASE58 }
    );
    const { reader, readRecipients } = readerReturning(
      ownedAccount(SPL_TOKEN_PROGRAM_ID, accountData(TOKEN_ACCOUNT_BYTES))
    );
    await expect(
      checkSolanaSendRecipientIsWalletAuthority(
        tokenAccountRecipient,
        solanaLeg,
        reader
      )
    ).rejects.toThrow(/not a wallet/);
    expect(readRecipients).toEqual([RECIPIENT_HEX32]);
  });

  test("a raw recipient with the accept flag passes unchecked", async () => {
    const rawRecipient = resolveSendRecipient(
      "Solana",
      registry,
      { recipientRaw: "aa".repeat(32), acceptRawRecipient: true },
      {}
    );
    const { reader, readRecipients } = readerReturning(
      ownedAccount(SPL_TOKEN_PROGRAM_ID, accountData(TOKEN_ACCOUNT_BYTES))
    );
    const result = await checkSolanaSendRecipientIsWalletAuthority(
      rawRecipient,
      solanaLeg,
      reader
    );
    expect(rawRecipient.isRaw).toBe(true);
    expect(result.kind).toBe("RawRecipientUnchecked");
    expect(readRecipients).toEqual([]);
  });
});
