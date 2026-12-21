# Vendored packages

## wormhole-foundation-sdk-base-6.1.6-canton.tgz

This tarball is `@wormhole-foundation/sdk-base` 6.1.6 with the Canton chain added.
The Canton values are: chain id 75, platform `Canton`, address format `hex`, 10 native decimals, finality 0, block time 1000 ms.
The upstream SDK does not include Canton.

The root `package.json` `overrides` entry replaces `sdk-base` with this tarball in every workspace.
The root `devDependencies` entry names the same tarball. Bun 1.3.4 does not extract a `file:` tarball that only an override names.
The `bun.lock` entry records its SHA-512 integrity.
The `minimumReleaseAgeExcludes` entry for `sdk-base` in `bunfig.toml` has no effect on a `file:` source.

### Provenance

| Item                   | Value                                                                                                           |
| ---------------------- | --------------------------------------------------------------------------------------------------------------- |
| Source repository      | `wormhole-foundation/wormhole-sdk-ts`                                                                           |
| Source tag             | `6.1.6` (commit `2a8ea439ef7c928aa0d0d139ec008c1a11909b2a`)                                                     |
| Canton patch           | `vendor/sdk-base-6.1.6-canton.patch` (7 files in `core/base/src/constants/`, 11 added lines)                    |
| Patch origin           | `git diff 2a8ea439 0179789f -- core/base/src/constants` in `wormholelabs-xyz/wormhole-sdk-ts` (`upstream-main`) |
| Source commit          | `0179789f2c772b16d2eb6df03fc62ba3fa525c1d` (`upstream-main`)                                                    |
| Patch sha256           | `5a3b2571cf7fb5946b510609e809125afffb16c8fca49a8499da96ff5dc9b1e1`                                              |
| Packed version         | `6.1.6`                                                                                                         |
| Committed file         | tarball sha256: `1bfb87bf27231741ac87bce9401a22051998d502bf6cccb82b465095cde03a7f`                              |
| Content after `gunzip` | tar sha256: `9d3017db540a64885b9d59a1343e7c6adf9e3e9e8902f328e14e1a63928eef8e`                                  |
| SHA-512 (base64)       | `Ho+7DCtbMnFbKkURy4zL3mrb04uCzSCkgiQ/VAbR6Wr4SWwT0dLLHBcGnIQLX9Dw97I6gJy59kQZT/xl/d1FfA==`                      |
| Build tools            | Node.js 24.22.1, npm 11.19.1                                                                                    |

The tarball and the registry package `sdk-base@6.1.6` have the same 193 file paths.
The executable difference is 9 Canton lines in `chains.js`, `decimals.js`, `finality.js` and `platforms.js`.
The other added lines are comments in `contracts/core.js`, `nativeChainIds.js` and `rpc.js`.
The package has no `install`, `preinstall`, `postinstall` or `prepare` script.

The `Vendor provenance` workflow builds the tarball again from the tag and the patch.
It fails when the tar content hash is different from the value in this file.

### Rebuild procedure

Do these steps in a temporary directory outside this repository.

1. Clone the source tag:
   `git clone --depth 1 --branch 6.1.6 https://github.com/wormhole-foundation/wormhole-sdk-ts.git`.
2. Make sure that `git rev-parse HEAD` shows `2a8ea439ef7c928aa0d0d139ec008c1a11909b2a`.
3. Apply the patch: `git apply <this repository>/vendor/sdk-base-6.1.6-canton.patch`.
4. Audit the lockfile: `npm audit --omit=dev`.
5. Install from the lockfile, without lifecycle scripts: `npm ci --ignore-scripts`.
6. Check the registry signatures: `npm audit signatures`.
7. Test the package: `npm test -w core/base`.
8. Build the package: `npm run build -w core/base`.
9. In `core/base`, set the version: `npm pkg set version=6.1.6`.
10. In `core/base`, make the tarball: `npm pack`.
11. Compare the tar content hash with the table above: `gunzip -c <tarball> | shasum -a 256`.

### Install in this repository

Use the frozen lockfile only:

1. Audit the lockfile: `bun audit`.
2. Install: `bun install --frozen-lockfile --ignore-scripts`.

### SDK upgrade

