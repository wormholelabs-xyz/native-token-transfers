#!/usr/bin/env bash
# Table test of check_dars_never_exercise_consume_digest.sh against the built DARs.
# Run from canton/ after `dpm build --all`.
set -euo pipefail

readonly check="ci/check_dars_never_exercise_consume_digest.sh"
readonly fixture_sources="ci/fixtures"

fixture_dir="$(mktemp -d)"
trap 'rm -rf "$fixture_dir"' EXIT

shopt -s nullglob
core_dars=(dars/wormhole-core-bridge-*.dar)
ntt_dars=(ntt/.daml/dist/wormhole-ntt-manager-*.dar)
ntt_test_dars=(test/.daml/dist/wormhole-ntt-manager-test-*.dar)
genesis_dars=(genesis/.daml/dist/wormhole-core-genesis-*.dar)
shopt -u nullglob
for dar_set in "${#core_dars[@]}:dars/wormhole-core-bridge" "${#ntt_dars[@]}:ntt" "${#ntt_test_dars[@]}:ntt-test" "${#genesis_dars[@]}:wormhole-core-genesis"; do
  if [[ "${dar_set%%:*}" != 1 ]]; then
    echo "error: ${dar_set%%:*} DARs for ${dar_set#*:}, expected 1" >&2
    exit 1
  fi
done
readonly core_dar="${core_dars[0]}" ntt_dar="${ntt_dars[0]}" ntt_test_dar="${ntt_test_dars[0]}" genesis_dar="${genesis_dars[0]}"

# Prints a manifest with dalf_path appended to its Dalfs entry, folded at 72 bytes.
manifest_with_extra_dalf() {
  local manifest="$1" dalf_path="$2"
  awk -v extra="$dalf_path" '
    /^ / { logical[count] = logical[count] substr($0, 2); next }
    { logical[++count] = $0 }
    END {
      for (i = 1; i <= count; i++) {
        line = logical[i]
        if (line ~ /^Dalfs: /) line = line ", " extra
        print substr(line, 1, 72)
        for (rest = substr(line, 73); length(rest) > 0; rest = substr(rest, 72)) print " " substr(rest, 1, 71)
      }
    }' "$manifest"
}

# Fixture: the ntt DAR plus the ntt-test main package as a dependency package.
# update_manifest=no leaves the new DALF out of the manifest.
build_dar_with_consume_digest_dependency() {
  local fixture_dar="$1" update_manifest="$2"
  local work="$fixture_dir/dependency-$update_manifest"
  mkdir -p "$work/ntt-test" "$work/zip-root/META-INF"
  local ntt_test_main_dalf ntt_package_dir
  ntt_test_main_dalf="$(unzip -Z1 "$ntt_test_dar" | grep -E '^wormhole-ntt-manager-test-[^/]*/wormhole-ntt-manager-test-[^/]*\.dalf$')"
  ntt_package_dir="$(unzip -Z1 "$ntt_dar" | grep -E '^wormhole-ntt-manager-[0-9][^/]*/wormhole-ntt-manager-[0-9][^/]*\.dalf$' | cut -d/ -f1)"
  local added_dalf
  added_dalf="$ntt_package_dir/$(basename "$ntt_test_main_dalf")"
  cp "$ntt_dar" "$fixture_dar"
  unzip -q "$ntt_test_dar" "$ntt_test_main_dalf" -d "$work/ntt-test"
  mkdir -p "$work/zip-root/$ntt_package_dir"
  cp "$work/ntt-test/$ntt_test_main_dalf" "$work/zip-root/$added_dalf"
  (cd "$work/zip-root" && zip -q "$fixture_dar" "$added_dalf")
  if [[ "$update_manifest" == yes ]]; then
    unzip -p "$ntt_dar" META-INF/MANIFEST.MF >"$work/MANIFEST.in"
    manifest_with_extra_dalf "$work/MANIFEST.in" "$added_dalf" >"$work/zip-root/META-INF/MANIFEST.MF"
    (cd "$work/zip-root" && zip -q "$fixture_dar" META-INF/MANIFEST.MF)
  fi
}

