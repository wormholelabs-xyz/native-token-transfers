# Vendored Canton DARs

This directory vendors the built DAR binaries the Canton NTT packages
data-depend on. Daml has no git or URL dependency mechanism
(`data-dependencies` in `daml.yaml` only accepts local paths to built `.dar`
files). Cross-repo dependencies are therefore committed here as binaries with
provenance and sha256. Each DAR comes verbatim from a canonical build.
Do not rebuild a DAR from source. A different compiler produces different
package-ids. These break on-network vetting (Splice interfaces) and
package-id identity of `wormhole-core-bridge`.

## `wormhole-core-bridge` (the core bridge primitives)

`wormhole-ntt-manager` and the `wormhole-ntt-manager-test` package data-depend on `wormhole-core-bridge` (publish via
`Emitter`, parse and check VAAs, the `GetGuardianGovernance` trust anchor).
Developers work on it in `wormholelabs-xyz/wormhole` under `canton/core`. This
repo does not build it. This repo uses it as a pinned artifact, as it uses the
Splice interfaces below.

Provenance: version 0.15.0, SDK 3.7.3, LF target 2.3. The source is
`canton/core` of `wormholelabs-xyz/wormhole`, branch
`canton/rename-wormhole-core-bridge`, at commit
`8bacc8cebc3804eba38f265f9f60bb7b02df99f7` (PR #198). The main package id is
`eac4e3620b6f339bd3d0fe91729b39d434752b08e2af1c3a5b13afa04f1fff07`.
The sha256 of the DAR is
`be51b900a804603bffb4dafe6d9e8ea6f211bb669fb0c259788f8aacb47a0cc8`.
The step `wormhole-core-bridge DAR provenance` of `.github/workflows/canton.yml`
builds `canton/core` at the `integration/canton` commit and compares the main
package id with this DAR. The DAR file hash is not reproducible across
builds; the package id is.

Version 0.15.0 has no `upgrades:` baseline. It keeps each `gg` replay trie in
the template `GuardianGovernanceReplayNode` (signatory `gg`, no `consumer`
field): the claimed-roots tree, the core governance trie, each NTT governance
trie and each NTT manager trie. A `ReplayNode` holds an integrator trie only.
Version 0.15.0 has these changes for `wormhole-ntt-manager`:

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

A contract of an earlier core version cannot run under 0.15.0, so 0.15.0
starts from a fresh genesis. The core API that `wormhole-ntt-manager` uses also has these
properties:

- Each byte value has a constrained type with a private constructor
  (`Wormhole.Core.Bytes`). On the Ledger API, each value is a variant
  `{"tag": "<type>", "value": "<lowercase hex>"}`.
- `CoreState` holds the public key of each guardian.
  `ParseAndVerifyVAA`, `VerifyAndConsumeVAA` and `SubmitGovernanceVAA` have
  no `pubKeys` argument.
- The core governance replay trie records each governance digest. The core
  reserves the replay namespace prefix `wormhole-core:`.
- One replay root exists for each (consumer, namespace) pair.
  `ClaimReplayRoot` takes `claimedRootsNodeCid`, the node of the `gg`
  claimed-roots tree that covers `claimedRootDigest consumer namespace`. The
  choice consumes that digest in the tree.
- `VAA.sequence` is a `VaaSequence`: 8 bytes, 16 lowercase hex digits. It
  has no conversion to `Int`.
- `CoreState` has `messageFeeGovernanceTimestampSeconds`. `SetMessageFee`
  needs a VAA timestamp after the stored one.
  `tryMessageFeeGovernanceTimestampForRegenesis` gives the value for a
  re-genesis.
- `ConsumeDigest` has the controllers consumer and `guardianGovernance`.
- `RegisterEmitter` and `ClaimReplayRoot` take `coreStateCid` and
  `feeAllocation` as required arguments. The registration fee and the claim
  fee are 1 or more (`minimumRegistrationFee`, `minimumClaimFee`).
- `RetireEmitter` lets the emitter owner archive an emitter. Nobody can
  register the address of a retired emitter again.

`guardianGovernance` (`gg`) is the only core anchor. It signs `CoreState`,
`EmitterRegistry`, `ReplayRootRegistry`, each `Emitter` and each
`ReplayNode`. The fee recipient (`feeCustody`) also signs `CoreState`.
`RegisterEmitter` and `ClaimReplayRoot` take `expectedGuardianGovernance`.
`wormhole-ntt-manager` passes `guardianGovernance`. Any party can submit a governance VAA.
A delegated `onboardingFeeAdmin` sets the registration fee and the claim fee.

The `CoreState` precondition has these rules:

- The fee recipient is not `guardianGovernance`.
- The fee instrument admin is not `guardianGovernance`.
- The fee instrument admin is not the fee recipient.
- The message fee is 0 or more.
- The current guardian set exists and has no expiry. Each other set has a
  lower index and an expiry. `CoreState` stores 4 sets or fewer.
- Each byte value passes the rule of its type.
- With no governance history, each guardian has a public key that derives its
  address.

When a fee is due, `chargeFee` repeats the rules for the payer, the fee
recipient and the fee instrument admin. It executes each fee allocation in
`FeeChargeAuthorityScope`. The test setups use a placeholder
fee instrument admin that is a separate party.

`wormhole-ntt-manager` data-depends on `wormhole-core-bridge` by package id, so each NTT call into
core runs the code of this exact package id. Do not vendor a core version
older than the one that the guardians observe.

## Splice token-standard interfaces (CIP-0056 — Token Standard V1)

Interface-only packages. The package-ids must match what participants on the
Canton Network have vetted. `wormhole-ntt-manager` drives them all directly: `holding` and
`metadata` (holdings and choice context), `transfer-instruction` (plain
transfers), `allocation` + `allocation-instruction` (DvP/atomic settlement),
and `burn-mint` (NTT's own internal, non-standard bridge mint/burn mechanism —
deliberately excluded from the Token Standard family). All copies must be the same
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

## `wormhole-ntt-token` (the CIP-0056 coin template and factory)

`wormhole-ntt-manager` data-depends on `wormhole-ntt-token` for the `Coin`/`CoinFactory`/
`CoinAllocation`/`CoinTransferInstruction` templates that back the manager's
burn/mint deployments. `requireCanonicalFactory` in `Wormhole.Ntt.Manager`
pins the caller-supplied factory to the `Token.CIP0056.CoinFactory` template
with `fetchFromInterface`.

The pin uses the package name, not the package ID. Canton resolves a template
by package name across upgrades, so the check accepts a `CoinFactory` of each
vetted `wormhole-ntt-token` version. An interface choice runs the code of the
vetted version that the submitter prefers. Thus, on each participant that
hosts gg, the vetting of a new `wormhole-ntt-token` version is a decision about
the gg mint authority.

Developers work on it in `wormholelabs-xyz/CantonExamples` under
`tokens/cip0056`. This repo uses it as a pinned artifact, as it uses
`wormhole-core-bridge` above.

Provenance: built from `wormholelabs-xyz/CantonExamples` branch
`canton/rename-wormhole-ntt-token` (commit `6f8791bfcce9919a7b3f235e990e63ba081c2ccb`,
PR #9). The package is `wormhole-ntt-token` version `0.3.0`, SDK 3.7.3,
LF target 2.3. The main package id is
`8e38bd9e570cad4fa67a301a6a9b276da632ea22a4dadfd3cd22fb3fe5255a19`.
The sha256 of the DAR is
`473482b9dfb6fdc545b18df1effcda26540c90b1b352928626f124a6bd3a8749`.

Version 0.3.0 uses the same SDK (3.7.3) and LF target as the other Canton
packages. It has no `upgrades:` baseline. A rebuild makes a new package id,
and each `gg` host vets the package id.

The `Canton CI` workflow builds `tokens/cip0056` at that commit. It fails
when the main package id is different from the vendored DAR.

## `splice-amulet` (test only: the LocalNet Amulet registry)

`wormhole-ntt-manager-test` data-depends on `test-only/splice-amulet-0.1.25.dar`.
`Test.TestAmuletCustody` runs the lock/unlock path against the real Amulet
`TransferFactory`. Do not add this DAR to `wormhole-ntt-manager`, `wormhole-core-genesis` or
`wormhole-core-genesis-test`.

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
| `wormhole-core-bridge-0.15.0.dar`                             | each package | `be51b900a804603bffb4dafe6d9e8ea6f211bb669fb0c259788f8aacb47a0cc8` |
| `wormhole-ntt-token-0.3.0.dar`                              | each package | `473482b9dfb6fdc545b18df1effcda26540c90b1b352928626f124a6bd3a8749` |
| `splice-api-token-metadata-v1-1.0.0.dar`               | each package | `455eb160cb5abd4ae9918a6fbb9dad471f721adda39f0e5c76feef08d05637fc` |
| `splice-api-token-holding-v1-1.0.0.dar`                | each package | `ef75f8eb41a65810221784fdb78bb9dfac7cb22245aba14fa7cb7f69c34e0175` |
| `splice-api-token-allocation-v1-1.0.0.dar`             | each package | `c3f3b447142577ea4fa7d912ca11cd6821de7588e324e8877425932a02fccaa1` |
| `splice-api-token-allocation-instruction-v1-1.0.0.dar` | each package | `e2607ca3a1d735a82d3066b78132aa8f94b1886c99a5f14148742d252c7220a2` |
| `splice-api-token-burn-mint-v1-1.0.0.dar`              | each package | `a18e85c4841a278bce000df8329c3f0e2fee3b30b55dd6a31492d10a72b4f9c1` |
| `splice-api-token-transfer-instruction-v1-1.0.0.dar`   | each package | `e4c73aa7ae73fb2fc330b938ffb99f568792321640ba4b9472902aa8d742c994` |
| `test-only/splice-amulet-0.1.25.dar`                   | `ntt-test`   | `04c0f0f847c7a331f232ac6e714bf46b645397c2a3d1bc67dbb1c6054ff86ab1` |

"Each package" is `wormhole-ntt-manager`, `ntt-test`, `wormhole-core-genesis` and
`wormhole-core-genesis-test`. A row with `ntt-test` is for that package only.

Before you trust a copy, compare `sha256sum <file>` with this table.