1. Merge the new upstream tag into `upstream-main` of `wormholelabs-xyz/wormhole-sdk-ts`.
2. Make the patch: `git diff <new tag> <upstream-main commit> -- core/base/src/constants`.
3. Do the rebuild procedure.
4. Replace the tarball and the patch.
5. Update the override and the `devDependencies` entry in the root `package.json`.
6. Update the `bun.lock` entries for the override and for `sdk-base`.
7. Update the values in this file and in the `Vendor provenance` workflow.

## wormhole-foundation-sdk-canton-6.1.6.tgz and wormhole-foundation-sdk-canton-core-6.1.6.tgz

These tarballs are `@wormhole-foundation/sdk-canton` (the Canton platform) and `@wormhole-foundation/sdk-canton-core` (the core protocol for Canton), packed as version 6.1.6.
The upstream SDK does not include them.
The root `package.json` has an `overrides` entry and a `devDependencies` entry for each tarball, as for `sdk-base`.

### Provenance

| Item                   | `sdk-canton`                                                                                                                                    | `sdk-canton-core`                                                                          |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Source repository      | `wormholelabs-xyz/wormhole-sdk-ts`, branch `canton/sdk-fixes` (PR #17, with PRs #18 and #20 merged; tag `6.1.6` and upstream commit `9008e5cd`) | The same                                                                                   |
| Source commit          | `47c18cad9bf2544a23c64e20d37646c241b6bed3`                                                                                                      | The same                                                                                   |
| Source directory       | `platforms/canton`                                                                                                                              | `platforms/canton/protocols/core`                                                          |
| Packed version         | `6.1.6`                                                                                                                                         | `6.1.6`                                                                                    |
| Committed file         | tarball sha256: `70a03bcede703ec33a45bac2533b954d0ced74ea8d5e8b4b64b64ba44de24487`                                                              | tarball sha256: `94c707c2666815f81636bc5635bda55e5888e5df7b6a70b55d2b569dbd4d26d9`         |
| Content after `gunzip` | tar sha256: `d7fd252b5c1c0cedf314a90a0ff9962cebe89839720dc413f4ff58c30065d88b`                                                                  | tar sha256: `e42dd00570a579b04d6d011126add56d57d5da53735bdd40f4e0172b12e463b7`             |
| SHA-512 (base64)       | `bxltEj3wq6Ym3+9sBOw58CJ6Q2BFuG8/bbusqj1TZ5EL9gpYB28FQbFArfRnF5tm8Q9CAhiGgv79uev5I0/s0Q==`                                                      | `wwrV81UE2Iz2ezyogcwVowA+5B4iBFweJDXBM/MjxkxZ/sdEQX6Z8owoJe47z/686EM6oSLAPh3+CQATRAPEWg==` |
| Build tools            | Node.js 24.22.1, npm 11.19.1                                                                                                                    | The same                                                                                   |

Each package has no `install`, `preinstall`, `postinstall` or `prepare` script.
The `Vendor provenance` workflow builds the two tarballs again from the source commit.
It fails when a tar content hash is different from the value in this file.

### Rebuild procedure

Do these steps in a temporary directory outside this repository.

1. Clone the source repository and check out the source commit.
2. Audit the lockfile: `npm audit --omit=dev`.
3. Install from the lockfile, without lifecycle scripts: `npm ci --ignore-scripts`.
4. Check the registry signatures: `npm audit signatures`.
5. Run `npm run build` at the repository root.
6. Test each package: `npm test -w platforms/canton` and `npm test -w platforms/canton/protocols/core`.
7. For each package, copy `package.json` and `dist` from its source directory to an empty directory.
8. In each copied `package.json`, set `version` and each `@wormhole-foundation/*` entry of `dependencies` to `6.1.6`. Keep the key order. Do not use `npm pkg set` for the dependencies, because it sorts them:
   `node -e 'const fs=require("fs");const m=JSON.parse(fs.readFileSync("package.json","utf8"));m.version="6.1.6";for(const k of Object.keys(m.dependencies??{}))if(k.startsWith("@wormhole-foundation/"))m.dependencies[k]="6.1.6";fs.writeFileSync("package.json",JSON.stringify(m,null,2)+"\n")'`.
9. Run `npm pack --ignore-scripts` in each directory.
10. Compare the tar content hash with the table: `gunzip -c <tarball> | shasum -a 256`.
