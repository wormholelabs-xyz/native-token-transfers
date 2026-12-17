# Wormhole NTT on Canton: package installation guide for validator operators

## Scope

This guide is for the operator of a Splice validator node and its participant.
It tells you how to install and vet the Wormhole Daml packages.
After these steps, the parties on your participant can send and receive Wormhole NTT transfers.

This guide is not for these nodes:

- A Super Validator (SV) node. The Splice documentation tells SV operators not to upload third-party DARs.
- A participant that hosts a guardian party (`gg`, `feeCustody` or `nttCustody`). Guardian operators use the guardian runbook.

## Packages

A transaction runs only on packages that each involved participant vetted.
Your users are controllers, signatories or receivers in NTT transactions.
Thus your participant must vet these packages.

| Package         | Version | Main package id                                                    |
| --------------- | ------- | ------------------------------------------------------------------ |
| `wormhole-core` | 0.15.0  | `1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225` |
| `token-cip0056` | 0.3.0   | `10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c` |
| `ntt`           | 0.14.0  | `f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93` |

| DAR file                   | sha256                                                             |
| -------------------------- | ------------------------------------------------------------------ |
| `wormhole-core-0.15.0.dar` | `284d42c32c40a2d01d4d627fef7cefa1d40fbf4ff4314b1e3d8d742876b6067c` |
| `token-cip0056-0.3.0.dar`  | `45b2b9c0062af2ca9b7d6c4227726e7f2215ad34da71cd8a893f370674a1ada1` |
| `ntt-0.14.0.dar`           | Not reproducible: check the main package id (step 2).              |

Notes:

- `ntt` has a data dependency on `wormhole-core` and on `token-cip0056`.
  Thus the `ntt` DAR contains both packages.
  Canton does not vet a package when its dependencies are not vetted.
  Thus you must vet `token-cip0056` also when your users use lock/unlock tokens only.
- The DARs also contain the Splice token-standard V1 interface packages (`splice-api-token-*-v1` 1.0.0).
  The Splice Amulet packages on your validator already contain the holding, metadata, allocation, allocation-instruction and transfer-instruction interfaces.
  `splice-api-token-burn-mint-v1` is not part of Amulet.
  The `ntt` and `token-cip0056` DARs supply it.
- Do not install `wormhole-genesis`. Only the guardians use it.
- Your users also need the registry package of each token that they bridge.
  Get it from the token issuer. Apply the same checks to it.

### Interface packages in the DARs

| Package                                      | Main package id                                                    |
| -------------------------------------------- | ------------------------------------------------------------------ |
| `splice-api-token-holding-v1`                | `718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b` |
| `splice-api-token-metadata-v1`               | `4ded6b668cb3b64f7a88a30874cd41c75829f5e064b3fbbadf41ec7e8363354f` |
| `splice-api-token-allocation-v1`             | `93c942ae2b4c2ba674fb152fe38473c507bda4e82b4e4c5da55a552a9d8cce1d` |
| `splice-api-token-allocation-instruction-v1` | `275064aacfe99cea72ee0c80563936129563776f67415ef9f13e4297eecbc520` |
| `splice-api-token-transfer-instruction-v1`   | `55ba4deb0ad4662c4168b39859738a0e91388d252286480c7331b3f71a517281` |
| `splice-api-token-burn-mint-v1`              | `9cc2cbc838ef38dc2c7f34014c9c452bcf71b8e2a4f939235fc0b5d0924b185e` |

## Prerequisites

- A Splice validator on Splice 0.10.x with Canton 3.7.3, connected to the Global Synchronizer.
- Access to the JSON Ledger API of the participant, or to the Canton console.
- A Ledger API token with the rights `packages:write` and `vetting:write`. A participant admin user has these rights.
- The participant id of your node and the synchronizer id of the Global Synchronizer.
- The Daml package manager `dpm`, for the package id check. Install it from the Canton documentation.
- No earlier `ntt` package on the participant. Version 0.14.0 has no upgrade baseline. Canton rejects it when an earlier, incompatible `ntt` package is present.

## Procedure

### 1. Get the DAR files

1. Clone `wormholelabs-xyz/native-token-transfers`.
2. Check out the release branch that Wormhole Labs announces. At the time of writing, this branch is `canton/migrate-ntt-layer`.
3. Copy `canton/dars/wormhole-core-0.15.0.dar` to a new, empty directory.
4. Copy `canton/dars/token-cip0056-0.3.0.dar` to the same directory.
5. Build the `ntt` DAR from the same checkout. Run `dpm build --all` in the directory `canton`.
6. Copy `canton/ntt/.daml/dist/ntt-0.14.0.dar` to the same directory.

