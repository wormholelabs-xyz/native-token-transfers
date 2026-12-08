# `ntt private` commands

The `ntt private` commands move NTT transfers between Canton, Ethereum, and Solana.

- `ntt private list` shows the deployments in the registry.
- `ntt private send <amount> --deployment <name> --from <chain> --to <chain>` sends a transfer.
- `ntt private redeem --deployment <name> --vaa <hex>` redeems a guardian-signed VAA.
- `ntt private release --deployment <name> --vaa <hex>` releases a transfer that the inbound rate limit queued.

## Registry

The registry is a JSON file with `schemaVersion` 2. The CLI reads the first registry in this list:

1. The `--deployments` path.
2. The `NTT_PRIVATE_DEPLOYMENTS` path.
3. `private-deployments.json` at the repository root.

The CLI does not read a registry from the working directory.
Each run prints the registry path and the first 16 characters of its SHA-256.
A registry that is not the repository file gives a red warning.

The repository file holds the network, the chain ids and the public disclosure service URL.
It has no deployments. Put the deployments and the participant settings in a local file.

| Field                              | Rule                                                                  |
| ---------------------------------- | --------------------------------------------------------------------- |
| `canton.disclosureServiceUrl`      | `https:` URL. Use `http:` for `localhost` only.                       |
| `canton.participant.jsonApiUrl`    | `https:` URL of your own participant JSON Ledger API.                 |
| `canton.participant.oauthTokenUrl` | Full `https:` token URL of the identity provider.                     |
| `canton.participant.oauthClientId` | The OAuth client id. The secret is `CANTON_OAUTH_CLIENT_SECRET`.      |
| `canton.participant.userPartyId`   | Complete party id `<hint>::1220<64 hex>`. The CLI acts as this party. |
| `chains.Canton.instrument`         | `{ admin, id }` of the token instrument.                              |
| `chains.Canton.reserveCustodian`   | Complete party id of the reserve custodian.                           |
| `chains.Canton.guardianGovernance` | Complete party id of the core's `guardianGovernance` party.           |
| `chains.Canton.vettedPackageIds`   | `ntt` and `core` package ids that you vetted.                         |
| `chains.Ethereum` addresses        | EIP-55 checksummed.                                                   |
| `chains.Solana` addresses          | Base58 values that decode to exactly 32 bytes.                        |
| `decimals`                         | Integer from 0 to 18; at most 10 for Canton (a Daml `Decimal`).       |
| `chainIds`                         | Integers from 1 to 65535, all different.                              |

The loader rejects an unknown field.
A Canton leg without `guardianGovernance` also fails: the SDK checks that this party signed the
`NttManager`.

A local registry with one Canton and Ethereum deployment:

```json
{
  "schemaVersion": 2,
  "network": "Mainnet",
  "chainIds": { "Canton": 75, "Ethereum": 2, "Solana": 1 },
  "canton": {
    "disclosureServiceUrl": "https://canton-disclosure.labsapis.com",
    "participant": {
      "jsonApiUrl": "https://participant.example.com",
      "oauthTokenUrl": "https://idp.example.com/realms/canton/protocol/openid-connect/token",
      "oauthClientId": "ntt-cli",
      "userPartyId": "alice::1220<64 hex>"
    }
  },
  "deployments": {
    "mytoken": {
      "chains": {
        "Canton": {
          "mode": "burning",
          "decimals": 8,
          "manager": "<64 hex>",
          "emitter": "<64 hex>",
          "instrument": {
            "admin": "guardianGovernance::1220<64 hex>",
            "id": "wormhole-ntt:<64 hex>"
          },
          "reserveCustodian": "admin::1220<64 hex>",
          "guardianGovernance": "guardianGovernance::1220<64 hex>",
          "vettedPackageIds": { "ntt": "<64 hex>", "core": "<64 hex>" }
        },
        "Ethereum": {
          "mode": "locking",
          "decimals": 18,
          "token": "0x<EIP-55 address>",
          "manager": "0x<EIP-55 address>",
          "transceiver": "0x<EIP-55 address>",
          "emitter": "000000000000000000000000<transceiver, 40 hex>"
        }
      }
    }
  }
}
```

## Canton through the SDK

The Canton leg runs on the Canton NTT SDK (`@wormhole-foundation/sdk-canton-ntt`, in `canton/ts`).
The CLI maps the registry leg to the SDK config:

