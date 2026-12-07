#!/usr/bin/env bash
# Table test of check_dars_never_exercise_consume_digest.sh against the built DARs.
# Run from canton/ after `dpm build --all`.
set -euo pipefail

readonly check="ci/check_dars_never_exercise_consume_digest.sh"
readonly helper_fixture_source="ci/fixtures/consume-governance-digest-helper"

fixture_dir="$(mktemp -d)"
trap 'rm -rf "$fixture_dir"' EXIT

shopt -s nullglob
core_dars=(dars/wormhole-core-*.dar)
ntt_dars=(ntt/.daml/dist/ntt-*.dar)
ntt_test_dars=(test/.daml/dist/ntt-test-*.dar)
genesis_dars=(genesis/.daml/dist/wormhole-genesis-*.dar)
shopt -u nullglob
for dar_set in "${#core_dars[@]}:dars/wormhole-core" "${#ntt_dars[@]}:ntt" "${#ntt_test_dars[@]}:ntt-test" "${#genesis_dars[@]}:wormhole-genesis"; do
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
  ntt_test_main_dalf="$(unzip -Z1 "$ntt_test_dar" | grep -E '^ntt-test-[^/]*/ntt-test-[^/]*\.dalf$')"
  ntt_package_dir="$(unzip -Z1 "$ntt_dar" | grep -E '^ntt-[^/]*/ntt-[^/]*\.dalf$' | cut -d/ -f1)"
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

# Fixture: a package whose choice calls the core helper consumeGovernanceDigest.
build_dar_with_consume_governance_digest_helper() {
  local fixture_dar="$1"
  local package="$fixture_dir/helper-package"
  cp -R "$helper_fixture_source" "$package"
  cat >"$package/daml.yaml" <<YAML
sdk-version: $(sed -n 's/^sdk-version: //p' ntt/daml.yaml)
name: consume-governance-digest-helper
version: 0.0.1
source: daml
dependencies: [daml-prim, daml-stdlib]
build-options: [--target=2.3]
data-dependencies:
  - $PWD/$core_dar
YAML
  (cd "$package" && dpm build -o "$fixture_dar" >/dev/null 2>&1)
}

failures=0
expect_exit() {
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

readonly dependency_dar="$fixture_dir/ntt-with-consume-digest-dependency.dar"
readonly unlisted_dependency_dar="$fixture_dir/ntt-with-unlisted-dalf.dar"
readonly helper_dar="$fixture_dir/consume-governance-digest-helper.dar"
readonly empty_dar="$fixture_dir/empty.dar"
readonly corrupt_dar="$fixture_dir/corrupt.dar"
build_dar_with_consume_digest_dependency "$dependency_dar" yes
build_dar_with_consume_digest_dependency "$unlisted_dependency_dar" no
build_dar_with_consume_governance_digest_helper "$helper_dar"
: >"$empty_dar"
head -c 65536 "$ntt_dar" >"$corrupt_dar"

expect_exit "ntt" 0 "$ntt_dar"
expect_exit "wormhole-genesis" 0 "$genesis_dar"
expect_exit "ntt-test exercises ConsumeDigest" 1 "$ntt_test_dar"
expect_exit "ntt and ntt-test" 1 "$ntt_dar" "$ntt_test_dar"
expect_exit "dependency package exercises ConsumeDigest" 1 "$dependency_dar"
expect_exit "main package calls the core helper consumeGovernanceDigest" 1 "$helper_dar"
expect_exit "DALF missing from the manifest" 2 "$unlisted_dependency_dar"
expect_exit "empty DAR" 2 "$empty_dar"
expect_exit "corrupt DAR" 2 "$corrupt_dar"
expect_exit "no argument" 2
expect_exit "missing DAR" 2 does-not-exist.dar

if ((failures > 0)); then
  echo "$failures case(s) failed" >&2
  exit 1
fi
