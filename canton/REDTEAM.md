# NTT on Canton: red-team results

This document records the attacks in `test/daml/Test/TestRedTeam.daml`.
Rows O1 and O2 are in `test/daml/Test/TestNttOperatorIndependence.daml`.
Row N7 is in `test/daml/Test/TestNtt.daml`, and row N7a is in `genesis-test/daml/Test/TestAcceptGenesis.daml`.
Each test runs one or more attacks and asserts that each attack fails.
A failing test is a finding.

## Harness

The harness signs VAAs in the script with a generated secp256k1 guardian key.
Thus an inbound transfer can name a recipient party that the script allocates.
Lock/unlock deployments bridge a `Coin` of a foreign issuer.
The issuer's `CoinFactory` is the registry, so the registry checks each input holding.
Burn/mint deployments use the canonical gg `CoinFactory`.
The `NttGovernance` root has a separate custody party, `nttCustody`.

## Results

| ID   | Attack                                                                                                                                                   | Test                                                                 | Result               |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------- |
| A3   | Replay a consumed VAA on `Release` and `Mint`: same manager, other executor, other manager, other replay trie, other mode                                | `testRedTeamReplayRejected`                                          | Held                 |
| A4   | Commit a non-canonical factory through `SetFactoryByVaa` and `RegisterManagerByVaa`                                                                      | `testRedTeamGovernanceForgeriesRejected`                             | Held                 |
| A5   | Lock or burn a forged holding, a holding of another owner, a holding of another instrument, one coin two times                                           | `testRedTeamLyingHoldingsRejected`                                   | Held                 |
| A10  | Release more than the ledger balance, after a drain                                                                                                      | `testRedTeamLedgerOverdrawRejected`                                  | Held                 |
| A11  | Wrong target chain, zero amount, decimals above 8, maximum amount, wrong emitter, wrong source manager, wrong guardian set, foreign key, wrong recipient | `testRedTeamInboundEdgeCasesRejected`                                | Held                 |
| A12  | Governance VAAs with a wrong emitter chain, emitter address, guardian set, epoch, manager, chain, or action; replay; stale epoch after a rotation        | `testRedTeamGovernanceForgeriesRejected`                             | Held                 |
| A13  | A relayer or a stranger moves the admin role, a peer, the ledger, or custody; gg alone sets a peer                                                       | `testRedTeamUnauthorizedMovesRejected`                               | Held                 |
| N1   | Registry code mints a gg-administered instrument after the quorum accepts custody                                                                        | `testRedTeamQuorumCustodyRegistryCannotMintBridgedInstrument`        | Fixed (F1)           |
| N1a  | Under quorum custody, registry code forges a transfer from another transceiver or sets a peer on another gg-adminned manager                             | `testRedTeamQuorumCustodyRegistryCannotUseGovernanceAuthority`       | Fixed (F1)           |
| N1b  | A root, manager, registration, or hand-off makes gg a custodian, `nttCustody` an admin, or `gg` the `nttCustody` of a manager                            | `testRedTeamReserveCustodianIsNeverGuardianGovernance`               | Held                 |
| N1c  | A hand-off moves a pooled sibling reserve; a registry takes or delivers an incorrect hand-off amount                                                     | `testRedTeamAdminTransferMovesOnlyTheLedgerBalance`                  | Fixed (F1 follow-up) |
| N2   | A third-party relayer delivers a release on a production registry                                                                                        | `testRedTeamThirdPartyRelayerReleasesOnCoinRegistry`                 | Fixed (F2)           |
| N2a  | Registry takes an incorrect custodian outflow, misroutes change, or answers Pending                                                                      | `testRedTeamThirdPartyReleaseRejectsInexactCustodianOutflow`         | Held                 |
| O1   | A former operator creates or archives an NTT root, a manager, or a ledger that names the real `gg`                                                       | `TestNttOperatorIndependence:testFormerOperatorHasNoNttPower`        | Held                 |
| O2   | Redeem one inbound VAA two times: same deployment, a foreign trie, a sibling deployment, an admin-claimed root                                           | `TestNttOperatorIndependence:testInboundVaaRedeemsOncePerDeployment` | Held                 |
| N2b  | Registry reports a bad deposit or change: wrong owner or instrument, locked, unsigned, duplicate, or an input                                            | `testRedTeamRegistryMisreportedHoldingsRejected`                     | Held                 |
| N3   | Outbound wire fields one step outside the range, 63-character or 65-character addresses, and boundary values                                             | `testRedTeamTransferWireFieldBounds`                                 | Fixed (F3)           |
| N4   | A third-party relayer releases Canton Coin from an aged custody pot                                                                                      | LocalNet, `NTT_RELEASE_AFTER_ROUNDS=5 ntt_lock_unlock.sh`            | Held                 |
| N5   | The DSO expires an idle custody pot of Canton Coin as dust                                                                                               | Splice 0.10.2 source                                                 | Open (F4)            |
| N6   | A lock/unlock admin alone publishes on its gg-owned `Emitter`, sets a burn/mint factory, hands the admin role to gg, or registers a burn/mint deployment | `testRedTeamLockUnlockAdminCannotUseGgAuthority`                     | Held                 |
| N7   | Claim one (`gg`, namespace) pair two times, or claim with a wrong claimed-roots node                                                                     | `testRegistrationClaimsTheDeploymentPairOnce`                        | Held                 |
| N7a  | Two first geneses of one `gg` make two trees; one registration registers two times                                                                       | `testTwoFirstGenesesInOneTransactionMakeTwoClaimedRootsTrees`        | Open (guardian rule) |
| F-12 | The new admin accepts a proposal from an earlier tenure after the role comes back                                                                        | `TestConfigEpoch:testStaleProposalRejectedAfterAdminRoundTrip`       | Fixed (config epoch) |
| F-9  | A relayer submits a peer VAA from before an admin round trip                                                                                             | `TestConfigEpoch:testStalePeerVaaRejectedAfterAdminRoundTrip`        | Fixed (config epoch) |
| F-6  | A relayer submits a handoff VAA across tenures or after a peer change in one tenure                                                                      | `TestConfigEpoch:testHandoffVaaRejectedAcrossTenures`                | Fixed (config epoch) |

