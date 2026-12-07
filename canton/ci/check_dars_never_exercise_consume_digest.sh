#!/usr/bin/env bash
# Fails when any package of a DAR exercises the wormhole-core choice
# Wormhole.Core.Replay:ConsumeDigest, directly or through a core definition
# that reaches the exercise. The scan covers the main package and every
# dependency package in the DAR.
#
# SECURITY: NTT and genesis choices hold guardianGovernance authority. A
# ConsumeDigest from one of them grows the guardianGovernance active contract
# set and skips the VAA check and the claim fee (core Replay.daml, GROWTH).
# Daml-LF exposes every core definition to other packages, so a core helper
# such as Wormhole.Core.State:consumeGovernanceDigest is as dangerous as the
# record.
#
# The script computes, from the core package in each DAR, every top-level core
# definition that reaches `exercise @Wormhole.Core.Replay:ReplayNode
# ConsumeDigest`, transitively. A package-id-qualified reference to one of them
# or to the ConsumeDigest record fails the DAR. Core refers to its own
# definitions unqualified, so the core package passes. Template choices of core
# are its API and stay allowed.
#
# Usage: check_dars_never_exercise_consume_digest.sh <dar>...
# Exit 0: no DAR exercises ConsumeDigest. Exit 1: at least one does. Exit 2: usage or input error.
set -euo pipefail

readonly consume_digest_choice_reference=':Wormhole\.Core\.Replay:ConsumeDigest'
readonly core_state_reference=':Wormhole\.Core\.State:'
readonly core_package_metadata='^metadata wormhole-core-'
readonly max_dalfs_per_dar=512
readonly max_reachability_rounds=4096
# Known core helpers that reach the exercise. The computed set must contain
# each; a miss means the inspect format changed and the computation is broken.
readonly known_consuming_core_helpers=(
  'Wormhole.Core.State:consumeGovernanceDigest'
  'Wormhole.Core.State:createGovernanceOutcome'
)

# Prints Module:name of each top-level def of a core inspect output that
# reaches the ConsumeDigest exercise. Seed: a def whose body, with whitespace
# runs and line breaks folded to one space, holds the exercise. Exit 3 when no
# fixpoint within the bound.
# shellcheck disable=SC2016 # awk program, no shell expansion
readonly consuming_core_definitions_awk='
/^module / { module = $2; current = ""; next }
/^def / { current = module ":" $2; definitions[current] = 1; next }
/^[^ ]/ { current = ""; next }
current != "" {
  body[current] = body[current] " " $0
  line = $0
  while (match(line, /Wormhole\.Core\.[A-Za-z0-9_.]+:[A-Za-z0-9_$\047]+(\(\))?/)) {
    references[current, ++reference_count[current]] = substr(line, RSTART, RLENGTH)
    line = substr(line, RSTART + RLENGTH)
  }
}
END {
  for (definition in body) {
    folded = body[definition]
    gsub(/[ \t]+/, " ", folded)
    if (index(folded, "exercise @Wormhole.Core.Replay:ReplayNode ConsumeDigest ") > 0) reaching[definition] = 1
  }
  grew = 1
  for (round = 1; round <= max_rounds && grew; round++) {
    grew = 0
    for (definition in definitions) {
      if (definition in reaching) continue
      for (i = 1; i <= reference_count[definition]; i++)
        if (references[definition, i] in reaching) { reaching[definition] = 1; grew = 1; break }
    }
  }
  if (grew) exit 3
  for (definition in reaching) print definition
}'

input_error() {
  echo "error: $*" >&2
  exit 2
}

# Last lines of a tool's stderr, on one line, for an input_error message.
stderr_tail() {
  tail -n 5 "$1" | tr '\n' ' '
}