| Registry                      | SDK                                                    |
| ----------------------------- | ------------------------------------------------------ |
| `manager`                     | `contracts.ntt.manager`                                |
| `emitter`                     | `contracts.ntt.transceiver.wormhole`                   |
| `instrument`                  | `contracts.ntt.token`, as `"<admin>/<id>"`             |
| `decimals`                    | `contracts.ntt.tokenDecimals`                          |
| `guardianGovernance`          | `contracts.coreBridge`                                 |
| `reserveCustodian`, `mode`    | `contracts.ntt.canton`                                 |
| `vettedPackageIds`            | `contracts.ntt.canton.nttPackageIds`, `corePackageIds` |
| `canton.disclosureServiceUrl` | `contracts.ntt.canton.flowServiceUrl`                  |

The JSON Ledger API client of the SDK gets an OAuth client-credentials token provider. The SDK
builds the one `Transfer`, `Release` or `Mint` command, and its local-party signer submits it.

## Checks before a submit

- The CLI shows the network, the route, the amount and the recipient.
- You type the network name. Then you type the recipient:
  - For a Canton recipient, type the complete party id.
  - For other recipients, type the last 8 hex characters of the recipient bytes32.
- `--yes` skips the typed confirmation. Without `--yes`, a submit from a non-terminal input stops.
- For a Canton recipient, `--yes` also needs `--yes-recipient` with the same complete party id.
- `--recipient-raw` needs `--i-accept-raw-recipient`.
- An Ethereum send checks the RPC chain id, the manager token, the token decimals and the destination peer.
- A Solana send checks the manager mint, the mint decimals and the destination peer.
- A send to Solana checks that the recipient is a wallet. The destination pays the associated
  token account of the recipient.
  - The CLI refuses the deployment mint, the manager program and the token programs.
  - The CLI reads the recipient account. It refuses a token account, a mint and a program.
  - It refuses an account of a loader (program data or a buffer) and a sysvar.
  - It refuses an address off the ed25519 curve that has no account or a system-owned account.
  - It accepts an on-curve system-owned account, an on-curve address with no account and a token multisig.
  - For an account of a different program, the CLI shows a notice.
  - If the account read fails, the send stops.
  - `--recipient-raw` with `--i-accept-raw-recipient` skips this check.
- The registry chain ids must equal the SDK chain ids. On Testnet, `chainIds.Ethereum` is 10002 (Sepolia).
- `SOLANA_PAYER_PATH` must have mode 600 or 400.
- A Canton operation gets its contracts from the disclosure service flow routes.
- A Canton command acts as the user party only. It uses no `readAs` party. A Canton redeem acts as
  the recipient party.
- A Canton send refuses, before anything is built: a paused manager, a core message fee above zero,
  a destination chain that is not a peer of the manager, an amount with dust that the peer cannot
  represent, and registry decimals that differ from the manager's `tokenDecimals`.

## Inbound transfer state

On Ethereum and on Solana, a confirmed redeem transaction does not always pay the recipient.
The inbound rate limit can queue the transfer. Thus the CLI reads the transfer state before it submits and after each outcome.

| State            | Solana inbox item                | Ethereum manager views                                                    |
| ---------------- | -------------------------------- | ------------------------------------------------------------------------- |
| not received     | No account                       | `messageAttestations` is 0                                                |
| not approved     | `NotApproved`                    | 1 or more attestations, below the threshold                               |
| queued until `t` | `ReleaseAfter(t)`, `t` later     | Executed, queue `txTimestamp` is not 0                                    |
| releasable now   | `ReleaseAfter(t)`, `t` not later | Executed, queued, block time at or past `t`; or approved and not executed |
| released         | `Released`                       | Executed, empty queue                                                     |