A4 note: the harness cannot make a `CoinFactory` from a different package version.
The test package can depend on one `token-cip0056` DAR only.

A4 note: the canonical-factory pin uses the package name, not the package ID.
`requireCanonicalFactory` accepts a `CoinFactory` of each vetted `token-cip0056` version.
An interface choice runs the code of the vetted version that the submitter prefers.
Thus each new `token-cip0056` version that a gg host vets is a decision about the gg mint authority.

## F1: quorum custody gives gg authority to registry code

Severity: Critical.
Status: fixed.
The attack needs the quorum to accept custody of a lock/unlock deployment.
Before the fix, the registry can mint each burn/mint instrument with no limit.
It can also publish each payload from each NTT transceiver.
A forged `PublishMessage` on a gg-owned transceiver gives a VAA with no lock or burn behind it.
The peer chain then mints or releases value that no deposit backs.
It can also change each manager whose admin is gg.

### Cause

- `TransferFactory_Transfer` has the controller `transfer.sender`.
- Before the fix, the custodian after `AcceptAdminTransferByVaa` is gg.
- `ConsolidateCustody`, `Release`, `TransferAdmin`, and the lock merge in `Transfer` send with `sender = admin`, which is gg.
- Thus the body of the registry choice has the authority of gg.
- The canonical `CoinFactory` has gg as its only signatory. `BurnMintFactory_BurnMint` needs only gg and the extra actors.
- `Emitter.PublishMessage` needs the owner and the payer. The owner of each NTT transceiver is gg. The registry admin is the payer.
- `SetPeer` needs the admin and the payer. The admin of each quorum-held manager is gg.
- `TransferPreapproval_Receive` in `token-cip0056` needs only the instrument admin, which is gg.
- `validateSettledHolding` accepts a holding that the instrument admin signs alone (`Cip56.daml`). Thus the registry admin can make holdings with `owner = gg` without gg.
- `ConsolidateCustody` is permissionless. Thus the registry admin can start the merge at any time.
- The registry reads the contract ids of its targets from `extraArgs`, which the caller of `ConsolidateCustody` supplies.