The file `canton/dars/README.md` in the same repository records the provenance of each vendored DAR.

### 2. Check the DAR files

Do these checks before each upload. Stop if one check fails.

1. Calculate the sha256 of each DAR:

   ```sh
   sha256sum wormhole-core-0.15.0.dar token-cip0056-0.3.0.dar ntt-0.14.0.dar
   ```

   On macOS, use `shasum -a 256` in place of `sha256sum`.

2. Compare each hash with the sha256 table in "Packages".
3. Read the main package id of each DAR:

   ```sh
   dpm damlc inspect-dar --json wormhole-core-0.15.0.dar | jq -r .main_package_id
   dpm damlc inspect-dar --json token-cip0056-0.3.0.dar | jq -r .main_package_id
   dpm damlc inspect-dar --json ntt-0.14.0.dar | jq -r .main_package_id
   ```

4. Compare each package id with the package id table in "Packages".
5. List all packages in the `ntt` DAR:

   ```sh
   dpm damlc inspect-dar ntt-0.14.0.dar
   ```

6. Make sure that the `ntt` DAR contains `wormhole-core` with the id `1c9e2ffa...0225`.
7. Make sure that the `ntt` DAR contains `token-cip0056` with the id `10b16121...862c`.
8. Make sure that each interface package id agrees with the table in "Interface packages in the DARs".

The package id is the primary identifier. A rebuild from the same source gives the same package id but can give a different file hash.

### 3. Upload the DARs without vetting

Upload first and vet in a separate step. This gives you a review point before the code takes effect.

Use the JSON Ledger API:

```sh
for dar in wormhole-core-0.15.0.dar token-cip0056-0.3.0.dar ntt-0.14.0.dar; do
  curl -sS -X POST "$LEDGER_API/v2/dars?vetAllPackages=false&synchronizerId=$SYNCHRONIZER_ID" \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/octet-stream" \
    --data-binary "@$dar"
done
```

Or use the Canton console:

```scala
participant.dars.upload("wormhole-core-0.15.0.dar", vetAllPackages = false)
participant.dars.upload("token-cip0056-0.3.0.dar", vetAllPackages = false)
participant.dars.upload("ntt-0.14.0.dar", vetAllPackages = false)
```

`POST /v2/packages` is an older name for `POST /v2/dars`. The Canton documentation marks it for removal.

If you deploy DARs with `darsyncer`, pass `--vet-dars=false`. From version 3.0.0, `darsyncer` vets its DARs again after a manual unvet.

### 4. Vet the packages

Vet the dependencies first. Then vet `ntt`.

1. Send a dry run of the vetting change:

   ```sh
   curl -sS -X POST "$LEDGER_API/v2/package-vetting/update" \
     -H "Authorization: Bearer $TOKEN" \
     -H "Content-Type: application/json" \
     --data '{
       "synchronizerId": "'"$SYNCHRONIZER_ID"'",
       "dryRun": true,
       "changes": [
         {"operation": {"Vet": {"value": {"packages": [
           {"packageId": "718a0f77e505a8de22f188bd4c87fe74101274e9d4cb1bfac7d09aec7158d35b"},
           {"packageId": "4ded6b668cb3b64f7a88a30874cd41c75829f5e064b3fbbadf41ec7e8363354f"},
           {"packageId": "93c942ae2b4c2ba674fb152fe38473c507bda4e82b4e4c5da55a552a9d8cce1d"},
           {"packageId": "275064aacfe99cea72ee0c80563936129563776f67415ef9f13e4297eecbc520"},
           {"packageId": "55ba4deb0ad4662c4168b39859738a0e91388d252286480c7331b3f71a517281"},
           {"packageId": "9cc2cbc838ef38dc2c7f34014c9c452bcf71b8e2a4f939235fc0b5d0924b185e"},
           {"packageId": "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225"},
           {"packageId": "10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c"},
           {"packageId": "f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93"}
         ]}}}}
       ]
     }'
   ```

2. Read the response. The field `newVettedPackages` shows the result of the change.
3. If the response shows `TOPOLOGY_DEPENDENCIES_NOT_VETTED`, add the missing package id to the list.
4. Send the same request again with `"dryRun": false`.

Do not use a force flag.

In the Canton console, vet each main package of a DAR:

```scala
participant.dars.vetting.enable("1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225")
participant.dars.vetting.enable("10b1612151b417b17832368cd1d9bc99e0dba52c7ca842b671f44b2d6216862c")
participant.dars.vetting.enable("f9b0beef9e5ecf9c3e637eac1d6788c9fa201a0c94a22d1f3d9da38533d56a93")
```

