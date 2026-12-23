#!/usr/bin/env bash
# Collects open security alerts and CODEOWNERS files into one work folder.
# Usage: collect-alerts.sh <work-dir> [org ...]   (default orgs: Miragon miragon-trainings bpm-crafters)
# Writes <work-dir>/alerts.jsonl (one alert per line, never a secret value) and <work-dir>/codeowners/<org>__<repo>.
# Adapted from the ad-hoc run of 2026-12-16/17 that found 150 alerts in the owner's repos.
set -euo pipefail
work_dir=${1:?work dir}; shift
orgs=${*:-Miragon miragon-trainings bpm-crafters}
mkdir -p "$work_dir/codeowners"
alerts="$work_dir/alerts.jsonl"; : > "$alerts"

for org in $orgs; do
  gh api --paginate "orgs/$org/dependabot/alerts?state=open&per_page=100" --jq '.[] | {repo: .repository.full_name, type: "dependabot", sev: .security_advisory.severity, path: .dependency.manifest_path, subject: .dependency.package.name, relationship: .dependency.relationship, fix: .security_vulnerability.first_patched_version.identifier, title: .security_advisory.summary, url: .html_url, created: .created_at}' >> "$alerts" \
    || echo "no access: $org dependabot" >&2
  gh api --paginate "orgs/$org/code-scanning/alerts?state=open&per_page=100" --jq '.[] | {repo: .repository.full_name, type: "code-scanning", sev: (.rule.security_severity_level // .rule.severity), path: .most_recent_instance.location.path, line: .most_recent_instance.location.start_line, subject: .rule.id, title: .rule.description, url: .html_url, created: .created_at}' >> "$alerts" \
    || echo "no access: $org code-scanning" >&2
  # Secret alerts: type and location only, never .secret
  gh api --paginate "orgs/$org/secret-scanning/alerts?state=open&per_page=100" --jq '.[] | {repo: .repository.full_name, type: "secret", sev: "critical", number: .number, subject: .secret_type_display_name, title: .secret_type, url: .html_url, created: .created_at}' \
    | while read -r alert; do
        repo=$(jq -r .repo <<<"$alert"); number=$(jq -r .number <<<"$alert")
        path=$(gh api "repos/$repo/secret-scanning/alerts/$number/locations" --jq '[.[] | .details.path // empty][0] // ""' 2>/dev/null || true)
        jq -c --arg path "$path" '. + {path: $path}' <<<"$alert"
      done >> "$alerts" \
    || echo "no access: $org secret-scanning" >&2
done

for repo in $(jq -r .repo "$alerts" | sort -u); do
  target="$work_dir/codeowners/${repo/\//__}"
  for candidate in .github/CODEOWNERS CODEOWNERS docs/CODEOWNERS; do
    if gh api "repos/$repo/contents/$candidate" --jq .content 2>/dev/null | base64 -d > "$target" 2>/dev/null && [ -s "$target" ]; then continue 2; fi
  done
  rm -f "$target"
done

echo "alerts: $(wc -l < "$alerts"), repos with CODEOWNERS: $(ls "$work_dir/codeowners" | wc -l | tr -d ' ')"
