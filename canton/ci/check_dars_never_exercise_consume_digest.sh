#!/usr/bin/env bash
# Fails when a package of a DAR reaches a wormhole-core-bridge replay-trie operation
# that it must not reach, directly or through a core definition that reaches
# it. The scan covers the main package and every dependency package in the DAR.
#
# SECURITY: NTT and genesis choices hold guardianGovernance authority. With it,
# a package could grow a replay trie without a verified VAA or a claim fee
# (core Replay.daml, GROWTH), or mint a second root of a guardianGovernance
# trie. Daml-LF exposes every core definition to other packages, so a core
# helper such as Wormhole.Core.State:consumeGovernanceDigest is as dangerous as
# the choice record.
#
# Rules (operation: packages allowed to reach it):
#   consume: exercise of ReplayNode ConsumeDigest or GuardianGovernanceReplayNode
#     ConsumeGuardianGovernanceDigest: none.
#   create: create of GuardianGovernanceReplayNode: the allowed wormhole-core-genesis
#     package (genesis trie roots).
#   ntt-trie: exercise of CoreState VerifyAndConsumeGuardianGovernanceVAA or
#     ReplayRootRegistry ClaimGuardianGovernanceReplayRoot: the allowed ntt package.
#
# The core, allowed ntt and allowed wormhole-core-genesis packages are the main
# packages of the --core-dar, --allowed-ntt-dar and --allowed-genesis-dar DARs.
# A scanned package is one of them only when its package id and its DALF bytes
# are equal to that main package. The package name alone allows nothing; a
# package named wormhole-core-bridge-* that is not the core package fails the DAR.
#
# For each rule the script computes, from the core package in each DAR, every
# top-level core definition that reaches the operation, transitively. A
# package-id-qualified reference to one of them, to the choice record, or the
# operation itself fails the DAR. Core refers to its own definitions
# unqualified, so the core package passes. The other core template choices
# are its API and stay allowed.
#
# Usage: check_dars_never_exercise_consume_digest.sh --core-dar <dar> --allowed-ntt-dar <dar> --allowed-genesis-dar <dar> <dar>...
# Exit 0: no DAR breaks a rule. Exit 1: at least one does. Exit 2: usage or input error.
set -euo pipefail

readonly core_definition_reference=':Wormhole\.Core\.[A-Za-z]+:'
readonly core_name_metadata='^metadata wormhole-core-bridge-'
readonly package_id_line='^package [0-9a-f]{64}$'
readonly max_dalfs_per_dar=512
readonly max_reachability_rounds=4096

readonly rule_names=(consume create ntt-trie)
# Core definition bodies, whitespace folded, that perform the operation; '|' separates seeds.
readonly rule_core_seeds=(
  'exercise @Wormhole.Core.Replay:ReplayNode ConsumeDigest |exercise @Wormhole.Core.Replay:GuardianGovernanceReplayNode ConsumeGuardianGovernanceDigest '
  'create @Wormhole.Core.Replay:GuardianGovernanceReplayNode '
  'exercise @Wormhole.Core.State:CoreState VerifyAndConsumeGuardianGovernanceVAA |exercise @Wormhole.Core.State:ReplayRootRegistry ClaimGuardianGovernanceReplayRoot '
)
# Extended regular expressions over a whitespace-folded non-core package: the operation or its choice record.
readonly rule_package_patterns=(
  ':Wormhole\.Core\.Replay:(ConsumeDigest|ConsumeGuardianGovernanceDigest)([^A-Za-z0-9_$]|$)|exercise @[0-9a-f]+:Wormhole\.Core\.Replay:(ReplayNode ConsumeDigest|GuardianGovernanceReplayNode ConsumeGuardianGovernanceDigest)([^A-Za-z0-9_$]|$)'
  'create @[0-9a-f]+:Wormhole\.Core\.Replay:GuardianGovernanceReplayNode([^A-Za-z0-9_$]|$)'
  ':Wormhole\.Core\.State:(VerifyAndConsumeGuardianGovernanceVAA|ClaimGuardianGovernanceReplayRoot)([^A-Za-z0-9_$]|$)|exercise @[0-9a-f]+:Wormhole\.Core\.State:(CoreState VerifyAndConsumeGuardianGovernanceVAA|ReplayRootRegistry ClaimGuardianGovernanceReplayRoot)([^A-Za-z0-9_$]|$)'
)
# Allowed package of each rule: ntt, genesis, or empty for none.
readonly rule_allowed_package_roles=(
  ''
  'genesis'
  'ntt'
)
# Known core definitions that reach each rule's operation. The computed set must
# contain each; a miss means the inspect format changed and the computation is broken.
# shellcheck disable=SC2016 # literal Daml-LF names
readonly known_reaching_core_definitions=(
  'consume Wormhole.Core.State:consumeGovernanceDigest'
  'consume Wormhole.Core.State:createGovernanceOutcome'
  'consume Wormhole.Core.State:consumeClaimedRootDigest'
  'consume Wormhole.Core.State:consumeClaimedRootDigestAndChargeClaimFee'
  'consume Wormhole.Core.State:consumeNttGuardianGovernanceTrieDigest'
  'create Wormhole.Core.Replay:$fHasCreateGuardianGovernanceReplayNode'
  'ntt-trie Wormhole.Core.State:$fHasExerciseCoreStateVerifyAndConsumeGuardianGovernanceVAA(,)'
  'ntt-trie Wormhole.Core.State:$fHasExerciseReplayRootRegistryClaimGuardianGovernanceReplayRootContractId'
)