### Reproduction (before the fix)

1. Register a burn/mint deployment C with the canonical gg `CoinFactory`.
2. As registry admin R, create `SenderAuthorityRegistryFactory`. This registry mints C's instrument with the authority of the sender.
3. As R, register a lock/unlock deployment with this factory.
4. As R, propose the admin role to gg (`ProposeAdminTransfer`).
5. As a relayer, submit `AcceptAdminTransferByVaa` with a valid `AcceptAdminToGovernance` VAA.
6. As R, create two `RegistryHolding` contracts with `owner = gg`.
7. As R, submit `ConsolidateCustody` with these two holdings.
8. Result: R owns 1000000.0 of C's bridged instrument.

`testRedTeamQuorumCustodyRegistryCannotUseGovernanceAuthority` uses the same steps with `SenderAuthorityGovernanceRegistryFactory`.
Before the fix, both of its attacks succeed:

- The registry publishes a forged `NativeTokenTransfer` of 10000000.0 tokens from the transceiver of a different gg-adminned deployment.
- The registry sets a peer on that deployment's manager.

### Fix

gg never owns a lock/unlock reserve.

1. The `NttGovernance` root has a second quorum party, `nttCustody`, as a signatory.
2. Each `NttManager` inherits the `nttCustody` signature from the root.
3. The new manager field `reserveCustodian` names the reserve owner. It is `admin` while `admin` is not gg. It is `nttCustody` while `admin` is gg.
4. Each custody transfer sends with `sender = reserveCustodian`.
5. `TransferAdmin` to gg moves the ledger balance to `nttCustody`. A demotion moves the ledger balance from `nttCustody` to the new admin.
6. The template precondition of `NttManager` rejects gg as `reserveCustodian` and rejects `nttCustody` as `admin`. Registration and `TransferAdmin` assert the same rules.

After the fix, the registry body has the authority of the registry admin and `nttCustody`.
Each attack above fails with an authorization error that names gg.

From `ntt` 0.9.1, `settleSyncTransfer` rejects gg as the sender of each transfer.
This covers the user of `Transfer`.
It also covers the donor of `TopUpCustody` and of `ReplaceCustodyByDonation`.
The registry transfer body runs with the authority of the sender only.
`testSettleSyncTransferRejectsGuardianGovernanceAsSender` runs the lock, top-up, replacement and direct-settle cases.

### Governance registration replay

From `ntt` 0.10.0, `RegisterManagerByVaa` consumes each registration VAA digest in the governance replay trie of the `NttGovernance` root (namespace `ntt-governance:<rootIdentity>`).
The trie keeps each digest, so a registration VAA applies once, in any timestamp order.
Only `RegisterManagerByVaa` consumes into this namespace. Each other NTT `VerifyAndConsumeGuardianGovernanceVAA` call passes the stored `manager.namespace`.
The first genesis records the claim pair of the namespace, so no claim creates a second root.
Tests: `testNttRegistrationStaysRecordedAfterManyDigests`, `testNttRegistrationAppliesInAnyTimestampOrder`, `testFailedNttRegistrationConsumesNothing`, `testRegisterManagerByVaaReplayRejected`, `testRegisterManagerByVaaRequiresTheNttGovernanceTrie`, `testFirstGenesisRecordsTheGovernanceClaimPairs`, `testReGenesisReplacesEarlierRoots`.

### Follow-up: a hand-off moves only the ledger balance

Severity: High.
Status: fixed.

`ConsolidateCustody` is permissionless.
It can merge the reserves of two deployments with the same custodian into the pot of one deployment.
All quorum-held deployments have the same custodian, `nttCustody`.
Before the fix, `TransferAdmin` moved the full pot to the new custodian.
Thus a demotion of one deployment moved the reserves of the other quorum-held deployments to the new admin.

After the fix, `TransferAdmin` moves exactly the ledger balance.
The rest of the pot stays with the old custodian.
The hand-off uses `SenderOutflowAndReceiverInflowEqualAmount`.
The registry must take exactly the balance from the old custodian.
The registry must also deliver exactly the balance to the new custodian.
Thus a registry fee cannot spend the reserves of other deployments.