if (($# == 0)); then
  echo "usage: $0 <dar>..." >&2
  exit 2
fi

work_root="$(mktemp -d)"
trap 'rm -rf "$work_root"' EXIT

# Prints the DALF paths of the Dalfs: entry of a DAR manifest, one per line, sorted.
manifest_dalfs() {
  local manifest="$1"
  awk '
    /^ / { logical[count] = logical[count] substr($0, 2); next }
    { logical[++count] = $0 }
    END {
      for (i = 1; i <= count; i++)
        if (logical[i] ~ /^Dalfs: /) {
          entries = substr(logical[i], 8)
          n = split(entries, dalfs, ", ")
          for (j = 1; j <= n; j++) print dalfs[j]
        }
    }' "$manifest" | sort
}

status=0
dar_index=0
for dar in "$@"; do
  [[ -f "$dar" ]] || input_error "no DAR at $dar"
  dar_index=$((dar_index + 1))
  dar_work="$work_root/$dar_index"
  mkdir -p "$dar_work/dalfs" "$dar_work/lf"

  unzip -Z1 "$dar" >"$dar_work/entries" 2>"$dar_work/stderr" || input_error "unzip cannot list $dar: $(stderr_tail "$dar_work/stderr")"
  grep -E '\.dalf$' "$dar_work/entries" | sort >"$dar_work/archive_dalfs" || true
  dalf_count="$(wc -l <"$dar_work/archive_dalfs" | tr -d ' ')"
  ((dalf_count > 0)) || input_error "$dar holds no DALF"
  ((dalf_count <= max_dalfs_per_dar)) || input_error "$dar holds $dalf_count DALFs, above the limit $max_dalfs_per_dar"

  unzip -p "$dar" META-INF/MANIFEST.MF >"$dar_work/manifest" 2>"$dar_work/stderr" || input_error "unzip cannot read the manifest of $dar: $(stderr_tail "$dar_work/stderr")"
  manifest_dalfs "$dar_work/manifest" >"$dar_work/manifest_dalfs"
  cmp -s "$dar_work/archive_dalfs" "$dar_work/manifest_dalfs" ||
    input_error "$dar holds $dalf_count DALFs, its manifest lists $(wc -l <"$dar_work/manifest_dalfs" | tr -d ' '), or the paths differ"

  main_package_lf="$(dpm damlc inspect "$dar" 2>"$dar_work/stderr")" || input_error "damlc inspect fails on $dar: $(stderr_tail "$dar_work/stderr")"
  grep -q "$core_state_reference" <<<"$main_package_lf" || input_error "the main package of $dar references no wormhole-core template"

  unzip -q "$dar" '*.dalf' -d "$dar_work/dalfs" 2>"$dar_work/stderr" || input_error "unzip cannot extract the DALFs of $dar: $(stderr_tail "$dar_work/stderr")"
  dalfs=()
  while IFS= read -r -d '' dalf; do
    dalfs+=("$dalf")
  done < <(find "$dar_work/dalfs" -type f -name '*.dalf' -print0)
  ((${#dalfs[@]} == dalf_count)) || input_error "$dar extracts ${#dalfs[@]} DALFs, its listing has $dalf_count"

  core_lf_files=()
  dalf_index=0
  for dalf in "${dalfs[@]}"; do
    dalf_index=$((dalf_index + 1))
    lf_file="$dar_work/lf/$dalf_index"
    dpm damlc inspect "$dalf" >"$lf_file" 2>"$dar_work/stderr" || input_error "damlc inspect fails on package $(basename "$dalf") of $dar: $(stderr_tail "$dar_work/stderr")"
    if grep -q "$core_package_metadata" "$lf_file"; then
      core_lf_files+=("$lf_file")
    fi
  done
  ((${#core_lf_files[@]} == 1)) || input_error "$dar holds ${#core_lf_files[@]} wormhole-core packages, expected 1"

  awk -v max_rounds="$max_reachability_rounds" "$consuming_core_definitions_awk" "${core_lf_files[0]}" |
    sort >"$dar_work/consuming_core_definitions" ||
    input_error "the core reachability computation for $dar ends without a fixpoint"
  for helper in "${known_consuming_core_helpers[@]}"; do
    grep -qxF "$helper" "$dar_work/consuming_core_definitions" ||
      input_error "the computed core definitions of $dar lack $helper; check the damlc inspect format"
  done
  sed 's/^/:/' "$dar_work/consuming_core_definitions" >"$dar_work/forbidden_references"

  dar_status=0
  dalf_index=0
  for dalf in "${dalfs[@]}"; do
    dalf_index=$((dalf_index + 1))
    lf_file="$dar_work/lf/$dalf_index"
    if grep -q "$consume_digest_choice_reference" "$lf_file"; then
      echo "FAIL: package $(basename "$dalf") of $dar exercises Wormhole.Core.Replay:ConsumeDigest" >&2
      dar_status=1
    fi
    if forbidden="$(grep -oF -f "$dar_work/forbidden_references" "$lf_file" | sort -u | tr '\n' ' ')" && [[ -n "$forbidden" ]]; then
      echo "FAIL: package $(basename "$dalf") of $dar references core definitions that exercise ConsumeDigest: $forbidden" >&2
      dar_status=1
    fi
  done
  if ((dar_status == 0)); then
    echo "ok: no package of $dar ($dalf_count DALFs) exercises Wormhole.Core.Replay:ConsumeDigest ($(wc -l <"$dar_work/consuming_core_definitions" | tr -d ' ') core definitions checked)"
  else
    status=1
  fi
done
exit "$status"
