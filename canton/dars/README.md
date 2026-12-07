# Vendored Canton DARs

This directory vendors the built DAR binaries the Canton NTT packages
data-depend on. Daml has no git or URL dependency mechanism
(`data-dependencies` in `daml.yaml` only accepts local paths to built `.dar`
files). Cross-repo dependencies are therefore committed here as binaries with
provenance and sha256. Each DAR comes verbatim from a canonical build.
Do not rebuild a DAR from source. A different compiler produces different
package-ids. These break on-network vetting (Splice interfaces) and
package-id identity of `wormhole-core`.

## `wormhole-core` (the core bridge primitives)

`ntt` and the `ntt-test` package data-depend on `wormhole-core` (publish via
`Emitter`, parse and check VAAs, the `GetGuardianGovernance` trust anchor).
Developers work on it in `wormholelabs-xyz/wormhole` under `canton/core`. This
repo does not build it. This repo uses it as a pinned artifact, as it uses the
Splice interfaces below.

Provenance: built from wormhole branch canton/d2-gg-replay-node-template
(PR #163), commit `6bebcf485`, version 0.15.0, SDK 3.7.3, LF target 2.3. The
main package id is
`1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225`.
The sha256 of the DAR is
`284d42c32c40a2d01d4d627fef7cefa1d40fbf4ff4314b1e3d8d742876b6067c`.

Version 0.15.0 has no `upgrades:` baseline. It keeps each `gg` replay trie in
the template `GuardianGovernanceReplayNode` (signatory `gg`, no `consumer`
field): the claimed-roots tree, the core governance trie, each NTT governance
trie and each NTT manager trie. A `ReplayNode` holds an integrator trie only.
Version 0.15.0 has these changes for `ntt`:

- `VerifyAndConsumeGuardianGovernanceVAA` (controller `gg`) consumes a VAA
  digest into an NTT manager trie or an NTT governance trie.
  `VerifyAndConsumeVAA` rejects `consumer = gg`.
- `ClaimGuardianGovernanceReplayRoot` (controllers `gg` and the payer) claims
  the root of an NTT trie. `ClaimReplayRoot` rejects `consumer = gg`.
- Each `claimedRootsNodeCid` and `governanceReplayNodeCid` argument has the
  type `ContractId GuardianGovernanceReplayNode`.
- The core defines `nttManagerReplayNamespacePrefix` (`ntt:`) and
  `nttGovernanceReplayNamespacePrefix` (`ntt-governance:`). A
  `GuardianGovernanceReplayNode` namespace is a core namespace or one of these
  prefixes and 64 lowercase hex digits.

Version 0.14.0 adds `RetireEmitter`: the emitter owner archives an emitter. The
address of a retired emitter can never be registered again. Version 0.14.0 has
no `upgrades:` baseline.

Version 0.13.0 has no `upgrades:` baseline. It records governance digests in
the core governance replay trie, not in `CoreState`, and reserves the replay
namespace prefix `wormhole-core:`. It removes the re-genesis replay merge.
Version 0.12.6 replaced 0.12.5. Version 0.12.5
is not upgrade-compatible with 0.12.4. Version 0.12.0 is not
upgrade-compatible with 0.11.1: the `GuardianSet` type and the VAA choice
signatures changed. A contract of an earlier version cannot run under 0.12.x,
so 0.12.x starts from a fresh genesis.

Version 0.12.0 has these changes for `ntt`:

- Each byte value has a constrained type with a private constructor
  (`Wormhole.Core.Bytes`). On the Ledger API, each value is a variant
  `{"tag": "<type>", "value": "<lowercase hex>"}`.
- `CoreState` holds the public key of each guardian.
  `ParseAndVerifyVAA`, `VerifyAndConsumeVAA` and `SubmitGovernanceVAA` have
  no `pubKeys` argument.
- `CoreState.consumedGovernance` mapped each digest to its VAA timestamp. It
  held 32 digests or fewer, with an eviction floor. Version 0.13.0 removes it.

Version 0.12.1 accepts a `TransferFees` VAA for chain 0 or for the Canton
chain. Version 0.12.2 adds `tryGovernanceReplayRecordForRegenesisFromRecords`.
It merges replay records, so `wormhole-genesis` uses it for the NTT replay
record too.

Version 0.12.3 permits one replay root for each (consumer, namespace) pair.
`ClaimReplayRoot` takes `claimedRootsNodeCid`, the node of the `gg`
claimed-roots tree that covers `claimedRootDigest consumer namespace`. The
choice consumes that digest in the tree. A first genesis creates the tree
with `mkInitialClaimedRootsNode gg`. A re-genesis with the same `gg` keeps
the tree.

Version 0.12.4 changes comments and private names only.

Version 0.12.5 has these changes for `ntt`:

- `VAA.sequence` is a `VaaSequence`: 8 bytes, 16 lowercase hex digits. It
  has no conversion to `Int`.
- `CoreState` has `messageFeeGovernanceTimestampSeconds`. `SetMessageFee`
  needs a VAA timestamp after the stored one.
  `tryMessageFeeGovernanceTimestampForRegenesis` gives the value for a
  re-genesis.
- `ConsumeDigest` has the controllers consumer and `guardianGovernance`.
  `ReplayNode` and `ClaimReplayRoot` have no `splitThreshold`.
- `RegisterEmitter` and `ClaimReplayRoot` take `coreStateCid` and
  `feeAllocation` as required arguments. The registration fee and the claim
  fee are 1 or more (`minimumRegistrationFee`, `minimumClaimFee`).

`guardianGovernance` (`gg`) is the only core anchor. It signs `CoreState`,
`EmitterRegistry`, `ReplayRootRegistry`, each `Emitter` and each
`ReplayNode`. The fee recipient (`feeCustody`) also signs `CoreState`.
`RegisterEmitter` and `ClaimReplayRoot` take `expectedGuardianGovernance`.
`ntt` passes `guardianGovernance`. Any party can submit a governance VAA.
A delegated `onboardingFeeAdmin` sets the registration fee and the claim fee.

The `CoreState` precondition has these rules:

- The fee recipient is not `guardianGovernance`.
- The fee instrument admin is not `guardianGovernance`.
- The fee instrument admin is not the fee recipient.
- The message fee is 0 or more.
- The current guardian set exists and has no expiry. Each other set has a
  lower index and an expiry. `CoreState` stores 4 sets or fewer.
- Each byte value passes the rule of its type.
- The governance replay record holds 32 digests or fewer, each above the
  floor.
- With no governance history, each guardian has a public key that derives its
  address.

When a fee is due, `chargeFee` repeats the rules for the payer, the fee
recipient and the fee instrument admin. The test setups use a placeholder
fee instrument admin that is a separate party.

`ntt` data-depends on `wormhole-core` by package id, so each NTT call into
core runs the code of this exact package id. Do not vendor a core version
older than the one that the guardians observe.

## Splice token-standard interfaces (CIP-0056 — Token Standard V1)

Interface-only packages. The package-ids must match what participants on the
Canton Network have vetted. `ntt` drives them all directly: `holding` and
`metadata` (holdings and choice context), `transfer-instruction` (plain
transfers), `allocation` + `allocation-instruction` (DvP/atomic settlement),
and `burn-mint` (NTT's own internal, non-standard bridge mint/burn mechanism —
deliberately excluded from the Token Standard family, see
`Wormhole.Ntt.CoinFactory`'s module header). All copies must be the same
network-vetted packages: damlc dedupes transitive DALFs by package-id, and
mixing incompatible copies risks conflicts.

Provenance: `0.6.14_splice-node.tar.gz` from
https://github.com/digital-asset/decentralized-canton-sync/releases/tag/v0.6.14
(path `splice-node/dars/` inside the bundle). These interface DARs are
immutable and distributed identically across releases. A sha256 comparison
checked them byte-for-byte against the copies in cn-quickstart. Their build target is
`--target=2.1`. Our packages target LF 2.3. A package of LF 2.3 can data-depend
on a lower LF 2.x version.
The wormhole repository at `0f31a2bf6` vendors the same three core interface
DARs with the same sha256 (from the 0.6.12 bundle).

## `token-cip0056` (the CIP-0056 coin template and factory)

`ntt` data-depends on `token-cip0056` for the `Coin`/`CoinFactory`/
`CoinAllocation`/`CoinTransferInstruction` templates that back the manager's
burn/mint deployments. `requireCanonicalFactory` in `Wormhole.Ntt.Manager`
pins the caller-supplied factory to the `Token.CIP0056.CoinFactory` template
with `fetchFromInterface`.

The pin uses the package name, not the package ID. Canton resolves a template
by package name across upgrades, so the check accepts a `CoinFactory` of each
vetted `token-cip0056` version. An interface choice runs the code of the
vetted version that the submitter prefers. Thus, on each participant that
hosts gg, the vetting of a new `token-cip0056` version is a decision about
the gg mint authority.

Developers work on it in `wormholelabs-xyz/CantonExamples` under
`tokens/cip0056`. This repo uses it as a pinned artifact, as it uses
`wormhole-core` above.

Provenance: built from `wormholelabs-xyz/CantonExamples` branch `dev` at
commit `b448589d8742ef5983ec8dc7c6ddd275ceccd1b7` — package `token-cip0056`
version `0.2.0`, sdk-version 3.5.1, LF target 2.3.

Version 0.12.6 executes each fee allocation in `FeeChargeAuthorityScope`. The
`ntt` API of the core does not change.

The SDK 3.7.3 packages use this DAR without a rebuild. LF 2.3 is valid on
protocol versions 36 and 37. A rebuild makes a new package id, and each `gg`
host vets the package id.

## `splice-amulet` (test only: the LocalNet Amulet registry)

`ntt-test` data-depends on `test-only/splice-amulet-0.1.25.dar`.
`Test.TestAmuletCustody` runs the lock/unlock path against the real Amulet
`TransferFactory`. Do not add this DAR to `ntt`, `wormhole-genesis` or
`wormhole-genesis-test`.

Provenance: `/app/splice-node/dars/splice-amulet-0.1.25.dar` in the image
`ghcr.io/digital-asset/decentralized-canton-sync/docker/splice-app:0.10.2`
(Splice 0.10.2, commit `e214318836feb7cee420dee33e85c7a6abbc7c04`).
`splice-amulet-current.dar` in the same image has the same sha256. The
main package id is
`c5203dee918350373a993328e345872113bd5f8c8f0f51967014d813e583ae66`.
It is SDK 3.5.2, LF target 2.3.

The Splice 0.10.2 LocalNet uses this package. Its `AmuletRules` and
`OpenMiningRound` contracts have this package id, and the `AmuletRules`
config sets `packageConfig.amulet` to `0.1.25` (scan
`/api/scan/v0/amulet-rules`).

The DAR contains its dependencies: `splice-util-0.1.9`,
`splice-token-standard-utils-2.0.1`, `splice-api-featured-app-v1` and `-v2`,
`splice-api-reward-assignment-v1`, and the token-standard (V1, V2)
interfaces. The V1 interface package ids are the same as the vendored
`splice-api-token-*-v1-1.0.0.dar` package ids.

## sha256

| DAR                                                    | consumed by  | sha256                                                             |
| ------------------------------------------------------ | ------------ | ------------------------------------------------------------------ |
| `wormhole-core-0.15.0.dar`                             | each package | `284d42c32c40a2d01d4d627fef7cefa1d40fbf4ff4314b1e3d8d742876b6067c` |
| `token-cip0056-0.2.0.dar`                              | each package | `fd193587c74f590bd6a1c782e56a351301e596f57ca3c4cb3dd180cfd3a19e02` |
| `splice-api-token-metadata-v1-1.0.0.dar`               | each package | `455eb160cb5abd4ae9918a6fbb9dad471f721adda39f0e5c76feef08d05637fc` |
| `splice-api-token-holding-v1-1.0.0.dar`                | each package | `ef75f8eb41a65810221784fdb78bb9dfac7cb22245aba14fa7cb7f69c34e0175` |
| `splice-api-token-allocation-v1-1.0.0.dar`             | each package | `c3f3b447142577ea4fa7d912ca11cd6821de7588e324e8877425932a02fccaa1` |
| `splice-api-token-allocation-instruction-v1-1.0.0.dar` | each package | `e2607ca3a1d735a82d3066b78132aa8f94b1886c99a5f14148742d252c7220a2` |
| `splice-api-token-burn-mint-v1-1.0.0.dar`              | each package | `a18e85c4841a278bce000df8329c3f0e2fee3b30b55dd6a31492d10a72b4f9c1` |
| `splice-api-token-transfer-instruction-v1-1.0.0.dar`   | each package | `e4c73aa7ae73fb2fc330b938ffb99f568792321640ba4b9472902aa8d742c994` |
| `test-only/splice-amulet-0.1.25.dar`                   | `ntt-test`   | `04c0f0f847c7a331f232ac6e714bf46b645397c2a3d1bc67dbb1c6054ff86ab1` |

"Each package" is `ntt`, `ntt-test`, `wormhole-genesis` and
`wormhole-genesis-test`. A row with `ntt-test` is for that package only.

Before you trust a copy, compare `sha256sum <file>` with this table.