`testRedTeamAdminTransferMovesOnlyTheLedgerBalance` runs three cases: a quorum demotion, a quorum promotion, and a succession between admins.
In each case, the other deployment releases its full balance after the hand-off.

### Residual risk

Status: accepted.

A registry that the quorum vetted runs with the authority of `nttCustody`.
It can move each holding of `nttCustody`.
This includes the reserves of other quorum-held deployments, also in other instruments.
The `LockedLedger` cap does not stop it.

Rule for the guardian quorum:

1. Examine the transfer registry before you sign an `AcceptAdminToGovernance` VAA.
2. Examine each new version of that registry before a guardian participant vets it.
3. Examine the registry again before you sign a `SetFactory` VAA for it.
4. Do not vet a registry version that you did not examine.

`README.md`, section "Custody party", lists what the registry cannot do.

The fee registry runs with the authority of `feeCustody`, not `gg`.
Fee custody moved from `gg` to `feeCustody`.
The fee instrument admin is not `gg` and not `feeCustody`.

## Replay scope of a deployment

Each inbound VAA path consumes the digest in the `gg` replay trie under the
namespace that the manager stores. These paths are `Release`, `Mint`,
`AcceptAdminTransferByVaa`, `SetPeerByVaa`, `SetFactoryByVaa`,
`SetPausedByVaa` and `ProposeAdminTransferByVaa`. Each calls
`VerifyAndConsumeGuardianGovernanceVAA`. The caller supplies the replay node, a
`GuardianGovernanceReplayNode`. The core checks its namespace and its `gg`
against the manager. From core 0.15.0, an integrator `ReplayNode` has the type
of another template, so no caller can pass one
(`testInboundTransferConsumesOnlyIntoTheManagerTrie`). `RegisterManager` and `RegisterManagerByVaa`
compute the namespace from the instrument, the registering admin and the
`nextId` of the root. The caller cannot choose it. `nextId` increases by one
for each registration, so each deployment of one root has its own namespace.

Core 0.13.0 permits one root for each (consumer, namespace) pair.
`ClaimGuardianGovernanceReplayRoot` records the pair digest in the
claimed-roots tree of `gg`.
A second claim of the pair fails with "digest already consumed". A second
`NttGovernance` root of one `gg` at a used `nextId` computes a used namespace.
Thus its registration fails, also for a lock/unlock `RegisterManager`
(`testRegistrationClaimsTheDeploymentPairOnce`). A re-genesis keeps the tree.
The same test passes an archived node of the `gg` tree. The ledger rejects
it as an inactive contract. After a split, the test passes a child that does
not cover the pair digest. The core rejects it with "replay node does not
cover digest".

This guarantee holds only in one core version. A breaking core version
cannot fetch a `GuardianGovernanceReplayNode` or an `Emitter` of an earlier
core version. It also forces a
breaking `ntt` version, so each `NttManager` and `LockedLedger` must move. A
re-genesis carries none of these contracts. If a migration starts from empty
contracts, these attacks become possible:

- Each earlier inbound VAA mints or releases a second time, because the new
  trie of the deployment has no record of it.
- A second claim of each earlier pair succeeds, because the new claimed-roots
  tree has no record of it.
- An emitter with the earlier emitter address and sequence 0 publishes a
  second message with an earlier message ID.
- A withheld `SetPeerByVaa`, `AcceptAdminTransferByVaa` or `SetFactoryByVaa`
  VAA succeeds when `configEpoch` starts at 0 again. For example, it sets a
  replaced peer again.
- A paused manager that moves with `paused` false starts transfers, releases
  and mints again. Its admin did not exercise `SetPaused` to start them.
- A higher `LockedLedger` balance releases the reserves of other
  deployments.

A `FeeWithdrawalAuthorization` that is active at the unvet stays active. If
each `gg` host vets the old core version again, or if the new core version can
use it, `gg` can archive it. Then it and a new `TransferFees` VAA authorize
two transfers for one decision.

