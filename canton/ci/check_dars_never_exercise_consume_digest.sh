#!/usr/bin/env bash
# Fails when the main package of a DAR exercises the wormhole-core choice
# Wormhole.Core.Replay:ConsumeDigest.
#
# SECURITY: NTT and genesis choices hold guardianGovernance authority. A
# ConsumeDigest from one of them grows the guardianGovernance active contract
# set without a verified VAA or a claim fee (core Replay.daml, GROWTH).
#
# Usage: check_dars_never_exercise_consume_digest.sh <dar>...
# Exit 0: no DAR exercises ConsumeDigest. Exit 1: at least one does. Exit 2: usage or input error.
set -euo pipefail

readonly consume_digest_choice_reference=':Wormhole\.Core\.Replay:ConsumeDigest'
readonly core_state_reference=':Wormhole\.Core\.State:'

if (($# == 0)); then
  echo "usage: $0 <dar>..." >&2
  exit 2
fi

status=0
for dar in "$@"; do
  if [[ ! -f "$dar" ]]; then
    echo "error: no DAR at $dar" >&2
    exit 2
  fi
  main_package_lf="$(dpm damlc inspect "$dar")"
  if ! grep -q "$core_state_reference" <<<"$main_package_lf"; then
    echo "error: the main package of $dar references no wormhole-core template" >&2
    exit 2
  fi
  if grep -q "$consume_digest_choice_reference" <<<"$main_package_lf"; then
    echo "FAIL: the main package of $dar exercises Wormhole.Core.Replay:ConsumeDigest" >&2
    status=1
  else
    echo "ok: the main package of $dar never exercises Wormhole.Core.Replay:ConsumeDigest"
  fi
done
exit "$status"