# Fixture: source_dar with two bytes (an empty unknown protobuf field) appended to its main DALF.
# damlc still reports the original package id for it.
build_dar_with_altered_main_dalf() {
  local source_dar="$1" fixture_dar="$2"
  local work
  work="$fixture_dir/altered-$(basename "$fixture_dar")"
  mkdir -p "$work"
  local main_dalf
  main_dalf="$(dpm damlc inspect-dar --json "$source_dar" | jq -r '.packages[.main_package_id].path')"
  cp "$source_dar" "$fixture_dar"
  unzip -q "$source_dar" "$main_dalf" -d "$work"
  printf '\x78\x00' >>"$work/$main_dalf"
  (cd "$work" && zip -q "$fixture_dar" "$main_dalf")
}

# Fixture: the Daml package in ci/fixtures/<fixture_name>, built as <package_name> 0.0.1 against the vendored core.
build_fixture_dar() {
  local fixture_name="$1" package_name="$2" fixture_dar="$3"
  local package="$fixture_dir/package-$package_name-$fixture_name"
  cp -R "$fixture_sources/$fixture_name" "$package"
  cat >"$package/daml.yaml" <<YAML
sdk-version: $(sed -n 's/^sdk-version: //p' ntt/daml.yaml)
name: $package_name
version: 0.0.1
source: daml
dependencies: [daml-prim, daml-stdlib]
build-options: [--target=2.3]
data-dependencies:
  - $PWD/$core_dar
  - $PWD/dars/splice-api-token-metadata-v1-1.0.0.dar
  - $PWD/dars/splice-api-token-holding-v1-1.0.0.dar
  - $PWD/dars/splice-api-token-allocation-v1-1.0.0.dar
YAML
  if ! (cd "$package" && dpm build -o "$fixture_dar" >"$package/build.log" 2>&1); then
    echo "error: fixture $fixture_name does not build" >&2
    tail -n 20 "$package/build.log" >&2
    exit 1
  fi
}

failures=0
# Runs the guard with the given arguments only.
expect_exit_with_arguments() {
  local case_name="$1" expected_exit="$2"
  shift 2
  local actual_exit=0
  "$check" "$@" >/dev/null 2>"$fixture_dir/check.stderr" || actual_exit=$?
  if ((actual_exit == expected_exit)); then
    echo "ok: $case_name (exit $actual_exit)"
  else
    echo "FAIL: $case_name: exit $actual_exit, expected $expected_exit" >&2
    sed 's/^/  /' "$fixture_dir/check.stderr" >&2
    failures=$((failures + 1))
  fi
}

# Runs the guard on the DARs with the vendored core and the built ntt and wormhole-core-genesis DARs as the pinned packages.
expect_exit() {
  local case_name="$1" expected_exit="$2"
  shift 2
  expect_exit_with_arguments "$case_name" "$expected_exit" \
    --core-dar "$core_dar" --allowed-ntt-dar "$ntt_dar" --allowed-genesis-dar "$genesis_dar" "$@"
}