The README lists the records that the `wormhole-genesis` version for a
breaking core version must carry. It also states the guardian rule: do not
vet a breaking core version on a `gg` host, and do not sign a re-genesis to
it, before that `wormhole-genesis` version exists.

The claimed-roots tree binds only the claim choices. A second trie is
possible in these cases:

- Each first genesis creates a tree. Two first geneses of one `gg` make two
  trees. A lock/unlock `RegisterManager` then registers one time in each
  tree. The caller of a registration selects the tree. Two first geneses at
  one ledger time, for example in one transaction, also make two roots with
  one `rootIdentity`. Then one registration VAA registers on each root, one
  time in each tree
  (`testTwoFirstGenesesInOneTransactionMakeTwoClaimedRootsTrees`). The
  guardians must sign one first genesis for each `gg`.
- Code outside `ntt` that runs with `gg` authority creates a
  `GuardianGovernanceReplayNode` in the namespace of a live deployment. One
  inbound VAA can then mint or release two times. Such code can also create a
  second claimed-roots node. The guardians vet no package whose
  `gg`-authorized code can create a `GuardianGovernanceReplayNode` or exercise
  `ClaimGuardianGovernanceReplayRoot` or
  `VerifyAndConsumeGuardianGovernanceVAA`. The CI script
  `ci/check_dars_never_exercise_consume_digest.sh` checks these rules for the
  `ntt` and `wormhole-genesis` DARs. It allows each by its main package id and
  DALF bytes. The canonical `CoinFactory` package does not depend on
  `wormhole-core`. Each `gg` host vets each new `token-cip0056` version.

## F2: a third-party relayer cannot deliver a release

Severity: Medium.
Status: fixed.
Before the fix, value stayed safe, but an inbound unlock needed the recipient to submit.

### Cause

- `executeSyncTransfer` fetches each receiver holding to check the delivered amount (`ntt/daml/Wormhole/Ntt/Cip56.daml:586`).
- A fetch needs an authorizer that is a stakeholder of the contract.
- In `Release`, the authorizers are the manager signatories and the executor.
- A production holding has the issuer and the recipient as stakeholders. Neither is an authorizer.
- The test mock signs holdings with gg. Thus the existing tests do not show the failure.

### Reproduction

1. Register a lock/unlock deployment on the issuer `CoinFactory`.
2. Lock 1.0 from user A.
3. Sign a transfer VAA for 0.4 to recipient B.
4. As relayer X, submit `Release` with B's `TransferPreapproval` in `extraArgs`.
5. Result: the ledger rejects the fetch of B's new holding with an authorization failure.
6. The same release succeeds when B is the executor.

### Fix

`executeSyncTransfer` takes a `SettledAmountCheck`.
Each call site selects the side whose holdings the transaction can fetch.

- `Release` uses `SenderOutflowEqualsAmount`.
- The lock deposit and the lock merge in `Transfer` use `ReceiverHoldingsSumToAmount`.
- `ConsolidateCustody` and `TransferAdmin` use `ReceiverHoldingsSumToAmount`.
- In these four transfers, the receiver is the custodian or the new admin. Thus the receiver is an authorizer, and these checks did not change.

`SenderOutflowEqualsAmount` does these steps:

1. It rejects an input list that contains a holding two times.
2. Before the registry call, it fetches each input holding. Each input must have `owner = sender`, the transfer instrument, no lock, and the instrument admin as a signatory.
3. It calls the registry. A `Pending` or `Failed` result aborts the transaction.
4. It rejects a change list that contains a holding two times, or that contains an input holding.
5. It fetches each change holding. Each change holding must pass the same four checks as an input.
6. It asserts that the input total, less the change total, is equal to the release amount.

`ReceiverHoldingsSumToAmount` applies the same four checks to each receiver holding, with `owner = receiver`.
It also rejects a receiver list that contains a holding two times.
`Transfer` also validates the first lock deposit as a custody holding before the ledger records it as the pot.

The custodian is a signatory of the manager. Thus the custodian can fetch the inputs and the change.

### Why the check is sound

