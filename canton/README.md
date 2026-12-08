# Native Token Transfers (NTT) on Canton

This directory is the Canton/Daml implementation of Wormhole
[NTT](https://github.com/wormhole-foundation/native-token-transfers), the same
protocol implemented for EVM, Solana, and Sui elsewhere in this repository.

It builds on the Wormhole core bridge. The core is the `wormhole-core` Daml
package. It holds `Emitter`, VAA parsing, VAA checks, guardian sets, replay
protection. It lives in
[`wormholelabs-xyz/wormhole`](https://github.com/wormholelabs-xyz/wormhole)
under `canton/`, not in this repository. The core
[`canton/README.md`](https://github.com/wormholelabs-xyz/wormhole/blob/integration/canton/canton/README.md)
documents it. This repository uses it as a pinned, vendored DAR (see
[`dars/README.md`](dars/README.md)).

NTT uses two core primitives. One primitive publishes a message. The other
checks and consumes a VAA. The NTT "Wormhole transceiver" on Canton is a core
`Emitter`.

Like the core, NTT uses no contract keys. An off-ledger service resolves each
contract. The submitter passes it as an explicit, disclosed contract id. The
core `canton/README.md` describes the core concepts that this document names:
message publishing, message fees, the replay trie, disclosed-cid submission, and
the trust model.

## Packages

| Directory (Daml package)                 | Contents                                                                                                                                                                                                                                                                                                                                                                                     |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ntt` (`ntt`)                            | The protocol. Modules: `Manager` (the `NttManager`), `Governance` (the `NttGovernance` bootstrap root, the manager registry), `Ledger` (per-deployment `LockedLedger` custody accounting), `Deposit` (the recipient's `DepositPreapproval`), `Payload` (wire codec), `Amount` (`TrimmedAmount`, conversions), `Cip56` (token-standard helpers). Templates only. A participant can upload it. |
| `genesis` (`wormhole-genesis`)           | `Wormhole.Genesis`: the `WormholeGenesisOffer` template and its `AcceptGenesis` choice. One accept creates the core and NTT roots. Templates only; uploadable to a participant.                                                                                                                                                                                                              |
| `genesis-test` (`wormhole-genesis-test`) | The Daml Script tests of `wormhole-genesis` (`Test.TestAcceptGenesis`).                                                                                                                                                                                                                                                                                                                      |
| `disclosure/service`                     | The production disclosure service: a Go binary that serves each flow's disclosure set over HTTP; see [`disclosure/README.md`](disclosure/README.md).                                                                                                                                                                                                                                         |
| `test` (`ntt-test`)                      | The Daml Script test suite (`Test.TestNtt`). It has a copied subset of core test helpers (`Test.TestCore`, `Test.TestReplay`, `Test.MockToken`). NTT runs end to end under `dpm test`.                                                                                                                                                                                                       |
| `dars/`                                  | Vendored DAR binaries: the pinned `wormhole-core` DAR and the CIP-0056 interface DARs. Provenance and sha256 in [`dars/README.md`](dars/README.md).                                                                                                                                                                                                                                          |

The manager drives the CIP-0056 token-standard interfaces (`Holding`,
`TransferFactory`, `BurnMintFactory`) directly. Any conforming token works
without a per-token wrapper contract.

## Build & test

Requires the `dpm` toolchain (Daml SDK 3.7.3, declared in every `daml.yaml`)
and a JDK 21. Each package builds against the vendored core and CIP-0056
interface DARs. Do not rebuild the core here.

```sh
# from this directory
dpm build --all                # builds ntt, test, genesis and genesis-test
cd test && dpm test            # runs the NTT Daml Script suite
cd ../genesis-test && dpm test # runs the wormhole-genesis suite
```

[`testing/go/`](testing/go/) holds a live-sandbox Go integration harness (the
recipient-binding match test). Its build tag and comments show how to run it
against a `dpm sandbox`.

## Versions and upgrades

For each release, do these steps:

1. Increase the `version:` field in `ntt/daml.yaml`.
2. Build the release DAR.
3. Copy the release DAR into `dars/`.
4. Record its commit, package id, and sha256 in `dars/README.md`.
5. Set the `upgrades:` field in `ntt/daml.yaml` to the new DAR.

With an `upgrades:` field, `damlc` compares each build with the last release.
The build fails when the new package is not upgrade-compatible with it.

An upgrade cannot add a signatory to an existing contract. An upgrade cannot
remove a signatory. An upgrade cannot remove a template field. Canton checks
upgrade compatibility by package name when it receives a DAR. Thus a
participant that has an earlier `ntt` package rejects a DAR that is not
upgrade-compatible.

One version number identifies one build. Do not use a version number again
for a different build. Participants use the package name and version to put
the upgrades of a package in order.

### Version 0.13.0 is not upgrade-compatible

Version 0.13.0 builds against core 0.15.0 (`1c9e2ffa...`, SDK 3.7.3) and has
the package id
`7cdf56820e9a7a623002d53c286847104950120d2008ca71f0ba01e51ce42970`.
`wormhole-genesis` 0.9.0 builds against `ntt` 0.13.0 and core 0.15.0. It has
the package id
`fcb134b25e2cb797e04e8f80396a8448908bd26a8d9346c99f645128e842e9e1`.

Version 0.13.0 changes these values:

- A burn/mint manager namespace is `nttBurnMintNamespaceFor instrumentId`:
  `"ntt:" ‖ keccak256("wormhole:ntt-burn-mint-namespace:v1" ‖ instrument.admin ‖ instrument.id)`.
  It has no admin and no `managerId`. Thus one instrument has one burn/mint
  manager. A second registration fails on its claim (REDTEAM.md F-35).
- A lock/unlock manager namespace is `nttLockUnlockNamespaceFor`. Its value
  is the same as the 0.12.0 `nttNamespaceFor`.
- `nttDeploymentNamespaceFor` selects the namespace by `NttTokenConfig`.
- The `register` flow of the disclosure service needs the parameter
  `token-config` (`BurnMint` or `LockUnlock`).

### Version 0.12.0 is not upgrade-compatible

Version 0.12.0 builds against core 0.15.0 (`1c9e2ffa...`, SDK 3.7.3) and has
the package id
`c6964fe35f223228822d389cd85b1384cf65f5ee9a01b5e7cc1849a5d307850e`.
`wormhole-genesis` 0.8.0 builds against `ntt` 0.12.0 and core 0.15.0. It has
the package id
`7fcfcff4387461e4bd96f6e6175847f1e6cfde79b202c6147b3583ba2fdc062a`.

Version 0.12.0 changes these values:

- Core 0.15.0 keeps each `gg` replay trie in the template
  `GuardianGovernanceReplayNode`: the claimed-roots tree, the core governance
  trie, each NTT governance trie and each NTT manager trie. `gg` is its only
  signatory, and it has no `consumer` field. A `ReplayNode` holds an
  integrator trie only. Core 0.15.0 is not upgrade-compatible with core
  0.14.0.
- Registration claims the manager trie root with
  `ClaimGuardianGovernanceReplayRoot`.
- `RegisterManagerByVaa`, `Release`, `Mint` and each manager governance choice
  consume the VAA digest with `VerifyAndConsumeGuardianGovernanceVAA`. Each
  `replayNodeCid`, `governanceReplayNodeCid` and `claimedRootsNodeCid`
  argument has the type `ContractId GuardianGovernanceReplayNode`.
- The core defines both NTT namespace prefixes: `ntt:`
  (`nttManagerReplayNamespacePrefix`) and `ntt-governance:`
  (`nttGovernanceReplayNamespacePrefix`). NTT imports them.
- A first genesis creates the three trie roots as
  `GuardianGovernanceReplayNode` contracts. `GenesisRoots` holds their
  contract ids.
- The CI script `ci/check_dars_never_exercise_consume_digest.sh` has two more
  rules. Only the built `wormhole-genesis` package (by package id and DALF
  bytes) can create a `GuardianGovernanceReplayNode`. Only the built `ntt`
  package (by package id and DALF bytes) can exercise
  `VerifyAndConsumeGuardianGovernanceVAA` or `ClaimGuardianGovernanceReplayRoot`.
- The script also pins the core package. `--core-dar` is the vendored
  `wormhole-core` DAR. The core package in each DAR must have its package id
  and DALF bytes. A `wormhole-core-*` package that is not the pinned package
  fails the check.

### Version 0.11.0 is not upgrade-compatible

Version 0.11.0 builds against core 0.14.0 (`019a56e7...`, SDK 3.7.3) and has
the package id
`613e71d04f9db7799e01ed66f7e032b70ce353ec75030c69db39501110896989`.
`wormhole-genesis` 0.7.0 builds against `ntt` 0.11.0 and core 0.14.0. It has
the package id
`cf884c295af367d820d23935e57d5a8472553f170a278ad645f60b608b72d98d`.

Version 0.11.0 changes these values:

- Core 0.14.0 adds `RetireEmitter`. Core 0.14.0 is not upgrade-compatible
  with core 0.13.0.

- Version 0.11.0 has no `AdminTransferProposal`. `NttManager` has the field
  `pendingAdmin : Optional Party`. `ProposeAdminTransfer` is consuming and
  sets it. `AcceptAdminTransfer` (on `NttManager`, controller `newAdmin`),
  `AcceptAdminTransferByVaa` and `RetractAdminTransfer` clear it. Each change
  that increases `configEpoch` also clears it. One manager has one pending
  transfer or none.
- `SetPaused` increases `configEpoch`. `SetPausedByVaa` pauses or unpauses a
  gg-adminned deployment with NTT governance action 5.
- `ProposeAdminTransferByVaa` hands the admin role of a gg-adminned deployment
  to a party with NTT governance action 6.
- `Transfer.rawAmount` is a whole-number `Decimal`, not an `Int`.
- `NativeTokenTransfer.amount` has the type `WireAmountUint64`: a whole number
  from 0 to 2^64 - 1.
- A lock or a top-up at a ledger balance of 0 replaces the tracked custody
  holdings with the received holdings.

### Version 0.10.0 is not upgrade-compatible

Version 0.10.0 builds against core 0.13.0 (`2b142817...`, SDK 3.7.3) and has
the package id
`561e2eb3f9493a13dc19b3c09688e93fbc2e80f4f0120e41797a9bd9adb2c430`.
`wormhole-genesis` 0.6.0 builds against `ntt` 0.10.0 and core 0.13.0. It has
the package id
`4c2131966de7a4b7bd432fd7c9688befcf5cd5923b6b5abcb31cd659f3d0170b`.

Version 0.10.0 changes these values:

- Core 0.13.0 records each core governance digest in a replay trie, not in
  `CoreState`. `SubmitGovernanceVAA` takes the covering node.
- `NttGovernance` has no replay record. `RegisterManagerByVaa` takes
  `governanceReplayNodeCid` and consumes the VAA digest in the governance
  replay trie of the root (see "Governance VAA replay").
- `GenesisParameters` has no replay records. A first genesis creates the
  roots of both governance tries. `GenesisRoots` has
  `coreGovernanceReplayNodeCid` and `nttGovernanceReplayNodeCid`.

### Version 0.9.x is not upgrade-compatible

Version 0.9.1 built against core 0.12.6 (`929e95ce...`, SDK 3.7.3) and had
the package id
`fb8acee08df9d709f996d330782b2b709502968f5db1d7df054af672a39e5755`.
`wormhole-genesis` 0.5.1 built against `ntt` 0.9.1 and core 0.12.6. It had
the package id
`fbab0ef9e3730735191320841cf7db14ad06facdaf0dba131d2b61ae2ae3eee6`.
Version 0.9.1 replaces 0.9.0 (`e12daaf1...`). `settleSyncTransfer` rejects
`guardianGovernance` as the transfer sender. Core 0.12.6 executes each fee
allocation in `FeeChargeAuthorityScope`.
`ntt/daml.yaml` has no
`upgrades:` field. Use participants that have no earlier `ntt` package.

Version 0.9.x changes these values:

- Core 0.12.6 replaces core 0.12.5. Core 0.12.5 is not upgrade-compatible
  with core 0.12.4.
- `RegisterManager` and `RegisterManagerByVaa` take `emitterFeeAllocation`
  and `claimFeeAllocation` as required arguments. The core charges at least 1
  unit for each registry. The registering admin pays both fees. `gg` cannot
  pay a fee, so `gg` cannot be the registering admin of `RegisterManager`.
- The replay root claim has no `splitThreshold`. Each node splits at
  `replayNodeSplitThreshold` (128).
- `GenesisParameters` has `messageFeeGovernanceTimestampSeconds`. A first
  genesis sets `None`. A re-genesis sets the value of
  `tryMessageFeeGovernanceTimestampForRegenesis` for the earlier `CoreState`.
  `AcceptGenesis` checks it and copies it into the new `CoreState`.
- No `ntt` or `wormhole-genesis` choice exercises `ConsumeDigest`. The CI
  script `ci/check_dars_never_exercise_consume_digest.sh` checks every package
  in each built DAR: the main package and each dependency package.

Version 0.8.x changed these values:

- `NttManager` has one `configEpoch` in place of `factoryEpoch` and
  `peerEpoch`. Governance actions 1, 3 and 4 pin it.
- `AdminTransferProposal` has `guardianGovernance` and `configEpoch`. Only
  `NttManager.ProposeAdminTransfer` creates it.
- `NativeTokenTransfer.amount` is an integer `Decimal`. The decoder rejects
  wire decimals above 8.
- `Transfer` has the argument `expectedRecipientManagerAddress`.
- The `RegisterBurnMintManager` payload has the `initialAdmin` byte (69
  bytes). `SetFactoryByVaa` has `controller executor`.
- `LockedLedger` tracks `custodyHoldingCids`. `Release` and
  `ConsolidateCustody` take no holdings. `TopUpCustody`,
  `AdoptCustodyHoldings`, `ReplaceCustodyHoldings` and
  `ReplaceCustodyByDonation` are new.

Version 0.7.x changed these values:

- The 32-byte address of a Canton party is
  `keccak256("wormhole:v1" ‖ lp(partyToText party))`. The address is the
  `recipientAddress` of a transfer into Canton and the `sender` of a transfer
  out of Canton (see "Party address"). The functions are `partyAddressTag`,
  `partyAddressFromText` and `partyAddressFor`.
- `Transfer` has the argument `expectedManagerAddress : NttManagerAddress`.
  The choice aborts unless it equals the `managerAddress` of the manager (see
  "Send").
- The binding of a `RegisterBurnMintManager` VAA carries the tag
  `wormhole:ntt-registration:v2`. It is the keccak256 hash of the tag, the
  `rootIdentity`, `gg` (length-prefixed party text), the registering admin
  (length-prefixed party text) and the 8-byte nonce. It holds `gg` and
  `rootIdentity`. `nextId` is not in the preimage.

### Operator independence

`gg` signs every NTT root and every manager. No NTT contract has the operator
as a signatory, a controller or an observer. Thus each NTT function continues
when the operator participant is offline or the operator key is lost.

| Function                                       | Parties that act                        |
| ---------------------------------------------- | --------------------------------------- |
| `RegisterManager`, lock/unlock                 | `admin`                                 |
| `RegisterManagerByVaa`, `gg`-minted burn/mint  | `admin`, with a guardian-signed VAA     |
| `Transfer`                                     | the user                                |
| `Release`, `Mint`, the VAA-gated admin choices | any relayer, with a guardian-signed VAA |

`RegisterManager` of a `gg`-minted burn/mint deployment needs `gg` as a
controller. Use `RegisterManagerByVaa` for it.

One `gg` is one bridge instance. The manager address and the replay namespace
do not hold another instance discriminator. The guardians must sign one
`NttGovernance` root for each `gg`.

The registration binding holds the `rootIdentity` of one `NttGovernance`
root. A first genesis sets it to
`keccak256(tag ‖ lp(utf8(gg)) ‖ uint64(ledger time in microseconds))`. A
re-genesis keeps the identity of the earlier root. A first genesis at another
ledger time makes a root with another identity. That root rejects each
registration VAA of the first root. Each first genesis creates a
claimed-roots tree, so two first geneses of one `gg` make two trees. A
registration claims its (`gg`, namespace) pair in the tree of the node that
the caller gives. Thus a lock/unlock `RegisterManager` registers one time in
each tree. Two first geneses at one ledger time, for example in one
transaction, also make two roots with one identity. Then one registration VAA
also registers one time in each tree. The two managers have one manager
address. This is a residual risk. The disclosure service then finds two
covering nodes and returns 500. One root for each `gg` is a guardian rule. Before the guardians sign a registration VAA, they read the
`rootIdentity` of their root.

NTT must be final at genesis. An upgrade-compatible NTT version needs only
the vetting of the new DAR on each `gg` host. A breaking NTT version needs a
new `NttGovernance` root, and thus one more `gg` transaction. That
transaction must archive the earlier root and create the new root. If the
earlier root stays active, both roots accept one registration VAA. Both
roots compute one namespace. The core rejects the second claim of that pair
in the one claimed-roots tree of the `gg`, with "digest already consumed".
For roots of `ntt` 0.9.1 and core 0.12.6, a re-genesis (`ReGenesisReplacing`,
see "Genesis") is this transaction. It replaces the core roots and the NTT
root together. `EarlierGenesisRoots` names the templates of these package
versions. Thus a breaking `ntt` or core version also needs a new
`wormhole-genesis` version that depends on both package versions.

A breaking core version needs a migration, not only a re-genesis. The
`NttManager` choices take contract ids of core 0.12.6 templates. Thus a
breaking core version also forces a breaking `ntt` version.

A breaking version of `wormhole-core`, `ntt` or `wormhole-genesis` for a
re-genesis uses a new package name. The re-genesis needs the old and the new
versions vetted on each `gg` host at the same time. Canton rejects some
breaking changes under the same package name, but not all. A change of
signatories under the same name gives only a `damlc` warning. Do not vet a
breaking version with a force flag.
The Canton watcher accepts only the package name `wormhole-core`. Thus a new
core package name also needs a `guardiand` release.

A re-genesis archives the earlier `CoreState`. Then the managers of the
earlier `ntt` version cannot check a VAA or publish a message. Thus each
deployment must move to the new versions. A re-genesis does not carry this
state:

- Core `GuardianGovernanceReplayNode`. The claimed-roots tree records each
  (`gg`, namespace) pair. The trie of each deployment records each inbound VAA that the
  deployment consumed.
- Core `Emitter`. Each emitter holds its owner, its emitter id and its next
  sequence. The watcher derives the emitter address from the registrar, the
  owner and the emitter id.
- NTT `NttManager`. Each manager holds its namespace, manager id, manager
  address, transceiver emitter id, peers, `configEpoch` and `paused`.
- NTT `LockedLedger`. Its balance is the release limit of a lock/unlock
  deployment.
- Core `FeeWithdrawalAuthorization`. An active authorization does not move
  to the new core version. Archive it before the unvet. The fee withdrawal
  steps below give the order.

If the new contracts start without the earlier records, these failures are
possible:

- A new trie has no record of the consumed VAAs. Then each earlier inbound
  VAA can mint or release a second time.
- A new claimed-roots tree has no record of the earlier pairs. Then a second
  claim of each earlier pair is possible.
- A new emitter with the earlier emitter address and sequence 0 publishes a
  second message with an earlier message ID. A new emitter with another
  emitter address loses its peers on the other chains.
- A `configEpoch` that starts at 0 lets a withheld governance VAA or a stale
  `AdminTransferProposal` succeed. Nobody submitted that VAA, so the carried
  trie has no record of it. For example, it can set a replaced peer again.
- A paused manager that moves with `paused` false starts transfers, releases
  and mints again. Its admin did not exercise `SetPaused` to start them.
- A lower `LockedLedger` balance stops releases. A higher balance lets one
  deployment release the reserves of other deployments.
- Another namespace, manager address or transceiver emitter id breaks the
  link to the carried trie and to the peers.

Thus the `wormhole-genesis` version for a breaking core version must carry
these records into the new contracts:

- the consumed digests of each trie;
- the consumed pair digests;
- the owner, the emitter id and the sequence of each emitter, with the same
  emitter address formula and tag in the new core version;
- the identity fields, the peers, `configEpoch` and `paused` of each
  manager;
- the balance of each `LockedLedger`.

A re-genesis does not carry a `FeeWithdrawalAuthorization`. Do not carry it
into the new contracts. The fee withdrawal steps below archive each active
authorization before the unvet.

A re-genesis already carries the governance replay records and the message
fee governance timestamp. It takes them as parameters and checks them against
the earlier roots.
The body of `AcceptGenesis` has the authority of its controllers `gg`,
`feeCustody` and `nttCustody`. It also has the authority of the operator, the
signatory of the `WormholeGenesisOffer`.
Each `NttManager` also has its `admin` as a signatory. Thus the move of a
manager whose admin is not `gg` also needs the signature of that admin. Other
integrators move their own tries and emitters. Until that `wormhole-genesis`
version exists, do not vet a breaking core version on a `gg` host. Do not
sign a re-genesis to it.

For a breaking core version, do the fee withdrawal steps in this order:

1. Commit the re-genesis. It archives the old `CoreState`. Then no
   `TransferFees` VAA can create a `FeeWithdrawalAuthorization` of the old
   core version.
2. For each active `FeeWithdrawalAuthorization` of the old core version, do
   the [fee withdrawal procedure](https://github.com/wormholelabs-xyz/wormhole/blob/integration/canton/docs/canton_guardian_operations.md#76-fee-withdrawal).
   As a minimum, archive each one. The guardian steps are in
   [section 6.8](https://github.com/wormholelabs-xyz/wormhole/blob/integration/canton/docs/canton_guardian_operations.md#68-breaking-core-version-fee-withdrawals-before-the-unvet)
   of the guardian operations doc.
3. Before the unvet, read the active contracts of `gg` on each `gg` host.
   Make sure that no `FeeWithdrawalAuthorization` of the old core version is
   active. If one is active, do step 2 again.
4. Unvet the old core version.

Archive each `FeeWithdrawalAuthorization` of the old core version before the unvet.
An authorization that stays active at the unvet can give a second transfer for one decision.
`gg` can archive it later if each `gg` host vets the old core version again, or if the new core version can use it.
If the guardians also made a new `TransferFees` VAA for that decision, one decision gives two transfers.

The transfer from `feeCustody` does not use the core package. Thus, if the
archive committed, the transfer can complete after the unvet. The guardians
make a new `TransferFees` VAA only if they stop the transfer. The carried
governance replay record rejects the earlier VAA.

Vet no package whose code runs with `gg` authority and can create a
`GuardianGovernanceReplayNode` or exercise
`ClaimGuardianGovernanceReplayRoot` or
`VerifyAndConsumeGuardianGovernanceVAA`. The claimed-roots tree binds only the
claim choices. Such code can create a `GuardianGovernanceReplayNode` in the
namespace of a live deployment. That opens a second trie, so one inbound VAA
can mint or release two times. Such code can also claim the pair of a future
deployment first. Then that registration fails. The core reserves the replay
namespace prefixes `ntt:` and `ntt-governance:` for `gg` tries.

### Governance VAA replay

`RegisterManagerByVaa` consumes the digest of each registration VAA in the
governance replay trie of the `NttGovernance` root: a `gg` trie with the
namespace `ntt-governance:<rootIdentity>` (`nttGovernanceReplayNamespaceFor`).
It calls `VerifyAndConsumeGuardianGovernanceVAA` with the gg authority of the
root. The trie keeps each
digest, so each registration VAA applies once, in any timestamp order.

The trie stops a second registration with one VAA. A second VAA for the same
instrument fails on the claim of the burn/mint namespace (see "Instrument
binding" below).

The first genesis creates the root of the trie and records its claim pair in
the claimed-roots tree, so no claim creates a second root. A re-genesis keeps
`rootIdentity`, so it keeps the trie and its history. Only
`RegisterManagerByVaa` consumes into this namespace. Each other NTT
`VerifyAndConsumeGuardianGovernanceVAA` call passes the stored
`manager.namespace`, which starts with `ntt:`. The disclosure service serves the covering node in the
`register` flow with `by-vaa=true` and `vaa-digest`.

`AcceptAdminTransferByVaa`, `SetPeerByVaa`, `SetFactoryByVaa`,
`SetPausedByVaa` and `ProposeAdminTransferByVaa` do not use this trie. Each of
them consumes its VAA in the `gg` replay trie of the deployment
(`VerifyAndConsumeGuardianGovernanceVAA`). The trie keeps each digest, and the
`configEpoch` in the VAA must equal the current value.

### Genesis

The operator does the deployment work. The guardians sign one transaction.

1. Upload the `wormhole-core`, `token-cip0056`, `ntt` and `wormhole-genesis`
   DARs to the participant of the operator.
2. On each participant that hosts `gg`, `feeCustody` or `nttCustody`, vet
   the same DARs. The vetting of `wormhole-genesis` on these hosts is the
   security decision: its code runs once with the authority of the three
   parties.
3. Write the `GenesisParameters`. Set `genesisKind` to `FirstGenesis`. Each
   guardian keeps an agreed copy.
4. As the operator, create one `WormholeGenesisOffer` with the parameters.
5. As `gg`, `feeCustody` and `nttCustody`, exercise `AcceptGenesis` on the
   offer. Give the agreed copy as `agreedParameters`.

`AcceptGenesis` rejects parameters that differ from the offer. It also
rejects these parameters:

- `feeCustody` or `nttCustody` is `gg`, or `feeCustody` is `nttCustody`.
- A genesis guardian whose public key does not derive its address. Each
  guardian of `genesisGuardianSet` has an address and a public key.
- The governance chain is not 1 to 65535, or it is 75 (Canton).
- A governance contract that is not a well-formed `EmitterAddress`.
- A replay record with more than 32 digests, or with a digest at or below
  its floor.
- A `FirstGenesis` with an id floor above 0, a consumed digest, or an
  eviction floor.

The ledger accepts each other governance emitter. Before a guardian accepts
the offer, it must check that the governance emitter is the standard Wormhole
governance emitter: chain 1, address
`0000000000000000000000000000000000000000000000000000000000000004`.

It then creates these contracts:

| Contract                       | Signatories        |
| ------------------------------ | ------------------ |
| `CoreState`                    | `gg`, `feeCustody` |
| `EmitterRegistry`              | `gg`               |
| `ReplayRootRegistry`           | `gg`               |
| `NttGovernance`                | `gg`, `nttCustody` |
| `CoinFactory`                  | `gg`               |
| `GuardianGovernanceReplayNode` | `gg`               |

A first genesis creates the `CoinFactory` and three
`GuardianGovernanceReplayNode` roots:

- the claimed-roots tree (`mkInitialClaimedRootsNode gg [ntt governance namespace]`),
  namespace `wormhole-core:replay-roots`. It records the claim pairs of the
  core and the NTT governance namespaces;
- the core governance trie (`mkInitialCoreGovernanceReplayNode gg`),
  namespace `wormhole-core:governance`;
- the NTT governance trie (`mkInitialGovernanceReplayNode gg`),
  namespace `ntt-governance:<rootIdentity>`.

`GenesisRoots.claimedRootsNodeCid`, `coreGovernanceReplayNodeCid` and
`nttGovernanceReplayNodeCid` hold their contract ids. A re-genesis keeps the
earlier `CoinFactory`, the claimed-roots tree and both governance tries. It
creates no node of them and archives no node. Thus each pair claimed before
the re-genesis stays claimed, and each governance VAA consumed before it stays
consumed. The three fields are `None` after a re-genesis.

A second first genesis under the same `gg` would create a second set of
governance tries. The guardian genesis check confirms that no earlier genesis
of the `gg` exists.

The same transaction archives the offer. No created contract has the operator
as a stakeholder. After genesis, each host of `gg`, `feeCustody` and
`nttCustody` can unvet `wormhole-genesis`.

For a re-genesis of a `gg`, set `genesisKind` to `ReGenesisReplacing` with the
contract ids of the earlier `CoreState`, `EmitterRegistry`,
`ReplayRootRegistry`, `NttGovernance` and `CoinFactory`. Set these parameters
from the same contracts:

- `messageFeeGovernanceTimestampSeconds`: `tryMessageFeeGovernanceTimestampForRegenesis`
  of the earlier `CoreState`.
- `genesisGuardianSet`: the index and the current set of the earlier
  `CoreState`, with the public key of each guardian.
- `firstEmitterId`: the `nextId` of the earlier `EmitterRegistry`.
- `firstNttManagerId`: the `nextId` of the earlier `NttGovernance`.

`AcceptGenesis` fetches the earlier roots. It rejects the re-genesis if a
root has another `gg` or custody party. It also rejects the re-genesis if one
of these values differs from what the earlier roots give: the two first ids
(`firstEmitterId`, `firstNttManagerId`), the message fee governance timestamp,
the guardian set index and the genesis guardians. It also rejects an earlier `CoinFactory`
with an admin other than `gg`. The ledger compares only these values. Each guardian must
compare each other parameter with the earlier roots: the governance chain,
the governance contract, the fee instrument, each fee, `onboardingFeeAdmin`.
`AcceptGenesis` then archives the four earlier roots and creates the
new roots in the same transaction. The new `CoreState` gets the guardian set
index and the stored sets of the earlier `CoreState`
(`tryGuardianSetsForRegenesis`). The new `NttGovernance` gets the earlier
`rootIdentity` and the new `CoreState` gets the earlier
`genesisGuardianSetIndex`. Thus the new roots reject each earlier governance
VAA: a consumed digest stays in its governance trie, and an earlier
GuardianSetUpgrade does not match the current index. Each new emitter id is
above the earlier ones. Each new manager id is also above the earlier ones.

The earlier `CoinFactory` stays active and is the factory of the new roots.
Burn/mint managers hold its contract id, and the disclosure service expects
one `CoinFactory` for each `gg`.

A re-genesis cannot change `feeCustody` or `nttCustody`. The core key
precondition applies only to a `CoreState` with no governance history, so
`AcceptGenesis` checks the keys for a re-genesis too. If a guardian of the
earlier current set has no public key, the accept fails. First run
`AttachGuardianPublicKeys` on the earlier `CoreState`. Each guardian must
check that the guardian set index is the current global index.

A governance action or a registration on an earlier root changes its
contract id or its values. Then the accept fails, and the operator makes a
new offer with the current values.

Each replay record holds 32 digests or fewer. The seeded digests are the core
VAA digest (`keccak256(keccak256(body))`). An earlier root of a version with
another digest definition needs a review before a re-genesis.

The ledger cannot see whether a `gg` had roots before a `FirstGenesis`. Each
guardian must check that no `CoreState`, no `EmitterRegistry`, no
`NttGovernance` and no claimed-roots `GuardianGovernanceReplayNode` of the `gg` is active before
it accepts a `FirstGenesis`.

## Parties and the trust model

Three parties sign every `NttManager`, and each signature has one job:

- `admin` is the operational role: it maintains the peer table and rotates
  the committed factory. It is transferable (`TransferAdmin`, usually via
  propose-accept with `pendingAdmin`); handing it to `gg` is the guardian
  quorum's custody opt-in.
- `guardianGovernance` (`gg`) is the guardians' k-of-n threshold party, the
  same party that anchors the core and receives message fees. It administers
  burn/mint instruments, owns the deployment's transceiver `Emitter`, and
  signs the replay trie of every deployment. When `gg` holds the admin role of
  a deployment, its admin operations are governance actions.
- `nttCustody` owns the lock/unlock reserve of each deployment whose admin
  role is with `gg`. It is a second quorum party (see "Custody party" below).

The manager field `reserveCustodian` names the owner of the lock/unlock
reserve. It is equal to `admin` while `admin` is not `gg`. It is equal to
`nttCustody` while `admin` is `gg`. The template precondition of the manager
rejects `gg` as `reserveCustodian`. It also rejects `nttCustody` as `admin`.
Registration and `TransferAdmin` assert the same two rules.

The transceiver `Emitter` of each deployment has the owner `gg`, also for an
admin-only lock/unlock registration. This owner does not show that the
guardian quorum approved the deployment. Peer chains decide which Canton
deployment to trust.

The stable identity of a deployment is a derived `namespace : Text`. The
manager computes it once at registration and stores it:

```
namespace = nttManagerReplayNamespacePrefix ("ntt:") <> keccak256(tag ‖ lp(instrument.admin) ‖ lp(instrument.id) ‖ lp(registeringAdmin) ‖ managerId)
```

`lp` is the 4-byte length prefix that all address preimages in this package
use.

The namespace names a replay trie of `gg`. Inbound VAAs use
`namespace = mgr.namespace`. It never changes. Unlike a party,
it needs no ceremony to mint or safeguard. `gg` is a lifetime signatory of
every manager. Thus the derived text rides along on the inherited authority of
`gg`. The registering admin in the preimage binds the identity of the
deployment to its creator. `managerId` gives exactly one namespace for each
deployment. It closes the corner case where two deployments share both the
instrument and the registering admin.

`gg` and `nttCustody` act exactly once. A guardian quorum ceremony creates the
`NttGovernance` root. It uses the same external-signing flow that creates the
genesis `CoreState`. Everything afterwards runs on inherited authority:

- `RegisterManager` lends the signatures of the root to create managers. In the
  same transaction, it lends them to mint the `gg`-owned transceiver `Emitter`
  of the deployment and to claim its `gg`-scoped replay root.
- The choice bodies of the manager lend the signatures of the manager to move
  tokens.

Value can only move inside fixed template code. Every inbound movement first
checks and consumes a VAA. Thus no single signatory can move bridged value, and
nobody has to co-sign at transfer time. That is what keeps
both deployment and relaying permissionless.

Before the root ceremony, compare the namespace of `nttCustody` with the
namespace of `gg`. The namespace is the part of the party id after `::`. The
two namespaces must be equal. If they are not equal, stop the ceremony. The
contracts cannot check this rule. IDE ledger party ids have no namespace.
Thus a template precondition with this rule rejects each test party.
`partiesShareNamespace` in `Wormhole.Ntt.Manager` gives the rule.
`testPartyNamespaceFromText` tests it.

A rogue movement of an `nttCustody`-owned reserve takes a native spend by
the guardian quorum, a new `nttCustody`-signed contract (also a quorum act),
or code of a vetted registry (see "Custody party" below).
The model rests on the key namespace of `gg` and `nttCustody`. The guardian
quorum governs this namespace at the topology layer, so nobody can quietly
lower its threshold. The contracts cannot check this deployment condition.

### Custody party

`gg` never owns a lock/unlock reserve. The reason is the CIP-0056 transfer
interface:

- `TransferFactory_Transfer` has the controller `transfer.sender`.
- The reserve owner is the sender of each custody transfer: `Release`, the
  lock merge in `Transfer`, `ConsolidateCustody`, and `TransferAdmin`.
- Thus the registry code of a lock/unlock deployment runs with the authority
  of the reserve owner.

If `gg` owned the reserve, registry code would have the authority of `gg`
(`REDTEAM.md`, F1). A registry could use it to mint each `gg`-administered
instrument. It could publish a payload from each NTT transceiver `Emitter`. It
could change each manager whose admin is `gg`.

`nttCustody` is a second party in the same guardian decentralized namespace
as `gg`. The guardians control both parties with the same threshold. A
rotation of the namespace owner keys applies to both parties. Each party has
its own signing-key update in the same rotation script. A LocalNet rehearsal
on three participants confirmed this procedure. A rotation is three topology
changes. Until all apply, a removed key can still sign for a
party that is not yet updated. Rotate `nttCustody` first, then finish the
rotation at once.

`nttCustody` signs every manager, also burn/mint managers and managers that
an ordinary admin holds. The reasons are:

- The hand-off to `gg` runs with no live signature
  (`AcceptAdminTransferByVaa`). The new manager has `nttCustody` as a
  signatory. Only a signature on the old manager can supply this authority.
- A signature on only the quorum-held managers needs a second source at
  hand-off time, for example a choice on the root that `gg` controls and that
  creates `nttCustody`-signed managers. Each hand-off then needs the root, and
  each hand-off contends with registrations.
- The extra signature gives registry code no authority. Registry code gets
  the authority of the transfer sender only. The sender is `nttCustody` only
  on lock/unlock deployments that the quorum holds.

A malicious or defective registry that the quorum vetted can do these
things with the authority of `nttCustody`:

- Move each holding of `nttCustody`. This includes the reserves of other
  quorum-held deployments, also in other instruments. The `LockedLedger` cap
  does not stop it.
- Make holdings of its own instrument with `nttCustody` as owner.

Thus the quorum-held lock/unlock reserves are one risk pool. The owner
accepts this risk (`REDTEAM.md`, F1, "Residual risk"). The guardian quorum obeys this
rule for each transfer registry:

1. Examine the registry before you sign an `AcceptAdminToGovernance` VAA.
2. Examine each new version of the registry before a guardian participant
   vets it.
3. Examine the registry again before you sign a `SetFactory` VAA for it.
4. Do not vet a registry version that you did not examine.

The same registry cannot do these things:

- Publish a message from an NTT transceiver `Emitter`. The `Emitter` owner is
  `gg`.
- Mint a `gg`-administered instrument through the canonical `CoinFactory`.
- Change a manager: `SetPeer`, `SetFactory`, `SetPaused`, and `TransferAdmin`
  need the admin, which is `gg`. The ByVaa choices need a guardian-signed VAA.
- Change a `LockedLedger` outside a manager choice. Its choices need `gg`,
  and the `token-cip0056` package does not reference `LockedLedger`.
- Make `nttCustody` the admin of a deployment.

`TestRedTeam:testRedTeamQuorumCustodyRegistryCannotUseGovernanceAuthority`
and `TestRedTeam:testRedTeamQuorumCustodyRegistryCannotMintBridgedInstrument`
show the rejections.

The rule above is for transfer registries only. The fee registry runs with
the authority of `feeCustody`, not `gg`. The fee instrument admin is not `gg`
and not `feeCustody`.

## Deployment

Anyone can create a deployment. The deployer brings a CIP-0056 token and picks
a mode: lock/unlock or burn/mint. The deployer exercises `RegisterManager` on
the disclosed `NttGovernance` root. The deployer also passes the core
`EmitterRegistry` and `ReplayRootRegistry` anchors. The deployer discloses them. This
one transaction does these actions:

- It allocates a stable `managerId`.
- It mints the transceiver `Emitter` of the deployment. `gg` owns the
  `Emitter`. `NttGovernance` gives the authority of `gg` as requester.
- It claims the replay-trie root of the deployment, a `gg` trie with the
  derived `namespace` (`ClaimGuardianGovernanceReplayRoot`).
- It creates the manager. A separate approval step does not exist.

The caller supplies only the `admin` signature. The root supplies the
signatures of `gg` and `nttCustody`. `admin` co-controls (pays) both nested core
onboarding fees. Thus `gg` never funds the registration of a deployment.

For lock/unlock, the transaction also creates the `LockedLedger` of the
deployment at balance zero. The reserve starts admin-owned (see "Custody
follows the admin" below).

For burn/mint, the transaction checks the mint capability:

- `gg` must administer the instrument and co-sign the registration.
- The factory must be the canonical `CoinFactory` (see "gg is the only minter"
  below).
- The instrument id must be bound to the registering admin (see "Instrument
  binding" below).

The deployer also gives `claimedRootsNodeCid` and its disclosure. To find the
node, do these steps:

1. Get the `register` flow from the disclosure service with the `admin`,
   `instrument-admin`, `instrument-id` and `token-config` parameters.
2. Give the `covering claimed-roots GuardianGovernanceReplayNode` as `claimedRootsNodeCid`.

The service reads the `nextId` of the `NttGovernance` root. It calculates
`nttDeploymentNamespaceFor tokenConfig instrumentId admin nextId` and gives it
as `claimNamespace`, with `nextId` as `managerId`. A burn/mint namespace is the
same for each admin and each `nextId`.

The node covers `claimedRootDigest gg namespace` in the `gg` claimed-roots
tree. `ClaimGuardianGovernanceReplayRoot` records this digest. A second registration of one
pair fails with "digest already consumed". A wrong node fails with the core
text. If a registration changes `nextId` first, get the node again.

Two key-derived identities are bound to the REGISTERING admin. That admin is a
controller at registration, and its signature co-signs the created manager.
Thus the identities survive later admin handoffs (see the core README, message
publishing section):

- Transceiver address =
  `keccak256("wormhole:emitter:v1" ‖ gg ‖ gg ‖ emitterId)` (registrar `gg`,
  owner `gg`). Other chains register this VAA emitter as the peer. The watcher
  derives it and does not store it. It must be one shared `Emitter` for each
  deployment, because its address is the peer identity. The owner ordinal in
  the preimage is `gg`, not the registering admin, because `gg` co-signs each
  `Emitter` that it mints.
- Manager address =
  `keccak256("wormhole:ntt-manager:v1" ‖ gg ‖ registeringAdmin ‖ managerId)`.
  Registration computes it once and stores it in `managerAddress`. The
  distinct domain tag keeps an emitter and a manager with the same ordinals
  from colliding. The registering admin co-signs the manager at creation. Thus
  a party without that signature cannot forge the address of an existing
  manager to consume the inbound VAAs of that deployment. The address is
  stored and not recomputed. Thus a later `TransferAdmin` does not change it.

Registration is permissionless. Anyone can create junk managers that `gg` and
`nttCustody` co-sign. They are inert: their choices cannot move anything that
the creator could not already move. They do occupy the participants of the
signatories. This is ordinary spam. Synchronizer costs bound it, not this
package.

## Wire codec (`Wormhole.Ntt.Payload`)

Big-endian encoders for the three nested structures (`NativeTokenTransfer`,
prefix `0x994E5454`; `NttManagerMessage`; `WormholeTransceiverMessage`, prefix
`0x9945FF10`). Amounts travel as the NTT `TrimmedAmount`: an integer plus a
scale byte, at most 8 decimals. `TestNtt:testNttCodec` covers round-trips.

The same module also codes the governance packets of NTT:
`module(32) "Ntt" ‖ action(1) ‖ chain(2) ‖ <action-specific>`. The module id
`"Ntt"` makes sure that a core governance VAA and an NTT governance VAA never
replace each other. `NttGovernanceAction` is a sum type over the four actions
that guardians can sign:

- Accept an admin handoff (`AcceptAdminToGovernance`,
  `NttManager.AcceptAdminTransferByVaa`).
- Co-sign a gg-minted burn/mint registration (`RegisterBurnMintManager`,
  `NttGovernance.RegisterManagerByVaa`).
- Vet a factory rotation (`RotateToCanonicalFactory`,
  `NttManager.SetFactoryByVaa`).
- Edit the peer table of a gg-adminned deployment (`SetPeerByGovernance`,
  `NttManager.SetPeerByVaa`).

Every call site dispatches on the parsed constructor exhaustively and aborts on
the wrong one. This holds even where two actions share one byte layout
(accept-admin and rotate do). A guardian-signed VAA for one purpose must never
satisfy a different choice because its bytes parse.

Two more payloads go to the core bridge bare (no `0x9945FF10` framing). Only the
off-chain NTT Global Accountant consumes them. No chain has a receive path for
either. `TransceiverRegistration` (`0x18fc67c2`, 38 bytes) is part of every
`SetPeer`. `TransceiverInit` (`0x9c23bd3b`, 70 bytes) is part of
`RegisterManager` and publishes once. See "Accountant broadcasts" below.

## Send (`NttManager.Transfer`)

`Transfer` has the controller `user`, the token owner, alone. No admin or
operator takes part. It does these steps:

1. Trim the amount to the wire form.
2. Move the tokens of the user (lock or burn, see "Custody" below).
3. Assemble the nested message.
4. Publish it through the transceiver of the deployment with
   `Emitter.PublishMessage`.

The guardian watcher thus observes an ordinary core message. NTT has no
watcher code of its own.

The choice is nonconsuming. Everything that its body exercises runs on the
inherited signatory authority of the manager. The CIP-0056 factory checks
independently that the input holdings belong to `user`. Thus a caller cannot
lock or burn a holding that it does not own. The message id is the next
sequence number of the transceiver. `Transfer` reads it from the fetched
`Emitter` in the same transaction that publishes. Thus it equals the sequence
of the resulting VAA and is unique for each transceiver.

The sender pays the message fee. `PublishMessage` charges the `messageFee`
that governance sets to its `payer`. `Transfer` passes `payer = user`. The user
co-controls the nested `PublishMessage` as payer. Thus the fee comes from the
own allocation of the user (`feeAllocation`; pass `None` at fee 0). An NTT send
always pays the fee (`TestNtt:testNttSend`, `testNttTransferByDifferentUser`).

The user is not a stakeholder of these contracts: the manager, the transceiver,
the `CoreState`, the `LockedLedger`, the custody pot holding and the registry
factory. A submission thus attaches them as explicit disclosures. This is a
visibility need, not an authorization need.

The user names the deployment with the argument `expectedManagerAddress`.
Right after the pause check, `Transfer` aborts unless the `managerAddress` of
the manager equals this value. The abort text is "ntt: manager address does
not match the caller's expected manager". No token moves and nothing publishes
before this check.

The participant of the user usually cannot read the manager. Thus an
off-ledger service names the manager contract and discloses it. Registration
is permissionless and `gg` signs every manager. Thus a manager that another
admin registered is also genuine, with that admin as reserve custodian. A
client passes the manager address of its own configuration. Thus a wrong or
hostile service cannot send the tokens of the user to another deployment. The
core `RegisterEmitter` pins its registry in the same way, with
`expectedGuardianGovernance` (`TestNtt:testTransferRejectsUnexpectedManager`,
`TestRedTeam:testRedTeamTransferWireFieldBounds`).

The user also names the destination deployment with the argument
`expectedRecipientManagerAddress`. `Transfer` aborts unless the peer manager
for `recipientChain` equals this value. The abort text is "ntt: peer manager
for the recipient chain is not the expected destination manager". Thus a
stale or wrong peer cannot send the tokens to a destination manager that the
user did not select. The SDK option is `recipientManager`. The CLI and the
manual route pass the destination manager of their own configuration
(`TestDestinationManagerPin`).

The SDK reads only its own manager from the flow service
(`/v1/managers?managerAddress=`). A caller that knows the opt-in contract of
a flow gives its contract ID. The flow service then reads that contract by
its contract ID. Thus a preapproval flood cannot stop the flow. The SDK
options are these:

- `recipientPreapprovalContractId` of `redeem`: the `DepositPreapproval`
  (burn/mint) or the `TransferPreapproval` (lock/unlock) of the recipient.
- `custodianPreapprovalContractId`: the `TransferPreapproval` of the reserve
  custodian (lock/unlock). The deployment publishes it. Set it in
  `contracts.ntt.canton.custodianPreapprovalContractId` for each transfer, or
  as a `transfer` option for one transfer.

The SDK checks that the served preapproval is the named contract. When
`contracts.ntt.canton.mode` is not set, the SDK reads the mode of the
anchored `NttManager` first and refuses a custodian preapproval for a
burn/mint manager. When the flow service cannot see a named
`DepositPreapproval`, the redeem error says so and also states what the
covering replay node says of the digest. The other
reads of the `transfer` flow (`verifyAddresses`, `quoteDeliveryPrice`,
`setPeer`, `acceptOwnership`) send `omit-preapproval=true`. The service then
reads no preapproval.

See "Participant list limit" and "Residual property" in
[`disclosure/README.md`](disclosure/README.md).

The peer manager address is the 32-byte universal address that the peer
chain writes as `sourceNttManager` in its transfers. The route and the SDK
convert a native address with `toUniversal`:

| Chain  | Native manager address                                        | Universal address                               |
| ------ | ------------------------------------------------------------- | ----------------------------------------------- |
| EVM    | The `NttManager` contract address (20 bytes)                  | The address, left-padded with zeros to 32 bytes |
| Solana | The NTT program id (base58)                                   | The 32 bytes of the program id                  |
| Sui    | The object id of the manager `State` object (`0x` and 64 hex) | The 32 bytes of the object id                   |

The Sui form comes from `new` in
`sui/packages/ntt_common/sources/outbound_message.move`. It sets
`source_ntt_manager` from `contract_auth::auth_as`, which returns
`object::id_address` of the manager `State` object. The Sui test
`sui/packages/ntt/tests/ntt_tests.move:224` asserts this value. The package
id of the manager is a different value. Canton rejects a Sui transfer when
the peer holds the package id.

`Transfer` takes these arguments: `user`, `transceiverEmitterCid`,
`coreStateCid`, `ledgerCid` (lock/unlock only), `recipientChain`,
`recipientAddress`, `rawAmount`, `nonce`, `consistencyLevel`,
`inputHoldingCids`, `feeAllocation`, `extraArgs`, `expectedManagerAddress`
and `expectedRecipientManagerAddress`.

## Accountant broadcasts (bundled into `SetPeer` / `RegisterManager`)

`TransceiverRegistration` and `TransceiverInit` publish as a bundled effect of
the choices that change the state each payload attests to.

- `SetPeer` (`controller admin, payer`, consuming) publishes
  `TransceiverRegistration` at nonce 0. The prefix is `0x18fc67c2`. The payload
  has 38 bytes: `prefix(4) ‖ peerChain(2) ‖ peerAddress(32)`. It publishes
  each time `SetPeer` runs: for the first peer of a chain and for each
  replacement.
  - `payer` is an explicit parameter. The direct admin path calls it with
    `payer = admin`. `SetPeerByVaa` (below) calls it with `payer = executor`.
    Thus the relayer funds the fee of the governance path, not `gg`.
  - `payer` must co-control. Daml authorization does not carry the controllers
    of a choice past a nested exercise on the same contract. Without `payer`,
    the nested `PublishMessage` (`controller owner, payer`) loses the
    authority of the caller when a wrapper choice like `SetPeerByVaa` calls
    `SetPeer`.
  - `SetPeer` exercises the transceiver `Emitter` of the deployment in the
    same transaction as the peer-table update. It returns the resulting
    `WormholeMessage` with the new manager cid.
- `RegisterManager` publishes `TransceiverInit` exactly once, at registration.
  It uses nonce 0 and `admin` pays. The prefix is `0x9c23bd3b`. The payload has
  70 bytes: `prefix(4) ‖ managerAddress(32) ‖ mode(1) ‖ tokenAddress(32) ‖
decimals(1)`. It holds the manager address of the deployment, the mode
  (`0` = lock/unlock, `1` = burn/mint), the token address and the decimals.

To announce a registration again, exercise `SetPeer` with the same peer values
(see the divergence note below). Registration runs once for each deployment.
Thus the init broadcast of `RegisterManager` has no replay path. An accountant
that needs a signed VAA again fetches it again from the guardian API. It does
not ask the chain to emit it again. Neither publish checks `paused`: a pause
blocks value movement, not administration. Neither publish touches the
`LockedLedger`, the factory or any holding.

**Divergence from EVM.** The EVM transceiver peer is immutable once set
(`PeerAlreadySet`). This keeps the bookkeeping of the accountant simple. The
Canton peer stays replaceable: `SetPeer` always accepts a new value for
`peers[chainId]` and always broadcasts again. This divergence changes the
accounting:

- The peer entries of the accountant are write-once for each
  `(emitter, peer chain)`. `ntt-global-accountant/src/contract.rs` rejects a
  second registration with `"peer entry for this chain already exists"`.
- Each transfer observation reads `TRANSCEIVER_PEER`. A cross-registration
  check bails with `"peers are not cross-registered"` if the two sides
  disagree.
- After a peer rotation from W to X, the accountant keeps W forever. Inbound
  transfers from the new peer X fail with `MissingHubRegistration`, because
  the accountant never recorded X. Outbound transfers to X still resolve
  against the stale W entry, and cross-check against it.
- The accounting of the corridor for that chain is then wrong for good. No
  on-chain repair path exists, because `transceiverEmitterId` is immutable.

This does not argue for write-once peers on Canton. Write-once peers would
disable `SetPeerByVaa`, whose purpose is peer edits by the quorum. Local
routing correctness matters more than the bookkeeping of the accountant. A
peer rotation is a **deployment-level event**, as it is on EVM. On EVM, the
answer is to deploy a new transceiver. The Canton equivalent is a new
deployment (new manager, new emitter), because the emitter identity never
changes in place. `TestNtt:testSetPeerReplacementBroadcastsAgain` pins the
local-routing half. The accountant-side consequence is operational and no test
covers it.

The accountant processes `TransceiverInit` only from lock/unlock (hub)
managers. The peer registrations of the hub register the burn/mint spokes.

**Token address.** A CIP-0056 `InstrumentId` (`admin : Party, id : Text`) has no
native 32-byte form. Thus `TransceiverInit.tokenAddress` is
`keccak256("wormhole:ntt-token:v1" ‖ lp(adminText) ‖ lp(id))`. It uses the
length-prefixed-hash convention of the manager and transceiver address
derivations above. `RegisterManager` computes it once and stores it on the
manager (`tokenAddress`). It is not recomputed. Thus it survives `TransferAdmin`
as `managerAddress` does. `TestNttVectors:testVectorTokenAddress` pins it.

**Shared sequence counter.** Both payloads publish through the same transceiver
`Emitter` as `Transfer`. Thus registration and init messages share the
sequence space with transfer messages. The `TransceiverInit` of
`RegisterManager` claims sequence 0. The emitter sequence of a fresh deployment
is thus 1 before its first `Transfer`. Each later `SetPeer` increases the
counter again. A consumer must discriminate by the 4-byte payload prefix
(`0x9945FF10` transfer, `0x18fc67c2` peer registration, `0x9c23bd3b` init). A
consumer must not assume that a sequence number implies a transfer.

**Governance-gated peer edits (`SetPeerByVaa`).** The guardian quorum can edit
the peer table of a gg-adminned deployment by vote, instead of a live `admin`
action. The old admin hands the role to `guardianGovernance` (see "Custody follows the
admin" below). `SetPeerByVaa` has `controller executor` and is nonconsuming.
It takes NTT governance action 4, a 142-byte packet:
`module(32) ‖ action(1)=4 ‖ chain(2) ‖ managerAddress(32) ‖ configEpoch(8) ‖
peerChain(2) ‖ peerManagerAddress(32) ‖ peerTransceiverAddress(32) ‖
peerDecimals(1)`. It runs the same check ladder as
`AcceptAdminTransferByVaa`:

- The disclosed `CoreState` must match the own guardian trust anchor of the
  deployment.
- The core checks the VAA and consumes its digest into the replay trie of `gg`,
  sub-scoped by the `namespace` of the deployment. Governance VAAs and transfer
  VAAs share one trie. Thus a governance VAA never replays as a transfer VAA,
  and a transfer VAA never replays as a governance VAA.
- Only the CURRENT guardian set signs the VAA.
- The standard emitter chain and address match.
- The target chain and `managerAddress` match.

`configEpoch` has the same position as in actions 1 and 3. It must equal the
current `configEpoch` of the manager. Each `SetPeer`, `SetFactory`,
`SetFactoryByVaa`, `TransferAdmin`, `SetPaused`, `SetPausedByVaa` and
`ProposeAdminTransferByVaa` increases it by 1. Thus a withheld or
superseded VAA never reinstates a peer that a later edit replaced, and a VAA
from an earlier admin tenure stays invalid.

`SetPeerByVaa` also requires `admin == guardianGovernance` before it nests a
`SetPeer` exercise with the parsed peer values. The nested exercise has
`payer = executor`. Thus the relayer funds the broadcast fee, not `gg`. A
governance-driven edit broadcasts exactly as an admin-driven edit does. Any
`executor` (a relayer) can submit. The VAA is the only authority that matters.

## Receive (`NttManager.Release` / `NttManager.Mint`)

Inbound delivery is permissionless. Any `executor` (a relayer, the recipient or
anyone) submits with only disclosed contracts. The identity of the executor
carries no authority. The checks are the gate. Both inbound choices run the
same checks, in this order:

1. Pin the disclosed `CoreState` to the committed `guardianGovernance` of the
   deployment (through `GetGuardianGovernance`). A forged `CoreState` under a
   throwaway gg party lacks the signature of the real `gg`. It fails the pin
   (`TestNtt:testReceivePinsGuardianGovernance`).
2. Check the guardian signatures of the VAA and consume its digest, in one
   step, with the core `VerifyAndConsumeGuardianGovernanceVAA`. The scope is
   the `gg` trie with the derived `namespace` of the deployment. Thus each
   deployment consumes a VAA at most once, independently of each other
   deployment under the same `gg`. An admin handoff does not change the scope.
3. Check that the VAA emitter is the configured peer transceiver for its source
   chain.
4. Check that the source manager address of the nested message matches the peer.
5. Check that the recipient manager address matches this deployment.
6. Bind the `recipient` that the caller supplies to the `recipientAddress` of
   the VAA (see below). Thus a relayer cannot steer the payout.

`Release` (lock/unlock) then debits the `LockedLedger` of the deployment. The
ledger rejects any amount above the balance. `Release` transfers custody
holdings from the `reserveCustodian` of the deployment to the recipient.

`Mint` (burn/mint) mints through the standing `DepositPreapproval` of the
recipient.

A submitter can only cause the VAA-bound transfer to the VAA-bound recipient.
The choice rescales the received wire amount to the decimals of the local token
before it pays out. It truncates precision that the token cannot represent.
Thus a receive never pays out more than the sender sent.

**The deposit pre-approval.** The owner signs a CIP-0056 holding. A Daml choice
body carries only the signatories of the exercised contract and the controllers
of the choice. It never carries the `actAs` set of the submission. Thus a
relayer cannot supply the signature of the recipient for a mint, and the
recipient can be offline. The recipient signs once, up front. It creates a
`DepositPreapproval` (one self-signed create, the NTT analog of the
`TransferPreapproval` of Canton Coin). `Mint` runs the mint inside the
`Deposit` choice of that contract. There, the stored signature of the
recipient and the instrument-admin authority of `gg` (supplied by the manager)
are in scope.

A missing, revoked or mismatched pre-approval aborts the whole transaction
before the transaction consumes the VAA digest. Thus the same VAA is
deliverable after the recipient opts in. `Deposit` is nonconsuming (one
approval, unlimited deliveries). Only the owner can `Revoke`.

**Party address.** A Canton `Party` id has no fixed-size form for a 32-byte
wire field. Thus the address is a hash:
`partyAddressFor party = keccak256("wormhole:v1" ‖ lp(partyToText party))`.
The same address is the `recipientAddress` of a transfer into Canton. It is
also the `sender` of the `NttManagerMessage` that `Transfer` publishes.

**Recipient binding.** The sender of a transfer into Canton puts
`partyAddressFor recipient` in the `recipientAddress` of the VAA. The inbound
path computes the hash again from the `recipient` that the caller supplies. It
checks the hash against the VAA. The binding is inside the guardian-signed VAA.
Thus no relayer can redirect it.

The tradeoff is deliberate. A Party id is permanent. A VAA is bound to the
recipient party as it existed when the sender hashed it. A recipient who needs
a different party (lost key, custodial migration) needs a new send.

`testPartyAddressForVector` pins the encoding: `vector-recipient::1220deadbeef`
gives `4c3feac3d35c3b4bcd02a9b3faa309c8ed0b33163e2161908f691980319f7947`. The
live harness in `testing/go/` covers the matching-recipient path. A static
fixture cannot name a freshly allocated Party.

## Token integration and custody

The manager calls the CIP-0056 factories directly: `TransferFactory` for
lock/unlock, `BurnMintFactory` for burn/mint.

**The factory is deployment configuration, not input of each call.** The
factory of a registry is a stateless service contract (a reified dictionary).
All its choices are nonconsuming. Thus its cid is stable. It changes only when
the registry itself upgrades. The manager commits the factory cid at
registration. It uses that committed cid for every lock, burn, unlock and mint.
`admin` refreshes it with `SetFactory` when a registry upgrade happens.

This stops an untrusted caller from substituting a look-alike factory:

- Holdings are interface-only. Thus the factory is the only actuator of any
  token movement.
- The ledger cannot authenticate a cid that a caller supplies. An interface
  view is implementation-controlled and can lie. Contract keys do not exist.
- If the sender chose the factory, a malicious factory could report a lock or
  burn that did not happen. The manager would still emit a genuine,
  value-bearing VAA. This is bridge inflation.

The committed factory removes the choice of the caller. The trust reduces to
the deployment `admin`. Every peer already trusts it, because the peer
registered it. EVM and Solana NTT place the same trust in the configured token
of a peer. The reach of `admin` ends at its own reserve (see below).

On a gg-adminned deployment, the committed factory is the factory that the
quorum vetted when it accepted the role. A rotation is automatically a
governance action. The other residual is liveness. If the registry rotates its
factory before `admin` refreshes the committed cid, transfers pause. They never
settle wrongly.

**gg is the only minter.** A burn/mint deployment mints only instruments that
`gg` administers, through the canonical `Token.CIP0056.CoinFactory` (vendored
in `dars/`). Every path that commits a burn/mint factory (`RegisterManager`,
`RegisterManagerByVaa`, `SetFactory`, `SetFactoryByVaa`) pins it to that
template with admin `gg` (`requireCanonicalFactory`). `gg` co-signs each
live-signed path. External minters are not supported. The manager publishes a
value-bearing VAA after each burn. Thus it must be able to check the burn. NTT
cannot check the code of a factory from another minter. That factory can report
a burn that did not occur. To bridge a token that `gg` does not administer, use
lock/unlock.

The canonical-factory pin uses the package name, not the package ID. Canton
resolves a template by package name across upgrades. Thus
`requireCanonicalFactory` accepts a `CoinFactory` of each vetted
`token-cip0056` version. An interface choice runs the code of the vetted
version that the submitter prefers. Thus, on each participant that hosts `gg`,
the vetting of a new `token-cip0056` version is a decision about the `gg` mint
authority. Vet a new version only after a review of its `CoinFactory` and
`Coin` code.

**Custody follows the admin.** A deployment registers with its reserve owned by
its own `admin`. It is fully operational and explicitly custodial. The admin
owns the reserve outright. Users trust it as they trust a custodial bridge.
Wallets must show who the admin is.

`TransferAdmin` hands over the role, normally as propose-accept. The current
admin exercises `ProposeAdminTransfer`, which sets `pendingAdmin` on the
manager. One transfer is pending at a time. The admin retracts it with
`RetractAdminTransfer`. Each change that increases `configEpoch` clears it.
The pending admin observes the manager. It accepts at its own pace with
`AcceptAdminTransfer` and names the committed factory that it vetted. The ledger balance
moves from the tracked custody holdings to the new `reserveCustodian`. The
rest stays with the old custodian. The registry must take exactly the balance
from the old custodian. It must deliver exactly the balance to the new
custodian.

Handing the role to `gg` is the custody opt-in of the guardian quorum. The
reserve moves to `nttCustody`. The old admin cannot touch it. Every inbound
movement is VAA-gated. All admin operations (peers, factory rotation, a further
handoff) become governance actions. A demotion from `gg` moves the ledger
balance from `nttCustody` to the new admin.

The handoff changes nothing on the wire:

- The manager and transceiver addresses are bound to the registering admin, not
  the current admin.
- The replay scope is the derived `namespace` under `gg`. Neither depends on
  who holds `admin`.
- The owner authority of the transceiver `Emitter` is the own authority of `gg`.
  It comes from the signatories of the manager, not from `admin`.

Thus peers, in-flight VAAs, ledger accounting and outbound sends do not change
at a handoff.

The one on-ledger side effect is bookkeeping. The `LockedLedger` carries the
current admin as an observer. This is visibility only: the admin sees its own
reserve accounting without a disclosure round-trip. The handoff recreates the
ledger once to move the observer to the incoming admin. The same choice serves
plain admin succession between ordinary parties. It also lets `gg` hand the
role back.

**Governance runs by VAA, not live signature.** The admin handoff above needs
no live `gg` signature. The current admin sets `pendingAdmin` to `gg`. Then
any permissionless relayer submits a guardian-signed `AcceptAdminToGovernance`
VAA (`NttManager.AcceptAdminTransferByVaa`). The authority of
`gg` comes from the signatories of the manager. It is not live.

The same pattern covers the two other points where a gg-minted deployment
needs a live `gg` signature otherwise:

- Creation of the deployment (`NttGovernance.RegisterManagerByVaa`). The
  guardians co-sign the registration with the admin. `gg` is not in the
  controller list.
- Rotation of the committed factory (`NttManager.SetFactoryByVaa`). Any
  relayer submits it (`controller executor`), so a gg-adminned deployment can
  rotate its factory.

Both paths have the same gates as the admin handoff:

- Only the current guardian set signs the VAA.
- The own replay trie of the deployment consumes the VAA.
- A factory template-pin applies to the canonical, gg-administered
  `CoinFactory`. A VAA cannot name a contract id. Thus a ByVaa path can commit
  only the one factory that `gg` deployed at genesis.

A gg-minted deployment thus needs no live `gg` signature after the genesis
`NttGovernance` ceremony. Registration, peer edits and the admin handoff to
`gg` all use signed VAAs.

The `RegisterBurnMintManager` VAA names the initial admin with one byte after
`tokenDecimals` (69 bytes in total): 0 is the registering admin, 1 is `gg`.
Other values abort the parse. With 1, the manager starts gg-adminned. No
handoff VAA is necessary. A handoff VAA names a manager address, and the
manager address depends on `nextId` at relay, so a racing registration can
break it. The manager address, the namespace and the fees still bind to the
registering admin.

With 0, the deployment is admin-trust until a handoff. The registering admin
controls `SetPeer`, whoever authorized the registration.

A gg-adminned deployment has two more governance actions. Each requires
`admin == guardianGovernance`, the current `configEpoch` and any relayer:

- `SetPausedByVaa` takes action 5, a 76-byte packet:
  `module(32) ‖ action(1)=5 ‖ chain(2) ‖ managerAddress(32) ‖ configEpoch(8) ‖
newPaused(1)`. `newPaused` is 0 (unpause) or 1 (pause). Other values abort.
- `ProposeAdminTransferByVaa` takes action 6:
  `module(32) ‖ action(1)=6 ‖ chain(2) ‖ managerAddress(32) ‖ configEpoch(8) ‖
partyLength(2) ‖ newAdmin(partyLength)`. `newAdmin` is the UTF-8 party id,
  from 1 to 255 bytes. The packet has exactly 77 + `partyLength` bytes. The
  choice sets `pendingAdmin` to `newAdmin`. `newAdmin` is not `gg` and not
  `nttCustody`. No other transfer is pending.

**Operator rule: keep the transceiver `Emitter` of a live manager.** Do not
retire a transceiver Emitter while its NttManager is live. The manager can then
never publish again, and the disclosure flows fail.

**Operator rule: re-sign a standby pause VAA after each epoch change.** A
signed pause VAA pins one `configEpoch`. Each change that increases
`configEpoch` makes it stale. Sign a new standby pause VAA after each change.

**Operator rule: hand a gg-adminned deployment back by VAA.**

1. Read the current `configEpoch` of the manager.
2. Sign a `ProposeAdminTransferByGovernance` VAA (action 6) that names the new
   admin and that `configEpoch`.
3. Relay the VAA with `ProposeAdminTransferByVaa`.
4. Tell the new admin to exercise `AcceptAdminTransfer`. For lock/unlock, the
   new admin supplies its `TransferPreapproval` in `extraArgs`. The ledger
   balance moves from `nttCustody` to the new admin.

**Operator rule: sign a peer VAA after the registration.** The quorum signs a
`SetPeerByGovernance` VAA that names a `managerAddress` only after the
registration commits.

**Operator rule: sign for the current epoch.** The quorum signs a governance
VAA for the current `configEpoch` of the manager only. A VAA for a future
epoch can become valid after an unrelated change.

**Operator rule: sign one governance VAA per epoch.** Each manager
governance VAA that executes increases the `configEpoch` of the manager by 1.
Thus a second VAA for the same epoch fails. Sign the next VAA only after the
last VAA executes, for the new `configEpoch`.

**Why the partition is by owner.** Isolation between deployments follows from
ownership. It does not follow from accounting or holding topology.

- Reserves of different custodians cannot mix, whatever a factory reports. A
  deployment that commits a dishonest factory can inflate only its own ledger.
  It can drain only its own admin-owned reserve.
- Only deployments whose admin role the quorum accepted, and whose factories
  the quorum vetted, share the `nttCustody` pool.
- A registry cannot change ownership. Registries reorganize holdings under the
  bridge (the rounds of Canton Coin merge, expire and recreate contracts).
  This erases each partition that uses specific contract ids, such as a pinned
  pot cid or an escrow. It never changes who owns the value.
- Every choice body carries all four signatures. Thus the manager checks that
  the `reserveCustodian` of the deployment owns each custody holding that it
  spends. The ambient `nttCustody` authority in the choices of another
  deployment can never reach the `nttCustody` pool.

**The locked ledger.** Wormhole attests only that an emitter emitted bytes. It
does not attest that value backs a transfer. Thus a deployment that trusts a
hostile peer must not release more than it locked:

- The manager credits the `LockedLedger` of the deployment on each lock.
- The manager debits the `LockedLedger` on each release.
- `Debit` rejects amounts above the balance.

In the `nttCustody` pool, reserves of one instrument are fungible across
gg-adminned deployments. There, this cap keeps a hostile-peer deployment away
from the collateral of the other deployments. Each credit is atomic with its
deposit. Each debit is atomic with its release. Thus the sum of the balances
never exceeds the physical holdings of `nttCustody`. The cap of each
deployment stays satisfiable for each choice of holdings that a release
spends. Message fees go to `feeCustody`, not to `gg` and not to `nttCustody`.
Thus a release cannot spend fee holdings.

**Tracked custody holdings.** Custody holdings are visible only to their
stakeholders (the custodian and the registry admin). An executor can only
spend what someone discloses to it. The `LockedLedger` lists the holdings that
this deployment received (`custodyHoldingCids`, at most 8):

- A lock merges its deposit with the tracked holdings in one custodian
  self-transfer. Thus no fresh holding outlives the lock.
- A release spends every tracked holding and tracks the change.
- `ConsolidateCustody` (any caller, no holding argument) merges the tracked
  holdings with one self-transfer. It also refreshes an idle Canton Coin
  holding. One run per 24 hours of ledger time bounds the fees that a stranger
  can make the reserve pay (`lastConsolidatedAt`).
- `TopUpCustody` (any donor) transfers the donor's own holdings to the
  custodian inside the choice. The received holdings merge with the tracked
  ones.
- `AdoptCustodyHoldings` (custodial admin only, refused while `gg` is admin)
  adds holdings that the custodian already owns.
- At a ledger balance of 0, a lock or a top-up does not merge. The received
  holdings replace the tracked list. The holdings tracked before stay with the
  custodian, untracked.

Every merge self-transfer must leave no sender change. Each lock and donation
first checks that the sender owns its input holdings.

**Repair of an archived tracked holding.** A tracked holding can become
archived outside the bridge, for example Canton Coin dust that the DSO
expires (`REDTEAM.md` F4). Then `Release`, `ConsolidateCustody`,
`TransferAdmin` and each lock fail until a replacement:

- Custodial deployment: the admin runs `ReplaceCustodyHoldings` with its own
  holdings. Their total must cover the ledger balance.
- gg-adminned deployment: any donor runs `ReplaceCustodyByDonation` and
  delivers at least the ledger balance. The received holdings replace the
  list. The holdings tracked before stay with `nttCustody`, untracked.

`Release`, `ConsolidateCustody` and `TransferAdmin` spend only the tracked
list. Thus a caller cannot spend or merge the holdings of a sibling deployment
of the same custodian. The disclosure service serves each tracked holding as
the role `tracked custody Holding <index>`.

The manager also validates each holding that the registry reports back. Each
receiver holding, release input and release change holding must be the
expected party's own, of this instrument, unlocked, and signed by the
instrument admin. Each adopted holding gets the custody validation too.

**Zero sender fees (lock/unlock).** A lock/unlock deployment needs a registry
that charges the sender zero fees on a transfer. `Release` asserts that the
custodian gives up exactly the release amount (`SenderOutflowEqualsAmount`). A
lock admits a sender fee, because its check reads only the new holdings of the
custodian. Thus, on a registry that charges the sender a fee, each lock
succeeds and each `Release` aborts. The locked value then stays in custody with
no release path. Canton Coin charges zero sender fees in Splice 0.10.2. Release
0.4.17 removed holding fees from transfers (CIP-78). Release 0.5.16 set all
`AmuletConfig` fees to zero (CIP-107). `REDTEAM.md` (N4) records the source
references and a LocalNet release from an aged pot.

**Instrument binding (burn/mint exclusivity).** Burn/mint deployments are
isolated by instrument. A manager mints only its own `instrumentId`. This is
meaningful only if an instrument belongs to at most one deployment.
Registration is permissionless. Thus the system must enforce exclusivity.
Lookup cannot enforce it: contract keys do not exist, so "nobody has claimed
this instrument yet" is not a fact that the ledger can check. A
claimed-instruments set on the root would grow without bound.

Instead, the binding lives in the identity of the instrument. `RegisterManager`
requires `instrumentId.id == nttInstrumentIdFor admin nonce`, a hash commitment
to the registering admin. The creation of a CIP-0056 instrument fixes its id. Thus
the creator of the instrument decides, once and for good, which admin can bind
a manager to it. This is the role of the `setMinter` pointer of EVM NTT. Here
it attaches to the immutable instrument identity, not to a mutable token field
(`TestNtt:testBurnMintInstrumentIsExclusiveToItsAdmin`).

The burn/mint namespace also binds to the instrument identity:
`nttBurnMintNamespaceFor` hashes the instrument admin and id only. The core
records each `(gg, namespace)` claim one time in the `gg` claimed-roots tree.
The tree records each claim of `gg`: lock/unlock, burn/mint and governance
namespaces. The core splits it into bounded nodes. A burn/mint namespace has
one value for each instrument, so the tree records each burn/mint instrument
one time.
Thus a second burn/mint registration of one instrument fails, with a new VAA,
without a VAA, or on a second root
(`Test.TestBurnMintInstrumentHasOneManager`).

Three consequences follow:

- The admin party must be durable. Nobody can re-point the binding. Recovery
  from a lost admin party needs a new instrument and a holder migration.
- No choice archives an `NttManager`. If the burn/mint manager of an
  instrument stops working, nothing can replace it for that instrument.
  Recovery needs a new instrument or a new namespace tag in a later package.
- The creator must create the instrument with the binding already in its id.
  This is a deployment-setup need. The code documents it and does not enforce
  it.

**Synchronous settlement.** Lock and release need the `TransferFactory_Transfer`
of the registry to settle in the same transaction. A `Pending` or `Failed`
result aborts. Thus a two-step registry flow never leaves the bridge with a
false record that value moved.

Delivery to an arbitrary receiver (the custodian on lock, the recipient on
unlock) still depends on the receiver pre-approval of the registry (for example
the `TransferPreapproval` of Amulet). This is outside the control of NTT. Admin
custody has one practical upside: the receiver of the lock is the admin itself.
The admin can arrange that pre-approval itself. A gg-adminned deployment needs
the pre-approval arranged for `nttCustody`. The quorum takes this on when it
accepts the role.

## Contention and contract churn

Config choices consume the manager itself (`SetPeer`, `SetFactory` and the rare
`TransferAdmin`). A config edit leaves the manager cid stable across ordinary
`Transfer` traffic, which is nonconsuming. These operations serialize:

- Publishing, on the transceiver `Emitter`. Every `PublishMessage` consumes the
  `Emitter` and returns the successor cid to its caller with the published
  message.
  - `SetPeer` bundles its registration broadcast through the same emitter (see
    "Accountant broadcasts"). Thus a peer edit contends with `Transfer`
    traffic on the identical contract.
  - The one-shot init broadcast of `RegisterManager` contends in the same way,
    but only once, at registration. `RegisterManager` forwards the returned cid
    of the broadcast. Thus it returns a live `Emitter`, and the caller does not
    resolve it again after registration.
  - A later `SetPeer` or a racing `Transfer` churns the same contract. A holder
    of an older cid resolves it again before its next publish.
- Lock-mode value movement, on the `LockedLedger` and the custody pot holding.
  `Transfer` and `Release` both touch them, in the same transactions.
  Burn/mint deployments have no ledger. Their sends contend only on the emitter.
  Their mints contend only on the replay trie.
- VAA consumption, on the covering replay-trie node.

A submission that loses a race resolves the fresh cid and retries. The core
publish path uses the same fail-closed pattern. This is a liveness cost, not a
correctness cost. It is griefable. A dust-transfer spammer can keep the emitter
churning fast enough that an urgent peer repoint (for example, to retire a
compromised peer) keeps losing the race. The admin is not an `Emitter`
stakeholder. Thus each retry needs a fresh off-ledger disclosure round-trip.

The runbook for an urgent peer change is: **pause first, then `SetPeer`**.
`SetPaused` (`admin`-controlled) takes no `CoreState` and no `Emitter`. Thus it
can never lose this race. After `SetPaused`, `Transfer` aborts
outright. This stops new contention on the emitter before the retry of the peer
edit.

## Follow-ups

- Never-opted-in recipients: a pending-and-claim fallback would let delivery
  proceed before opt-in. The fallback mints a pending instruction that the
  recipient claims later. It is out of scope.
- Foreign-admin lock/unlock against a real registry: the mock factory of
  `Test.TestNtt` models receiver pre-approval only as a co-signature
  (`preapprovedReceivers`). `Test.TestRedTeam` runs lock, release,
  consolidation and the custody hand-off against an issuer `CoinFactory` with
  `TransferPreapproval`. A LocalNet run of the `nttCustody` hand-off on Canton
  Coin is open.
- Drive the VAA-gated governance actions (`AcceptAdminTransferByVaa`,
  `RegisterManagerByVaa`, `SetFactoryByVaa`) from the playground CLI (`vaagen`,
  `ntt-playground` deploy and accept commands). This is playground-only
  tooling.
- A LocalNet integration test that drives `RegisterManagerByVaa` and
  `SetFactoryByVaa` end to end against freshly allocated Party ids
  (`canton/testing/go`). The registration binding contains Party text.
  Thus only that test can reach the happy path and the non-canonical-factory
  template-pin. Daml Script cannot (see
  `TestNtt:testRegisterManagerByVaaBindingMismatch`).
- Inbound rate limits (EVM NTT parity): a governance-set cap on the inbound
  release and mint rate. It would bound the damage from a compromised peer
  beyond the `LockedLedger` cap. Isolation does not need it. It is open.
- Sharding of the `LockedLedger`, if lock-mode send and release contention
  matters in practice.
- The permanent recipient-address binding (see "Recipient binding").