- On Ethereum, `t` is `txTimestamp + rateLimitDuration()`. A manager without rate limits reverts with `NotImplemented` on the queue view. The CLI reads this revert as an empty queue.
- On Ethereum, an approved message that is not executed occurs after the threshold decreases. `release` then calls `executeMsg`.
- Before `executeMsg`, the CLI reads `isMessageExecuted` again. When another caller executed the message first, the CLI submits nothing and shows the state.
- When another caller wins the race after the send, `executeMsg` emits `MessageAlreadyExecuted` and does not revert. The CLI then shows the state from the views.
- The inbound rate limit can queue a transfer that `executeMsg` executes. The CLI then shows the queued state and the next `release` command.
- On Ethereum, after a reverted or unconfirmed transaction, the CLI reads the state at a block at or after the revert block. When it has no revert block, it uses the block that it read before the submit.
- On Ethereum, the CLI also checks the receipt logs of the manager against the views. The digest of each log must equal the digest of the VAA message. A difference stops the command.
- A redeem submits nothing when the state shows a queued, releasable or released transfer.
- On Solana, the state read after a transaction waits for the slot of that transaction.
- When a redeem transaction fails, and the state shows the transfer as executed, the CLI shows the state. Another relayer possibly redeemed it first.
- A queued state shows the `release` command. Run it after the release time.
- `release` submits only for a releasable transfer on a manager that is not paused. On Solana, the release instruction reverts before the release time.
- After the release, the state must show a released transfer. On Ethereum, the receipt must also hold the `TransferRedeemed` log. Otherwise the command stops with an error.
- Canton has no inbound queue. The Canton redeem pays the recipient. Thus `release` refuses a Canton transfer.

## Trust in the disclosure service

The user's participant cannot read the `NttManager`. Only its stakeholders can read it. Thus the
disclosure service names it, and the SDK checks each flow before a submit (the anchor checks of
`canton/ts/src/anchor.ts`):

- Each disclosed `templateId` has the vetted `ntt` or `core` package id of the registry.
- The SDK decodes the `NttManager` blob. Its signatories must be its admin, `guardianGovernance` and
  `nttCustody`, and include the registry `guardianGovernance` and `reserveCustodian`. Its address,
  mode, instrument and `reserveCustodian` must equal the registry values.
- The `/v1/managers` entry of the registry manager address must name the same contract, mode,
  instrument and `reserveCustodian`.
- The other disclosed contracts must be signed by `guardianGovernance` (the core contracts, the
  `LockedLedger`), by the recipient or the reserve custodian (a `DepositPreapproval`, a
  `TransferPreapproval`, the custody pot), or be the factory that the `NttManager` commits.

Anyone can register a lock/unlock deployment, and `guardianGovernance` signs every one. The pinned
`reserveCustodian` must also sign the manager, thus the tokens of a send can only go into custody of
that party. A send also passes the registry manager address as the `Transfer` argument
`expectedManagerAddress`. The ledger rejects the send when the named
`NttManager` has another manager address. The send also passes the registry manager of the
destination leg as `expectedRecipientManagerAddress`. The SDK and the ledger
reject the send when the Canton peer for the destination chain has another manager address. A redeem has no such argument. `Release` and `Mint` pay only
the recipient that the VAA names, and a different manager rejects the VAA.

A lock or release through the token-cip0056 `CoinFactory` settles only with the receiver's
`TransferPreapproval`. The SDK puts it in the choice's `extraArgs` context: the custodian's for a
send, the recipient's for a release.

A stranger can create many preapprovals at no cost. Then the flow service cannot read the
preapproval list and answers `over_capacity`. To skip that list read, name the contract:

- `send --custodian-preapproval <contract id>` (from Canton, lock/unlock): the `TransferPreapproval`
  of the reserve custodian. The deployment publishes this contract ID. The SDK setting is
  `contracts.ntt.canton.custodianPreapprovalContractId`.
- `redeem --recipient-preapproval <contract id>` (to Canton): the `DepositPreapproval` (burn/mint)
  or the `TransferPreapproval` (lock/unlock) of the recipient. The recipient's wallet knows it.

The CLI refuses each flag on a leg that is not Canton. The SDK checks that the flow serves the named
contract.

Limits:

- The CLI does not check that a Canton recipient party exists. The flow routes need a VAA digest, thus
  no recipient check exists before a send. The typed party id is the control.
- `feeAllocation` is always empty. The SDK refuses a send when the core message fee is above zero.

## Retries

- The CLI signs an Ethereum transaction first. It prints the hash, then it broadcasts.
  After the signature, each error gives the hash and "do not re-run; check the hash".
- The CLI signs a Solana transaction first. It prints the signature, then it sends.
  After the signature, a send error gives "result unknown; do not re-run; check the signature".
  A read error during the wait continues the bounded poll. A poll that ends without an answer gives the same message.
  A failed status is final only at `finalized`. A failed status at `processed` or `confirmed` continues the poll.
  At the cap, the "result unknown" message gives the last status and the command `solana confirm -v <signature>`.
  The CLI reports "expired, safe to retry" only after the finalized block height passes the limit and two polls in a row find no transaction.
  A present status or a read error starts the count again. A node behind the finalized slot does not count.
  The CLI never reports "expired" for a signature that it saw in a status read.
  If the sequence read fails after the confirmation, the CLI shows the signature without a sequence.
