#!/usr/bin/env bash
# Fails when any package of a DAR exercises the wormhole-core choice
# Wormhole.Core.Replay:ConsumeDigest. The scan covers the main package and
# every dependency package in the DAR.
#
# SECURITY: NTT and genesis choices hold guardianGovernance authority. A
# ConsumeDigest from one of them grows the guardianGovernance active contract
# set and skips the VAA check and the claim fee (core Replay.daml, GROWTH).
#
# The pattern matches package-id-qualified references only. wormhole-core
# refers to its own choice unqualified, so the core package passes.
#
# Usage: check_dars_never_exercise_consume_digest.sh <dar>...
# Exit 0: no DAR exercises ConsumeDigest. Exit 1: at least one does. Exit 2: usage or input error.
set -euo pipefail

readonly consume_digest_choice_reference=':Wormhole\.Core\.Replay:ConsumeDigest'
readonly core_state_reference=':Wormhole\.Core\.State:'
readonly max_dalfs_per_dar=512

if (($# == 0)); then
  echo "usage: $0 <dar>..." >&2
  exit 2
fi

extract_root="$(mktemp -d)"
trap 'rm -rf "$extract_root"' EXIT

status=0
dar_index=0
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

  dar_index=$((dar_index + 1))
  dar_extract_dir="$extract_root/$dar_index"
  mkdir "$dar_extract_dir"
  unzip -q "$dar" '*.dalf' -d "$dar_extract_dir"
  dalfs=()
  while IFS= read -r -d '' dalf; do
    dalfs+=("$dalf")
  done < <(find "$dar_extract_dir" -type f -name '*.dalf' -print0)
  if ((${#dalfs[@]} == 0)); then
    echo "error: $dar holds no DALF" >&2
    exit 2
  fi
  if ((${#dalfs[@]} > max_dalfs_per_dar)); then
    echo "error: $dar holds ${#dalfs[@]} DALFs, above the limit $max_dalfs_per_dar" >&2
    exit 2
  fi

  dar_status=0
  for dalf in "${dalfs[@]}"; do
    if ! package_lf="$(dpm damlc inspect "$dalf")"; then
      echo "error: damlc inspect fails on package $(basename "$dalf") of $dar" >&2
      exit 2
    fi
    if grep -q "$consume_digest_choice_reference" <<<"$package_lf"; then
      echo "FAIL: package $(basename "$dalf") of $dar exercises Wormhole.Core.Replay:ConsumeDigest" >&2
      dar_status=1
    fi
  done
  if ((dar_status == 0)); then
    echo "ok: no package of $dar (${#dalfs[@]} DALFs) exercises Wormhole.Core.Replay:ConsumeDigest"
  else
    status=1
  fi
done
exit "$status"