readonly dependency_dar="$fixture_dir/ntt-with-consume-digest-dependency.dar"
readonly unlisted_dependency_dar="$fixture_dir/ntt-with-unlisted-dalf.dar"
readonly governance_digest_helper_dar="$fixture_dir/consume-governance-digest-helper.dar"
readonly ntt_trie_digest_helper_dar="$fixture_dir/consume-ntt-trie-digest-helper.dar"
readonly create_node_dar="$fixture_dir/create-guardian-governance-replay-node.dar"
readonly create_node_as_ntt_dar="$fixture_dir/create-guardian-governance-replay-node-as-ntt.dar"
readonly create_node_as_genesis_dar="$fixture_dir/create-guardian-governance-replay-node-as-genesis.dar"
readonly verify_and_consume_dar="$fixture_dir/verify-and-consume-guardian-governance-vaa.dar"
readonly verify_and_consume_as_ntt_dar="$fixture_dir/verify-and-consume-guardian-governance-vaa-as-ntt.dar"
readonly verify_and_consume_as_genesis_dar="$fixture_dir/verify-and-consume-guardian-governance-vaa-as-genesis.dar"
readonly claim_root_dar="$fixture_dir/claim-guardian-governance-replay-root.dar"
readonly claim_root_as_ntt_dar="$fixture_dir/claim-guardian-governance-replay-root-as-ntt.dar"
readonly claim_root_as_genesis_dar="$fixture_dir/claim-guardian-governance-replay-root-as-genesis.dar"
readonly claimed_root_digest_helper_dar="$fixture_dir/consume-claimed-root-digest-helper.dar"
readonly claimed_root_digest_helper_as_ntt_dar="$fixture_dir/consume-claimed-root-digest-helper-as-ntt.dar"
readonly altered_ntt_dar="$fixture_dir/ntt-with-altered-main-dalf.dar"
readonly altered_genesis_dar="$fixture_dir/wormhole-genesis-with-altered-main-dalf.dar"
readonly altered_core_dar="$fixture_dir/wormhole-core-with-altered-main-dalf.dar"
readonly fake_core_dar="$fixture_dir/fake-core-replay-node.dar"
readonly own_core_module_dar="$fixture_dir/own-core-replay-module.dar"
readonly empty_dar="$fixture_dir/empty.dar"
readonly corrupt_dar="$fixture_dir/corrupt.dar"
build_dar_with_consume_digest_dependency "$dependency_dar" yes
build_dar_with_consume_digest_dependency "$unlisted_dependency_dar" no
build_fixture_dar consume-governance-digest-helper consume-governance-digest-helper "$governance_digest_helper_dar"
build_fixture_dar consume-ntt-trie-digest-helper consume-ntt-trie-digest-helper "$ntt_trie_digest_helper_dar"
build_fixture_dar create-guardian-governance-replay-node create-guardian-governance-replay-node "$create_node_dar"
build_fixture_dar create-guardian-governance-replay-node wormhole-ntt-manager "$create_node_as_ntt_dar"
build_fixture_dar create-guardian-governance-replay-node wormhole-core-genesis "$create_node_as_genesis_dar"
build_fixture_dar verify-and-consume-guardian-governance-vaa verify-and-consume-guardian-governance-vaa "$verify_and_consume_dar"
build_fixture_dar verify-and-consume-guardian-governance-vaa wormhole-ntt-manager "$verify_and_consume_as_ntt_dar"
build_fixture_dar verify-and-consume-guardian-governance-vaa wormhole-core-genesis "$verify_and_consume_as_genesis_dar"
build_fixture_dar claim-guardian-governance-replay-root claim-guardian-governance-replay-root "$claim_root_dar"
build_fixture_dar claim-guardian-governance-replay-root wormhole-ntt-manager "$claim_root_as_ntt_dar"
build_fixture_dar claim-guardian-governance-replay-root wormhole-core-genesis "$claim_root_as_genesis_dar"
build_fixture_dar consume-claimed-root-digest-helper consume-claimed-root-digest-helper "$claimed_root_digest_helper_dar"
build_fixture_dar consume-claimed-root-digest-helper wormhole-ntt-manager "$claimed_root_digest_helper_as_ntt_dar"
build_dar_with_altered_main_dalf "$ntt_dar" "$altered_ntt_dar"
build_dar_with_altered_main_dalf "$genesis_dar" "$altered_genesis_dar"
build_dar_with_altered_main_dalf "$core_dar" "$altered_core_dar"
build_fixture_dar fake-core-replay-node wormhole-core-bridge-x "$fake_core_dar"
build_fixture_dar own-core-replay-module own-core-replay-module "$own_core_module_dar"
: >"$empty_dar"
head -c 65536 "$ntt_dar" >"$corrupt_dar"