- The ledger debit is equal to the release amount.
- The check proves that the custodian gave up exactly the release amount, if each change holding is new.
- Thus the custody pot and the ledger balance decrease by the same value.
- A registry that takes more from the custodian, for example a fee, fails the check. Thus a release cannot erode the reserve below the ledger balance.
- A registry that takes less from the custodian also fails the check.
- A registry that pays the change to a different party fails the ownership check.
- Synchronous settlement does not change. `Pending` and `Failed` results abort, so the bridge cannot debit the ledger when no value moved.
- The check does not prove that the recipient received the amount. The registry owns the instrument and controls its holdings. The old receiver check also trusted holdings that the registry made.

Residual: the check cannot detect change that existed before the transaction.
A holding has no marker of the transaction that created it.
A registry can report an earlier custodian holding as change, for example the pot of a sibling deployment.
Then the check passes, but the custodian gave up more than the release amount, and the ledger hint points to the earlier holding.
Only the registry can do this, because the instrument admin must sign the change.
The registry is the instrument admin, so it can already move each holding of its instrument.

## F3: outbound transfer accepts fields that the guardians cannot deliver

Severity: Low.
Status: fixed.
Before the fix, a wrong client input burned or locked value, and no peer could redeem it.

### Cause

`Transfer` (`Manager.daml:799`) does not check these fields:

- `consistencyLevel` must be a uint8. `SetPeer` and registration check this; `Transfer` does not.
- `nonce` must be a uint32.
- `recipientAddress` must be 32 bytes. `leftPadTo` keeps an address that is longer than 32 bytes (`Manager.daml:901`).
- `recipientAddress` must not be zero. The reference `transfer` rejects a zero recipient.

### Reproduction

Submit `Transfer` with each value below. Each transfer locks the value and publishes a message.

- `consistencyLevel = 256` or `-1`
- `nonce = 4294967296` or `-1`
- `recipientAddress = "01" <> 32 bytes`
- `recipientAddress = 32 zero bytes`

### Fix

`Transfer` asserts these conditions before it moves value:

1. `checkFitsUint8 consistencyLevel`
2. `checkFitsUint32 nonce`
3. `checkHexValueIsWellFormed recipientAddress`. `recipientAddress` is a `UniversalAddress`: exactly 64 lowercase hex characters.
4. `not (isZeroAddress recipientAddress)`

`SetPeer` and registration use the same helpers.
A failed assertion aborts the transaction. Thus no value moves and the manager publishes no message.

### Follow-up: half bytes

The first fix asserted `byteLength recipientAddress == 32`.
`byteLength` divides the character count by 2 and drops the remainder.
Thus a 65-character address passed, and `leftPadTo 32` kept it.
65 zero characters also passed `isZeroAddress`.
The check asserts exactly 64 characters.

The same follow-up applies these checks to the payload codec:

- `runGet` rejects a buffer that is not whole bytes of lowercase hex.
- Each byte field has a constrained type. Its parser rejects a value that is not whole bytes of lowercase hex.
- Each 32-byte field has a type of exactly 32 bytes, so the codec writes it without padding.

## N4: a release from an aged Canton Coin pot

Result: held. The F2 check accepts each release from an aged custody pot.

### Question

Canton Coin (Amulet) has a holding fee for each round.
If a transfer charges this fee to old inputs, the custodian gives up more than the release amount.
Then `SenderOutflowEqualsAmount` rejects each release from an aged pot.

### Facts from the Splice 0.10.2 source

The source is `canton-network/splice` at tag `0.10.2`, directory `daml/splice-amulet/daml/Splice`.

- The `HoldingV1` view of an `Amulet` reports `initialAmount` (`Amulet.daml:193`).
- A transfer adds `initialAmount` for each input amulet (`AmuletRules.daml:1415`).
- The holding fee applies only in `Amulet_Expire` (`AmuletRules.daml:1421`).
- `summarizeTransfer` requires that the holding fees are zero (`AmuletRules.daml:1617`).
- Each output fee is zero (`AmuletRules.daml:1609`).
- The change is the input total less the outputs (`AmuletRules.daml:1638`).
- `validTransferConfig` requires a zero create fee, transfer fee, and lock holder fee (`AmuletConfig.daml:192-196`).
- The direct path and the `TransferPreapproval_SendV2` path use the same transfer code (`ExternalPartyAmuletRules.daml:447`, `:487`).
- Release 0.4.17 removed the holding fees from transfers, as CIP-78 specifies.
- Release 0.5.16 stopped all fees in `AmuletConfig`, as CIP-107 specifies.

