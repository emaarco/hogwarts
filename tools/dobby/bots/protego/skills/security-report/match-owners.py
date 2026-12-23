"""Assigns each alert to its code owners: the last matching CODEOWNERS rule wins.

Usage: python3 -I match-owners.py <work-dir> <owner-handle> [<owner-handle> ...]
Reads <work-dir>/alerts.jsonl and <work-dir>/codeowners/, writes <work-dir>/mine.json
(alerts owned by the given handles, by repo) and <work-dir>/others.json (owner handle -> alert count).
Adapted from the prototype match.py of 2026-12-16.
"""
import collections
import fnmatch
import json
import pathlib
import sys

work_dir = pathlib.Path(sys.argv[1])
my_handles = {handle.lower() for handle in sys.argv[2:]}


def codeowner_rules(repo):
    file = work_dir / "codeowners" / repo.replace("/", "__")
    if not file.exists():
        return None
    rules = []
    for line in file.read_text().splitlines():
        fields = line.split("#")[0].split()
        if fields:
            rules.append((fields[0], {owner.lower() for owner in fields[1:]}))
    return rules


def pattern_matches(pattern, path):
    if pattern == "*":
        return True
    anchored = pattern.startswith("/")
    bare = pattern.lstrip("/")
    if bare.endswith("/"):
        return path.startswith(bare) if anchored else ("/" + bare) in "/" + path
    if anchored:
        return path == bare or fnmatch.fnmatch(path, bare) or path.startswith(bare + "/")
    return fnmatch.fnmatch(path.split("/")[-1], bare) or ("/" + bare) in "/" + path


def owners_of(rules, path):
    owners = set()
    for pattern, rule_owners in rules:
        if pattern_matches(pattern, path):
            owners = rule_owners
    return owners


rules_by_repo = {}
mine = collections.defaultdict(list)
others = collections.Counter()
without_codeowners = set()
for line in open(work_dir / "alerts.jsonl"):
    alert = json.loads(line)
    repo = alert["repo"]
    if repo not in rules_by_repo:
        rules_by_repo[repo] = codeowner_rules(repo)
    rules = rules_by_repo[repo]
    if rules is None:
        without_codeowners.add(repo)
        continue
    owners = owners_of(rules, alert.get("path") or "")
    if owners & my_handles:
        mine[repo].append(alert)
    for owner in owners - my_handles:
        others[owner] += 1

json.dump(mine, open(work_dir / "mine.json", "w"), indent=1)
json.dump(dict(others.most_common()), open(work_dir / "others.json", "w"), indent=1)
for repo, alerts in sorted(mine.items(), key=lambda item: -len(item[1])):
    print(repo, len(alerts), dict(collections.Counter(a["type"] for a in alerts)))
print(f"mine: {sum(map(len, mine.values()))} alerts in {len(mine)} repos; repos without CODEOWNERS: {len(without_codeowners)}")