expect_exit "ntt" 0 "$ntt_dar"
expect_exit "wormhole-core-genesis" 0 "$genesis_dar"
expect_exit "ntt and wormhole-core-genesis" 0 "$ntt_dar" "$genesis_dar"
expect_exit "ntt-test exercises ConsumeDigest" 1 "$ntt_test_dar"
expect_exit "ntt and ntt-test" 1 "$ntt_dar" "$ntt_test_dar"
expect_exit "dependency package exercises ConsumeDigest" 1 "$dependency_dar"
expect_exit "main package calls the core helper consumeGovernanceDigest" 1 "$governance_digest_helper_dar"
expect_exit "main package calls the core helper consumeNttGuardianGovernanceTrieDigest" 1 "$ntt_trie_digest_helper_dar"
expect_exit "main package calls the core helper consumeClaimedRootDigest" 1 "$claimed_root_digest_helper_dar"
expect_exit "main package creates a GuardianGovernanceReplayNode" 1 "$create_node_dar"
expect_exit "package named ntt creates a GuardianGovernanceReplayNode" 1 "$create_node_as_ntt_dar"
expect_exit "package named wormhole-core-genesis creates a GuardianGovernanceReplayNode" 1 "$create_node_as_genesis_dar"
expect_exit "main package exercises VerifyAndConsumeGuardianGovernanceVAA" 1 "$verify_and_consume_dar"
expect_exit "package named ntt exercises VerifyAndConsumeGuardianGovernanceVAA" 1 "$verify_and_consume_as_ntt_dar"
expect_exit "package named wormhole-core-genesis exercises VerifyAndConsumeGuardianGovernanceVAA" 1 "$verify_and_consume_as_genesis_dar"
expect_exit "main package exercises ClaimGuardianGovernanceReplayRoot" 1 "$claim_root_dar"
expect_exit "package named ntt exercises ClaimGuardianGovernanceReplayRoot" 1 "$claim_root_as_ntt_dar"
expect_exit "package named wormhole-core-genesis exercises ClaimGuardianGovernanceReplayRoot" 1 "$claim_root_as_genesis_dar"
expect_exit_with_arguments "allowed ntt package exercises ClaimGuardianGovernanceReplayRoot" 0 \
  --core-dar "$core_dar" --allowed-ntt-dar "$claim_root_as_ntt_dar" --allowed-genesis-dar "$genesis_dar" "$claim_root_as_ntt_dar"
expect_exit_with_arguments "allowed ntt package exercises VerifyAndConsumeGuardianGovernanceVAA" 0 \
  --core-dar "$core_dar" --allowed-ntt-dar "$verify_and_consume_as_ntt_dar" --allowed-genesis-dar "$genesis_dar" "$verify_and_consume_as_ntt_dar"
expect_exit_with_arguments "allowed wormhole-core-genesis package creates a GuardianGovernanceReplayNode" 0 \
  --core-dar "$core_dar" --allowed-ntt-dar "$ntt_dar" --allowed-genesis-dar "$create_node_as_genesis_dar" "$create_node_as_genesis_dar"
expect_exit_with_arguments "allowed ntt package creates a GuardianGovernanceReplayNode" 1 \
  --core-dar "$core_dar" --allowed-ntt-dar "$create_node_as_ntt_dar" --allowed-genesis-dar "$genesis_dar" "$create_node_as_ntt_dar"
expect_exit_with_arguments "allowed wormhole-core-genesis package exercises ClaimGuardianGovernanceReplayRoot" 1 \
  --core-dar "$core_dar" --allowed-ntt-dar "$ntt_dar" --allowed-genesis-dar "$claim_root_as_genesis_dar" "$claim_root_as_genesis_dar"
expect_exit_with_arguments "allowed ntt package calls the core helper consumeClaimedRootDigest" 1 \
  --core-dar "$core_dar" --allowed-ntt-dar "$claimed_root_digest_helper_as_ntt_dar" --allowed-genesis-dar "$genesis_dar" "$claimed_root_digest_helper_as_ntt_dar"
expect_exit_with_arguments "ntt when another ntt package is the allowed one" 1 \
  --core-dar "$core_dar" --allowed-ntt-dar "$claim_root_as_ntt_dar" --allowed-genesis-dar "$genesis_dar" "$ntt_dar"
expect_exit "DALF missing from the manifest" 2 "$unlisted_dependency_dar"
expect_exit "DALF with the allowed ntt package id and other bytes" 2 "$altered_ntt_dar"
expect_exit "DALF with the allowed wormhole-core-genesis package id and other bytes" 2 "$altered_genesis_dar"
expect_exit_with_arguments "DALF with the core package id and other bytes" 2 \
  --core-dar "$altered_core_dar" --allowed-ntt-dar "$ntt_dar" --allowed-genesis-dar "$genesis_dar" "$ntt_dar"