# Prints Module:name of each top-level def of a core inspect output that
# reaches one of the seeds. Seed: a def whose body, with whitespace runs and
# line breaks folded to one space, holds a seed. Exit 3 when no fixpoint
# within the bound.
# shellcheck disable=SC2016 # awk program, no shell expansion
readonly reaching_core_definitions_awk='
BEGIN { seed_count = split(seeds, seed_list, "|") }
/^module / { module = $2; current = ""; next }
/^def / { current = module ":" $2; definitions[current] = 1; next }
/^[^ ]/ { current = ""; next }
current != "" {
  body[current] = body[current] " " $0
  line = $0
  while (match(line, /Wormhole\.Core\.[A-Za-z0-9_.]+:[A-Za-z0-9_$\047]+(\([,]*\))?/)) {
    references[current, ++reference_count[current]] = substr(line, RSTART, RLENGTH)
    line = substr(line, RSTART + RLENGTH)
  }
}
END {
  for (definition in body) {
    folded = body[definition] " "
    gsub(/[ \t]+/, " ", folded)
    for (i = 1; i <= seed_count; i++)
      if (index(folded, seed_list[i]) > 0) reaching[definition] = 1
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

usage_error() {
  echo "error: $*" >&2
  echo "usage: $0 --core-dar <dar> --allowed-ntt-dar <dar> --allowed-genesis-dar <dar> <dar>..." >&2
  exit 2
}

core_dar=""
allowed_ntt_dar=""
allowed_genesis_dar=""
dars=()
while (($# > 0)); do
  case "$1" in
    --core-dar | --allowed-ntt-dar | --allowed-genesis-dar)
      (($# >= 2)) || usage_error "$1 needs a DAR"
      [[ -n "$2" ]] || usage_error "$1 has an empty value"
      [[ "$2" != -* ]] || usage_error "$1 needs a DAR, got the option $2"
      case "$1" in
        --core-dar)
          [[ -z "$core_dar" ]] || usage_error "$1 given twice"
          core_dar="$2"
          ;;
        --allowed-ntt-dar)
          [[ -z "$allowed_ntt_dar" ]] || usage_error "$1 given twice"
          allowed_ntt_dar="$2"
          ;;
        --allowed-genesis-dar)
          [[ -z "$allowed_genesis_dar" ]] || usage_error "$1 given twice"
          allowed_genesis_dar="$2"
          ;;
      esac
      shift 2
      ;;
    -*) usage_error "unknown option $1" ;;
    *)
      dars+=("$1")
      shift
      ;;
  esac