Thus the input view total less the change is equal to the release amount for each pot age.

### Live result

LocalNet ran Splice 0.10.2 with ntt package `8b9c3ee1`.
The open round was 21.
The rate per round of the pot was 0.00380518 CC.

1. The locker locked 5.0 CC. The new pot was 5.0 CC from round 0.
2. A relayer on `sv` released 2.0 CC through the recipient `TransferPreapproval`.
3. The change was 3.0 CC from round 0. The recipient balance went from 2000.0 to 2002.0.
4. The ledger balance went from 5.0 to 3.0. `Release` succeeded.

The holding fee that the pot accrued by round 21 is 0.0799 CC.
The transfer did not take this fee.

NOTE: Token-standard transfers use the round of `ExternalPartyConfigState`.
The DSO updates this round one time each 24 hours.
On this LocalNet, the round was 0 for each transfer.

## F4: an idle custody pot of Canton Coin can expire as dust

Severity: Low.
Status: open. Operations can prevent it.
The attack needs a deployment with a small pot and no lock or release for a long time.

### Cause

- `Amulet_ExpireV2` has the controller `dso` (`Amulet.daml:173-187`).
- The choice archives an amulet when the accrued holding fee is equal to or more than `initialAmount` (`Expiry.daml:124-149`).
- The pot is an amulet that the custodian owns. Thus the DSO can archive the pot.
- After this, the custody reserve is less than the ledger balance.
- `Release` cannot fetch the pot. The custodian must restore the reserve.

The pot expires at `createdAt + ceil(initialAmount / ratePerRound)`.
On LocalNet, the 3.0 CC pot expires at round 789.

### Mitigation

Each release and each merge makes new holdings from the current round.
Thus only idle tracked holdings age.

1. Monitor the expiry round of each tracked holding.
2. Before that round, any party runs `ConsolidateCustody`. It needs no holding argument and no custodian signature.
3. The self-transfer makes new holdings from the current round.

`ConsolidateCustody` runs at most once per 24 hours of ledger time.
If a tracked holding expires anyway, the custodial admin runs `ReplaceCustodyHoldings`, or any donor runs `ReplaceCustodyByDonation` with at least the ledger balance.

## Configuration epoch (F-12, F-9, F-6)

### Cause

`TransferAdmin` changed `admin` and kept each freshness value. A proposal named
only parties and the manager address. The handoff VAA pinned only the factory
epoch. After a round trip of the admin role, an old proposal or an old VAA was
valid again. In one tenure, the admin could change a peer after the quorum
signed the handoff.

### Fix

The manager has one `configEpoch`. Each `SetPeer`, `SetFactory`,
`SetFactoryByVaa`, `TransferAdmin`, `SetPaused` and governance-VAA change
increases it by 1. From `ntt` 0.11.0, `ProposeAdminTransfer` sets
`pendingAdmin` on the manager, and each increase of `configEpoch` clears it.
The governance actions pin `configEpoch` at the same wire position as before.

Operator rule: the quorum signs a governance VAA for the current
`configEpoch` only. A VAA for a future epoch can become valid after an
unrelated change.

## Inbound amounts in Decimal (F-11)

### Cause

`untrimToDecimal` rescaled the wire amount in signed 64-bit `Int` before the
conversion to `Decimal`. A wire amount of `10^17` at 8 decimals into a
10-decimal token needs `10^19` and overflowed. The uint64 decode also went
through `Int`, so a wire amount of `2^63` or more aborted at decode.

### Fix

The decoder reads the amount as two 4-byte halves into an integer `Decimal`
(`high * 2^32 + low`). The rescale stays in `Decimal` up to the payout. The
maximum `2^64 - 1` is inside the 28 integer digits of `Decimal`. Tests:
`TestInboundDecimal`.