- A Canton send prints its transfer nonce. To retry the same transfer, use `--transfer-nonce` with that value.
  The command id is then the same. The participant rejects a duplicate command id only during its
  deduplication period. Thus a retry does not rely on deduplication. It uses the send journal.
- Before a Canton submit, the CLI writes a journal entry to
  `~/.ntt-cli/canton-send-journal/<command id>.json`. The entry holds the command id, the nonce, the
  Ledger API user id, the party, the participant URL, the input holdings, the ledger end and the
  outcome. The CLI shows the entry path and the ledger end.
- Until the journal directory holds the file `.parent-directories-synced`, each send syncs the
  parent of each directory that the user owns and could create, then writes that file. The send
  journal needs a POSIX system.
- The outcome is `pending`, `committed` with the update id, or `rejected` with the ledger error code.
  `rejected` applies only when the ledger refused the only submission of the entry.
- A retry with `--transfer-nonce` reads the journal entry. The user id, the party and the participant
  must be the same as in the entry. The retry reads the completions of the command after the ledger end
  of the entry. It reads at most 50 pages of 100 completions. A successful completion stops the retry.
- The completions must reach the ledger end of the participant. An empty page before the ledger end
  stops the retry, because the participant can still read forward. A pruned start offset or too many
  pages also stops the retry.
- Before its submit, the retry sets the entry to `pending` under the entry lock. If another send
  replaced the entry after the retry read it, the retry stops. Only the outcome can change.
- The retry then spends the input holdings of the entry. When the first command committed, it archived
  these holdings. Thus the retry fails, also after the deduplication period.
- On a burning manager, the factory of `guardianGovernance` archives the input holdings. On a locking
  manager, the CIP-0056 registry of the instrument archives them in `TransferFactory_Transfer`. The
  NTT package checks the amounts and the change holdings, but not the archive of the inputs. Thus the
  retry gate of a locking manager relies on the registry.
- A `--transfer-nonce` without a journal entry stops. Examine the first submission on the ledger.
  Then use `--force-unjournaled-retry` to send with new input holdings.
- A dry run with `--transfer-nonce` reads the journal entry and the completions. It writes nothing.
- Do not share `~/.ntt-cli/canton-send-journal` across process-id namespaces, for example with a
  devcontainer that mounts `~/.ntt-cli`. A running writer in the other namespace looks like an exited
  writer. A journal shared between machines is not supported either.
- A lock holds a namespace marker. On Linux, the marker is the pid namespace and the boot id. On
  macOS, the marker is the boot session id from `sysctl -n kern.bootsessionuuid`. The marker has no
  host name, because the host name can change with the network.
- The CLI never removes a lock of another marker. Thus a shared journal fails closed: a lock of the
  other machine or namespace stays until you remove it.
- When the CLI cannot read a part of the marker, the marker is unique to the process. No other
  process removes its locks. After a crash of that process, remove its lock file by hand when no
  `ntt` send runs.
- The CLI can remove a temporary file of another namespace. Then the send of that namespace stops
  before its submit.
- The journal keeps at most 1024 files, temporary files included. When it is full, the CLI removes
  the oldest committed and rejected entries. When only pending entries remain, the send stops.
  Remove a pending entry only after the ledger shows a completion of its command id.
- A Canton submit waits up to 120 s. A timeout or a lost connection gives "result unknown" with the
  command id and the `--transfer-nonce` value. A rejection by the ledger gives "was rejected" with the
  same values. Only a known refusal code gives "was rejected", for example `DAML_FAILURE`. Other
  codes give "result unknown", for example `SUBMISSION_ALREADY_IN_FLIGHT`.
- `DUPLICATE_COMMAND` with `accepted` for the same command id gives "was already accepted". The CLI
  shows the completion offset, the update id and the sequence when the ledger gives them.
  Do not send this transfer again.
- A Canton redeem uses a command id from the VAA digest.
- When the ledger reports that a disclosed contract is no longer active, the CLI waits 5.5 s (past the
  disclosure service cache), reads the flow again and resubmits under the same command id. It makes
  three attempts in all, for a send and for a redeem.