done
[[ -n "$core_dar" ]] || usage_error "no --core-dar"
[[ -n "$allowed_ntt_dar" ]] || usage_error "no --allowed-ntt-dar"
[[ -n "$allowed_genesis_dar" ]] || usage_error "no --allowed-genesis-dar"
((${#dars[@]} > 0)) || usage_error "no DAR to check"

work_root="$(mktemp -d)"
trap 'rm -rf "$work_root"' EXIT

# Extracts the main DALF of a pinned DAR to <work_root>/pinned/<role>.dalf and
# prints its package id. Exits 2 unless the main package is named expected_name.
pinned_main_package_id() {
  local role="$1" dar="$2" expected_name="$3"
  local work="$work_root/pinned/$role"
  mkdir -p "$work"
  [[ -f "$dar" ]] || input_error "no $role DAR at $dar"
  local dar_json main_package_id main_package_name main_dalf_path
  dar_json="$(dpm damlc inspect-dar --json "$dar" 2>"$work/stderr")" || input_error "damlc inspect-dar fails on the $role DAR $dar: $(stderr_tail "$work/stderr")"
  main_package_id="$(jq -r '.main_package_id' <<<"$dar_json")"
  [[ "$main_package_id" =~ ^[0-9a-f]{64}$ ]] || input_error "the $role DAR $dar has no main package id"
  main_package_name="$(jq -r --arg id "$main_package_id" '.packages[$id].name' <<<"$dar_json")"
  [[ "$main_package_name" == "$expected_name" ]] || input_error "the main package of the $role DAR $dar is $main_package_name, expected $expected_name"
  main_dalf_path="$(jq -r --arg id "$main_package_id" '.packages[$id].path' <<<"$dar_json")"
  unzip -p "$dar" "$main_dalf_path" >"$work_root/pinned/$role.dalf" 2>"$work/stderr" || input_error "unzip cannot extract the main DALF of the $role DAR $dar: $(stderr_tail "$work/stderr")"
  dpm damlc inspect "$work_root/pinned/$role.dalf" >"$work/main.lf" 2>"$work/stderr" || input_error "damlc inspect fails on the main DALF of the $role DAR $dar: $(stderr_tail "$work/stderr")"
  local inspected_id_line
  inspected_id_line="$(head -n 1 "$work/main.lf")"
  [[ "$inspected_id_line" == "package $main_package_id" ]] || input_error "the main DALF of the $role DAR $dar is $inspected_id_line, its manifest says $main_package_id"
  echo "$main_package_id"
}

pinned_core_package_id="$(pinned_main_package_id core "$core_dar" wormhole-core-bridge)"
pinned_ntt_package_id="$(pinned_main_package_id ntt "$allowed_ntt_dar" wormhole-ntt-manager)"
pinned_genesis_package_id="$(pinned_main_package_id genesis "$allowed_genesis_dar" wormhole-core-genesis)"
[[ "$pinned_ntt_package_id" != "$pinned_genesis_package_id" ]] || input_error "the allowed ntt and wormhole-core-genesis DARs have the same main package $pinned_ntt_package_id"
[[ "$pinned_core_package_id" != "$pinned_ntt_package_id" ]] || input_error "the core and allowed ntt DARs have the same main package $pinned_core_package_id"
[[ "$pinned_core_package_id" != "$pinned_genesis_package_id" ]] || input_error "the core and allowed wormhole-core-genesis DARs have the same main package $pinned_core_package_id"

# Prints core, ntt or genesis when the inspected DALF is that pinned main package, else nothing.
# Exits 2 when a DALF has a pinned package id but other bytes.
pinned_package_role() {
  local dalf="$1" lf_file="$2"
  local package_id role
  package_id="$(head -n 1 "$lf_file")"
  [[ "$package_id" =~ $package_id_line ]] || input_error "damlc inspect of $(basename "$dalf") starts with '$package_id', expected 'package <id>'"
  package_id="${package_id#package }"
  for role in core ntt genesis; do
    local pinned_id_variable="pinned_${role}_package_id"
    [[ "$package_id" == "${!pinned_id_variable}" ]] || continue
    cmp -s "$dalf" "$work_root/pinned/$role.dalf" || input_error "$(basename "$dalf") has the id of the pinned $role package, but other bytes"
    echo "$role"
    return 0
  done
}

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
for dar in "${dars[@]}"; do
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
  grep -qE "$core_definition_reference" <<<"$main_package_lf" || input_error "the main package of $dar references no wormhole-core-bridge definition"

  unzip -q "$dar" '*.dalf' -d "$dar_work/dalfs" 2>"$dar_work/stderr" || input_error "unzip cannot extract the DALFs of $dar: $(stderr_tail "$dar_work/stderr")"
  dalfs=()
  while IFS= read -r -d '' dalf; do
    dalfs+=("$dalf")
  done < <(find "$dar_work/dalfs" -type f -name '*.dalf' -print0)
  ((${#dalfs[@]} == dalf_count)) || input_error "$dar extracts ${#dalfs[@]} DALFs, its listing has $dalf_count"

  core_lf_files=()
  dalf_roles=()
  dalf_index=0
  for dalf in "${dalfs[@]}"; do
    dalf_index=$((dalf_index + 1))
    lf_file="$dar_work/lf/$dalf_index"
    dpm damlc inspect "$dalf" >"$lf_file" 2>"$dar_work/stderr" || input_error "damlc inspect fails on package $(basename "$dalf") of $dar: $(stderr_tail "$dar_work/stderr")"
    dalf_role="$(pinned_package_role "$dalf" "$lf_file")"
    dalf_roles+=("$dalf_role")
    if [[ "$dalf_role" == core ]]; then
      core_lf_files+=("$lf_file")
    elif grep -q "$core_name_metadata" "$lf_file"; then
      input_error "package $(basename "$dalf") of $dar is named wormhole-core-bridge-* but is not the core package $pinned_core_package_id"
    fi
  done
  ((${#core_lf_files[@]} == 1)) || input_error "$dar holds ${#core_lf_files[@]} copies of the core package $pinned_core_package_id, expected 1"

  for rule_index in "${!rule_names[@]}"; do
    rule="${rule_names[rule_index]}"
    awk -v max_rounds="$max_reachability_rounds" -v seeds="${rule_core_seeds[rule_index]}" "$reaching_core_definitions_awk" "${core_lf_files[0]}" |
      sort >"$dar_work/reaching_core_definitions.$rule" ||
      input_error "the $rule reachability computation for $dar ends without a fixpoint"
    sed 's/^/:/' "$dar_work/reaching_core_definitions.$rule" >"$dar_work/forbidden_references.$rule"
  done
  for known_definition in "${known_reaching_core_definitions[@]}"; do
    rule="${known_definition%% *}"
    grep -qxF "${known_definition#* }" "$dar_work/reaching_core_definitions.$rule" ||
      input_error "the computed $rule core definitions of $dar lack ${known_definition#* }; check the damlc inspect format"
  done

  dar_status=0
  dalf_index=0
  for dalf in "${dalfs[@]}"; do
    dalf_index=$((dalf_index + 1))
    lf_file="$dar_work/lf/$dalf_index"
    dalf_role="${dalf_roles[dalf_index - 1]}"
    [[ "$dalf_role" == core ]] && continue
    tr -s '[:space:]' ' ' <"$lf_file" >"$lf_file.folded"
    for rule_index in "${!rule_names[@]}"; do
      rule="${rule_names[rule_index]}"
      allowed_role="${rule_allowed_package_roles[rule_index]}"
      if [[ -n "$allowed_role" && "$allowed_role" == "$dalf_role" ]]; then
        continue
      fi
      if grep -qE "${rule_package_patterns[rule_index]}" "$lf_file.folded"; then
        echo "FAIL: package $(basename "$dalf") of $dar reaches the $rule operation" >&2
        dar_status=1
      fi
      if forbidden="$(grep -oF -f "$dar_work/forbidden_references.$rule" "$lf_file" | sort -u | tr '\n' ' ')" && [[ -n "$forbidden" ]]; then
        echo "FAIL: package $(basename "$dalf") of $dar references core definitions that reach the $rule operation: $forbidden" >&2
        dar_status=1
      fi
    done
  done
  if ((dar_status == 0)); then
    echo "ok: no package of $dar ($dalf_count DALFs) breaks a rule ($(cat "$dar_work"/reaching_core_definitions.* | wc -l | tr -d ' ') core definitions checked; core $pinned_core_package_id, allowed ntt $pinned_ntt_package_id, wormhole-core-genesis $pinned_genesis_package_id)"
  else
    status=1
  fi
done
exit "$status"
