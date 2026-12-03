#!/usr/bin/env bash
# Table test of check_dars_never_exercise_consume_digest.sh against the built DARs.
# Run from canton/ after `dpm build --all`.
set -euo pipefail

readonly check="ci/check_dars_never_exercise_consume_digest.sh"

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
expect_exit "no argument" 2
expect_exit "missing DAR" 2 does-not-exist.dar

if ((failures > 0)); then
  echo "$failures case(s) failed" >&2
  exit 1
fi
