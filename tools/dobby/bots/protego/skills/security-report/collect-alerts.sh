#!/usr/bin/env bash
# Collects open security alerts and CODEOWNERS files into one work folder.
# Usage: collect-alerts.sh <work-dir> [org ...]   (default orgs: Miragon miragon-trainings bpm-crafters)
# Writes <work-dir>/alerts.jsonl (one alert per line, never a secret value) and <work-dir>/codeowners/<org>__<repo>.
# Requests run in parallel, each with a time limit and three attempts: one hung request blocked a whole run on 2026-12-24.
# Prints "no access: ..." for refused requests and "FAILED: ..." (exit 1) when the result is incomplete.
set -uo pipefail

gh_limited() {
  local seconds=$1 attempt error; shift
  error=$(mktemp)
  for attempt in 1 2 3; do
    if perl -e 'alarm shift; exec @ARGV' "$seconds" gh api "$@" 2> "$error"; then rm -f "$error"; return 0; fi
    if grep -qE 'HTTP 40[34]' "$error" && ! grep -qi 'rate limit' "$error"; then rm -f "$error"; return 4; fi
    sleep 2
  done
  rm -f "$error"; return 1
}

collect_alerts() {
  local org=$1 kind=$2 out="$work_dir/parts/$1.$2" filter status
  case $kind in
    dependabot) filter='.[] | {repo: .repository.full_name, type: "dependabot", sev: .security_advisory.severity, path: .dependency.manifest_path, subject: .dependency.package.name, relationship: .dependency.relationship, fix: .security_vulnerability.first_patched_version.identifier, title: .security_advisory.summary, url: .html_url, created: .created_at}' ;;
    code-scanning) filter='.[] | {repo: .repository.full_name, type: "code-scanning", sev: (.rule.security_severity_level // .rule.severity), path: .most_recent_instance.location.path, line: .most_recent_instance.location.start_line, subject: .rule.id, title: .rule.description, url: .html_url, created: .created_at}' ;;
    # Secret alerts: type and location only, never .secret
    secret-scanning) filter='.[] | {repo: .repository.full_name, type: "secret", sev: "critical", number: .number, subject: .secret_type_display_name, title: .secret_type, url: .html_url, created: .created_at}' ;;
  esac
  # A temporary file per attempt series keeps a broken download out of the result.
  local attempt
  for attempt in 1 2; do
    gh_limited 150 --paginate "orgs/$org/$kind/alerts?state=open&per_page=100" --jq "$filter" > "$out.tmp"; status=$?
    [ $status -eq 0 ] && break; [ $status -eq 4 ] && break
  done
  sort -u "$out.tmp" > "$out.unique"; rm -f "$out.tmp"
  if [ $status -eq 4 ]; then echo "no access: $org $kind"; rm -f "$out.unique"; return; fi
  if [ $status -ne 0 ]; then echo "FAILED: $org $kind"; rm -f "$out.unique"; return; fi
  if [ "$kind" = secret-scanning ]; then
    while read -r alert; do
      local repo number path
      repo=$(jq -r .repo <<<"$alert"); number=$(jq -r .number <<<"$alert")
      path=$(gh_limited 20 "repos/$repo/secret-scanning/alerts/$number/locations" --jq '[.[] | .details.path // empty][0] // ""' || true)
      jq -c --arg path "$path" '. + {path: $path}' <<<"$alert"
    done < "$out.unique" > "$out.jsonl"
    rm -f "$out.unique"
  else
    mv "$out.unique" "$out.jsonl"
  fi
}

fetch_codeowners() {
  local repo=$1 target="$work_dir/codeowners/${1/\//__}" candidate status
  for candidate in .github/CODEOWNERS CODEOWNERS docs/CODEOWNERS; do
    gh_limited 20 "repos/$repo/contents/$candidate" --jq .content > "$target.b64"; status=$?
    if [ $status -eq 1 ]; then echo "FAILED: $repo $candidate"; rm -f "$target.b64"; return; fi
    if [ $status -eq 0 ]; then base64 -d < "$target.b64" > "$target"; rm -f "$target.b64"; [ -s "$target" ] && return; fi
    rm -f "$target" "$target.b64"
  done
}

if [ "${1:-}" = --codeowners ]; then work_dir=$2; fetch_codeowners "$3"; exit 0; fi

work_dir=${1:?work dir}; shift
orgs=${*:-Miragon miragon-trainings bpm-crafters}
rm -rf "$work_dir/parts" "$work_dir/codeowners"; mkdir -p "$work_dir/parts" "$work_dir/codeowners"
alerts="$work_dir/alerts.jsonl"; log="$work_dir/problems.log"; : > "$log"

for org in $orgs; do
  for kind in dependabot code-scanning secret-scanning; do collect_alerts "$org" "$kind" >> "$log" & done
done
wait
cat "$work_dir"/parts/*.jsonl > "$alerts"

jq -r .repo "$alerts" | sort -u | xargs -P 6 -n 1 bash "$0" --codeowners "$work_dir" >> "$log"

echo "alerts: $(wc -l < "$alerts"), repos with CODEOWNERS: $(ls "$work_dir/codeowners" | wc -l | tr -d ' ')"
cat "$log"
! grep -q '^FAILED' "$log"