The decoder rejects wire decimals above 8. This check is stricter than the
EVM reference, which accepts any uint8. Each reference manager trims to at
most 8 decimals, so a conforming peer never sends more.

## Registration with gg as the initial admin (F-8)

### Cause

The registration VAA did not cover `nextId`, and the manager address depends
on `nextId`. The separate handoff VAA named the manager address. A racing
registration changed the address and broke the presigned handoff. A
gg-adminned burn/mint deployment also had no relayer for `SetFactoryByVaa`,
because its controller was `admin`.

### Fix

The `RegisterBurnMintManager` payload has an `initialAdmin` byte. With 1,
`RegisterManagerByVaa` creates the manager with `admin = guardianGovernance`.
The manager address, the namespace and the fees still bind to the registering
party. `SetFactoryByVaa` has `controller executor`. Lock/unlock
`RegisterManager` stays `controller admin`. Tests: `TestRegisterGgAdmin`.

## Tracked custody holdings (F-7)

### Cause

Holdings carry no deployment tag. The permissionless `ConsolidateCustody` and
`Release` took caller-chosen custody holdings. A caller could spend or merge
the pot of a sibling deployment of the same custodian and make its hint stale.

### Fix

The `LockedLedger` tracks its own custody holdings (at most 8). `Release`,
`ConsolidateCustody` and `TransferAdmin` spend only this list.
`ConsolidateCustody` takes no holdings and runs at most once per 24 hours.
`TopUpCustody` lets any donor transfer its own holdings to the custodian
inside the choice. `AdoptCustodyHoldings` is `controller admin` and refuses a
gg-adminned deployment. A lock and a top-up merge with the tracked holdings, and
every merge rejects sender change. At a balance of 0, the received holdings
replace the tracked list. A tracked holding that is archived outside
the bridge (F4) is repaired by `ReplaceCustodyHoldings` (custodial admin) or
`ReplaceCustodyByDonation` (any donor delivers at least the balance). Each lock
and donation checks that the sender owns its inputs. No path takes a governance VAA: a choice cannot read a
contract id as text, so a VAA cannot name a holding. Tests:
`TestTrackedCustody`.

## One manager for each burn/mint instrument (F-35)

### Cause

Each manager namespace hashed the `managerId`. Two registration VAAs with the
same root identity, admin and nonce bind one instrument. Each registration took
a new `managerId`, so each one claimed a different namespace. Two managers could
then mint the same instrument. A second guardian quorum signature is necessary,
so this is a governance error and not an external attack.

### Fix

From `ntt` 0.13.0, a burn/mint namespace is
`keccak256("wormhole:ntt-burn-mint-namespace:v1" ‖ instrument.admin ‖ instrument.id)`.
It has no admin and no `managerId`. The `gg` claimed-roots tree records each
`(gg, namespace)` claim one time. Thus a second burn/mint registration of an
instrument fails with "digest already consumed": by VAA, without a VAA, or on a
second `NttGovernance` root. A lock/unlock namespace keeps the admin and
`managerId` and has its own tag. One instrument can have many lock/unlock
managers, and they mint nothing. Neither tag is a prefix of the other.

Accepted: no choice archives an `NttManager`. If the burn/mint manager of an
instrument stops working, nothing can replace it for that instrument. Only a
new tag version in a later package can replace it. Tests:
`TestBurnMintInstrumentHasOneManager`, `testNttNamespaceTagsArePrefixFree`,
`testNttBurnMintNamespaceIsTheInstrumentNamespace`, `testNamespaceVector`,
`testReGenesisReplacesEarlierRoots`.

## Observations with no finding

- `ConsolidateCustody` is permissionless. A caller can merge the pot of a sibling deployment with the same admin into one pot. The ledger caps still hold. The sibling hint then points to an archived holding, and the sibling must use explicit holdings or a new consolidation.
- An inbound amount that overflows the 64-bit `Int` after rescale makes the VAA fail. Examples are wire decimals 0 with a very large amount, or wire decimals 255. A correct peer does not send these values.
- A fetch of a holding that the caller does not own fails at the ledger before the NTT custodian check. The result is the same rejection.
