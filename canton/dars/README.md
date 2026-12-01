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

Provenance: built from wormhole integration/canton cbfd471d2,
commit `cbfd471d20ff214acd20929d794415ebda4c6574`, version 0.12.4, SDK 3.7.3,
LF target 2.3. The main package id is
`c927dd912428fd4f67152376d6d0ba11b3d196d8e122d94a1bfb75251aebf467`.
The sha256 of the DAR is
`ea495a08b8b9be9c4e3823a56bd2194dd9918e71666de579613b20aa8a3e9b04`.

Version 0.12.4 has no `upgrades:` baseline. Version 0.12.0 is not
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
- `CoreState.consumedGovernance` maps each digest to its VAA timestamp. It
  holds 32 digests or fewer, with an eviction floor.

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

The SDK 3.7.3 packages use this DAR without a rebuild. LF 2.3 is valid on
protocol versions 36 and 37. A rebuild makes a new package id, and each `gg`
host vets the package id.

## sha256

| DAR                                                    | consumed by  | sha256                                                             |
| ------------------------------------------------------ | ------------ | ------------------------------------------------------------------ |
| `wormhole-core-0.12.4.dar`                             | each package | `ea495a08b8b9be9c4e3823a56bd2194dd9918e71666de579613b20aa8a3e9b04` |
| `token-cip0056-0.2.0.dar`                              | each package | `fd193587c74f590bd6a1c782e56a351301e596f57ca3c4cb3dd180cfd3a19e02` |
| `splice-api-token-metadata-v1-1.0.0.dar`               | each package | `455eb160cb5abd4ae9918a6fbb9dad471f721adda39f0e5c76feef08d05637fc` |
| `splice-api-token-holding-v1-1.0.0.dar`                | each package | `ef75f8eb41a65810221784fdb78bb9dfac7cb22245aba14fa7cb7f69c34e0175` |
| `splice-api-token-allocation-v1-1.0.0.dar`             | each package | `c3f3b447142577ea4fa7d912ca11cd6821de7588e324e8877425932a02fccaa1` |
| `splice-api-token-allocation-instruction-v1-1.0.0.dar` | each package | `e2607ca3a1d735a82d3066b78132aa8f94b1886c99a5f14148742d252c7220a2` |
| `splice-api-token-burn-mint-v1-1.0.0.dar`              | each package | `a18e85c4841a278bce000df8329c3f0e2fee3b30b55dd6a31492d10a72b4f9c1` |
| `splice-api-token-transfer-instruction-v1-1.0.0.dar`   | each package | `e4c73aa7ae73fb2fc330b938ffb99f568792321640ba4b9472902aa8d742c994` |

"Each package" is `ntt`, `ntt-test`, `wormhole-genesis` and
`wormhole-genesis-test`.

Before you trust a copy, compare `sha256sum <file>` with this table.
