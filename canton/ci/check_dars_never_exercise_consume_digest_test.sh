#!/usr/bin/env bash
# Table test of check_dars_never_exercise_consume_digest.sh against the built DARs.
# Run from canton/ after `dpm build --all`.
set -euo pipefail

readonly check="ci/check_dars_never_exercise_consume_digest.sh"

fixture_dir="$(mktemp -d)"
trap 'rm -rf "$fixture_dir"' EXIT

# Fixture: the ntt DAR plus the ntt-test main package as a dependency package.
build_dar_with_consume_digest_dependency() {
  local ntt_dar="$1" ntt_test_dar="$2" fixture_dar="$3"
  local ntt_test_main_dalf
  ntt_test_main_dalf="$(unzip -Z1 "$ntt_test_dar" | grep -E '^ntt-test-[^/]*/ntt-test-[^/]*\.dalf$')"
  cp "$ntt_dar" "$fixture_dar"
  unzip -q "$ntt_test_dar" "$ntt_test_main_dalf" -d "$fixture_dir/ntt-test"
  local ntt_package_dir
  ntt_package_dir="$(unzip -Z1 "$ntt_dar" | grep -E '^ntt-[^/]*/ntt-[^/]*\.dalf$' | cut -d/ -f1)"
  mkdir -p "$fixture_dir/zip-root/$ntt_package_dir"
  cp "$fixture_dir/ntt-test/$ntt_test_main_dalf" "$fixture_dir/zip-root/$ntt_package_dir/"
  (cd "$fixture_dir/zip-root" && zip -q "$fixture_dar" "$ntt_package_dir/$(basename "$ntt_test_main_dalf")")
}

failures=0
expect_exit() {
  local case_name="$1" expected_exit="$2"
  shift 2
  local actual_exit=0
  "$check" "$@" >/dev/null 2>&1 || actual_exit=$?
  if ((actual_exit == expected_exit)); then
    echo "ok: $case_name (exit $actual_exit)"
  else
    echo "FAIL: $case_name: exit $actual_exit, expected $expected_exit" >&2
    failures=$((failures + 1))
  fi
}

expect_exit "ntt" 0 ntt/.daml/dist/ntt-*.dar
expect_exit "wormhole-genesis" 0 genesis/.daml/dist/wormhole-genesis-*.dar
expect_exit "ntt-test exercises ConsumeDigest" 1 test/.daml/dist/ntt-test-*.dar
expect_exit "ntt and ntt-test" 1 ntt/.daml/dist/ntt-*.dar test/.daml/dist/ntt-test-*.dar
readonly dependency_fixture_dar="$fixture_dir/ntt-with-consume-digest-dependency.dar"
build_dar_with_consume_digest_dependency ntt/.daml/dist/ntt-*.dar test/.daml/dist/ntt-test-*.dar "$dependency_fixture_dar"
expect_exit "dependency package exercises ConsumeDigest" 1 "$dependency_fixture_dar"
expect_exit "no argument" 2
expect_exit "missing DAR" 2 does-not-exist.dar

if ((failures > 0)); then
  echo "$failures case(s) failed" >&2
  exit 1
fi
