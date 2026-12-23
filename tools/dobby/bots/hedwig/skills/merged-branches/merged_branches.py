"""Find remote branches whose work is already merged, per repository. Read-only."""
import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

KEEP_NAMES = {"main", "master", "develop", "dev", "gh-pages", "release", "staging", "production"}


def gh_api(path, paginate=False):
    cmd = ["gh", "api", path] + (["--paginate", "--jq", ".[] | tojson"] if paginate else [])
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        return None, result.stderr.strip()[:200]
    if paginate:
        return [json.loads(line) for line in result.stdout.splitlines() if line.strip()], None
    return json.loads(result.stdout or "null"), None


def classify(repo, default_branch, branch):
    name, sha = branch["name"], branch["commit"]["sha"]
    if branch.get("protected") or name == default_branch or name in KEEP_NAMES or name.startswith("release"):
        return None
    owner = repo.split("/")[0]
    prs, error = gh_api(f"repos/{repo}/pulls?state=all&head={owner}:{name}&per_page=20")
    if error:
        return {"repo": repo, "branch": name, "verdict": "error", "why": error}
    if any(pr["state"] == "open" for pr in prs):
        return None
    merged = [pr for pr in prs if pr.get("merged_at")]
    if merged and merged[0]["head"]["sha"] == sha:
        pr = merged[0]
        return {"repo": repo, "branch": name, "verdict": "merged-pr", "pr": pr["number"], "merged_at": pr["merged_at"][:10]}
    compare, error = gh_api(f"repos/{repo}/compare/{default_branch}...{sha}")
    if error:
        return {"repo": repo, "branch": name, "verdict": "error", "why": error}
    if compare["ahead_by"] == 0:
        return {"repo": repo, "branch": name, "verdict": "contained", "behind": compare["behind_by"]}
    if merged:
        return {"repo": repo, "branch": name, "verdict": "pushed-after-merge", "pr": merged[0]["number"], "ahead": compare["ahead_by"]}
    return None


def scan(repo):
    meta, error = gh_api(f"repos/{repo}")
    if error:
        return [{"repo": repo, "verdict": "error", "why": error}]
    if meta.get("archived"):
        return []
    branches, error = gh_api(f"repos/{repo}/branches?per_page=100", paginate=True)
    if error:
        return [{"repo": repo, "verdict": "error", "why": error}]
    findings = [classify(repo, meta["default_branch"], branch) for branch in branches]
    return [finding for finding in findings if finding]


repos = [line.strip() for line in open(sys.argv[1]) if line.strip()]
with ThreadPoolExecutor(max_workers=6) as pool:
    for findings in pool.map(scan, repos):
        for finding in findings:
            print(json.dumps(finding))