expect_exit "package named wormhole-core-bridge-x with the consume seed choice" 2 "$fake_core_dar"
# Harmless: an exercise binds to the template's package id, and only a package named wormhole-core-bridge can upgrade the core templates.
expect_exit "package with another name exercises its own Wormhole.Core.Replay module" 0 "$own_core_module_dar"
expect_exit "empty DAR" 2 "$empty_dar"
expect_exit "corrupt DAR" 2 "$corrupt_dar"
expect_exit "no DAR to check" 2
expect_exit "missing DAR" 2 does-not-exist.dar
expect_exit_with_arguments "no argument" 2
expect_exit_with_arguments "no allowed ntt DAR" 2 --core-dar "$core_dar" --allowed-genesis-dar "$genesis_dar" "$ntt_dar"
expect_exit_with_arguments "no allowed wormhole-core-genesis DAR" 2 --core-dar "$core_dar" --allowed-ntt-dar "$ntt_dar" "$ntt_dar"
expect_exit_with_arguments "allowed ntt DAR given twice" 2 \
  --core-dar "$core_dar" --allowed-ntt-dar "$ntt_dar" --allowed-ntt-dar "$ntt_dar" --allowed-genesis-dar "$genesis_dar" "$ntt_dar"
expect_exit_with_arguments "allowed ntt DAR with a wormhole-core-genesis main package" 2 \
  --core-dar "$core_dar" --allowed-ntt-dar "$genesis_dar" --allowed-genesis-dar "$genesis_dar" "$ntt_dar"
expect_exit_with_arguments "allowed wormhole-core-genesis DAR with an ntt main package" 2 \
  --core-dar "$core_dar" --allowed-ntt-dar "$ntt_dar" --allowed-genesis-dar "$ntt_dar" "$ntt_dar"
expect_exit_with_arguments "missing allowed ntt DAR" 2 \
  --core-dar "$core_dar" --allowed-ntt-dar does-not-exist.dar --allowed-genesis-dar "$genesis_dar" "$ntt_dar"
expect_exit_with_arguments "no core DAR" 2 --allowed-ntt-dar "$ntt_dar" --allowed-genesis-dar "$genesis_dar" "$ntt_dar"
expect_exit_with_arguments "core DAR given twice" 2 \
  --core-dar "$core_dar" --core-dar "$core_dar" --allowed-ntt-dar "$ntt_dar" --allowed-genesis-dar "$genesis_dar" "$ntt_dar"
expect_exit_with_arguments "core DAR with an ntt main package" 2 \
  --core-dar "$ntt_dar" --allowed-ntt-dar "$ntt_dar" --allowed-genesis-dar "$genesis_dar" "$ntt_dar"
expect_exit_with_arguments "core DAR with a wormhole-core-bridge-x main package" 2 \
  --core-dar "$fake_core_dar" --allowed-ntt-dar "$ntt_dar" --allowed-genesis-dar "$genesis_dar" "$ntt_dar"
expect_exit_with_arguments "allowed wormhole-core-genesis DAR given twice" 2 \
  --core-dar "$core_dar" --allowed-ntt-dar "$ntt_dar" --allowed-genesis-dar "$genesis_dar" --allowed-genesis-dar "$genesis_dar" "$ntt_dar"
expect_exit_with_arguments "allowed wormhole-core-genesis DAR flag with no value" 2 \
  --core-dar "$core_dar" --allowed-ntt-dar "$ntt_dar" "$ntt_dar" --allowed-genesis-dar
expect_exit_with_arguments "allowed ntt DAR flag followed by another flag" 2 \
  --core-dar "$core_dar" --allowed-ntt-dar --allowed-genesis-dar "$genesis_dar" "$ntt_dar"
expect_exit_with_arguments "allowed ntt DAR with an empty value" 2 \
  --core-dar "$core_dar" --allowed-ntt-dar "" --allowed-genesis-dar "$genesis_dar" "$ntt_dar"
expect_exit_with_arguments "allowed ntt DAR with an empty value before a real one" 2 \
  --core-dar "$core_dar" --allowed-ntt-dar "" --allowed-ntt-dar "$ntt_dar" --allowed-genesis-dar "$genesis_dar" "$ntt_dar"
expect_exit_with_arguments "unknown option" 2 \
  --core-dar "$core_dar" --allowed-ntt-dar "$ntt_dar" --allowed-genesis-dar "$genesis_dar" --allow-everything "$ntt_dar"

if ((failures > 0)); then
  echo "$failures case(s) failed" >&2
  exit 1
fi