### 5. Confirm the vetting

1. List the vetted packages of your participant:

   ```sh
   curl -sS -X POST "$LEDGER_API/v2/package-vetting/list" \
     -H "Authorization: Bearer $TOKEN" \
     -H "Content-Type: application/json" \
     --data '{
       "packageMetadataFilter": {"packageNamePrefixes": ["wormhole-core", "ntt", "token-cip0056", "splice-api-token-"]},
       "topologyStateFilter": {"participantIds": ["'"$PARTICIPANT_ID"'"], "synchronizerIds": ["'"$SYNCHRONIZER_ID"'"]}
     }'
   ```

2. Make sure that the response contains each package id of the two tables.
3. Make sure that the response contains no other `ntt`, `wormhole-core` or `token-cip0056` package id.

In the Canton console, use `participant.topology.vetted_packages.list()`.

If a submission fails with `PACKAGE_SELECTION_FAILED`, a participant in the transaction did not vet a required package.

## Upgrades

Wormhole Labs announces each new package version, its package ids and its hashes.

1. Do sections 1 to 5 again for the new version.
2. Vet the new version only after you examine it. A new version can add choices to contracts that your users signed.
3. Keep the earlier version vetted during the upgrade window that Wormhole Labs announces.
4. After the upgrade window, unvet the earlier main package with `POST /v2/package-vetting/update` and an `Unvet` change.
5. In the Canton console, use `participant.dars.vetting.disable(<mainPackageId>)`.

Notes:

- The earlier version stays vetted until you unvet it.
- Do not remove a DAR or a package from the participant. Canton needs a package to read the history of its contracts.
- A breaking version has a new package name. It needs the same steps. The earlier contracts stop working after the guardians replace the core state.

## What the packages can do with the authority of your users

Daml code runs only with the authority of the contract signatories and the choice controllers.
These packages never get the authority of your validator operator party.
The operator party has no special role. If it uses NTT, it is a user like each other party.

A user gives authority in these steps only:

- **Send.** The user is the only controller of `NttManager.Transfer`.
  The choice locks or burns tokens of the user through the CIP-0056 factory of the token.
  The user also pays the Wormhole message fee from an allocation of the user.
  The user names the manager address. The transfer stops if the manager does not match.
- **Approve deposits (burn/mint tokens).** The recipient creates one `DepositPreapproval` for one instrument.
  The recipient is its only signatory.
  The instrument admin (guardian governance) controls its `Deposit` choice.
  This choice mints holdings of that instrument to the recipient only.
  The recipient can archive the approval at any time with `Revoke`.
- **Receive.** Any party can submit `NttManager.Mint` or `NttManager.Release` as the executor.
  The executor gets no authority over the holdings of the recipient.
  The guardian-signed VAA sets the recipient and the amount.

The Splice documentation states a general risk: a vetted package also accepts its future versions after you vet them.
Thus examine each new version before you vet it.

## Open items

- There is no released `ntt` 0.14.0 DAR file in the repository.
  A build of `canton/ntt` gives the main package id `f9b0beef...6a93`, the id in `canton/ts/src/constants.ts`.
  A DAR file hash changes from build to build. Accept an `ntt` DAR only with this main package id.
- Wormhole Labs has not yet announced a release location or an upgrade window for these packages.

## References

- Manage Daml packages and archives: https://docs.canton.network/global-synchronizer/production-operations/manage-packages.md
- Validator security, hosting third-party Daml apps: https://docs.canton.network/global-synchronizer/production-operations/validator-security.md
- SV security, third-party Daml apps: https://docs.canton.network/global-synchronizer/production-operations/sv-security.md
- `POST /v2/dars`: https://docs.canton.network/reference/json-api-reference/post-v2dars.md
- `POST /v2/packages`: https://docs.canton.network/reference/json-api-reference/post-v2packages.md
- `POST /v2/package-vetting/update`: https://docs.canton.network/reference/json-api-reference/post-v2package-vettingupdate.md
- `POST /v2/package-vetting/list`: https://docs.canton.network/reference/json-api-reference/post-v2package-vettinglist.md
- Package selection and vetting: https://docs.canton.network/appdev/modules/m6-package-selection.md
- darsyncer: https://docs.canton.network/sdks-tools/development-tools/darsyncer.md
- Building and packaging, `inspect-dar`: https://docs.canton.network/appdev/modules/m3-building-packaging.md
