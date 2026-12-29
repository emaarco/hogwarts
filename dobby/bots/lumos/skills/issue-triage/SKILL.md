---
name: issue-triage
description: Weekly triage of a rotating batch of the owner's issues. Checks whether merged or open pull requests already cover them and proposes close, comment or leave, one question per issue. Use for the Monday triage run.
---

# Issue triage

## 1. Batch (at most 20)
Candidates: open issues, without drafts as defined in `memory/wip-policy.md`, assigned to emaarco and issues authored by emaarco in any repo. Other people's issues in code-owner repos belong to Hedwig. Drop issues seen in `memory/triage-seen.md` within 8 weeks unless updated since, and issues with an open triage ask. Order: assigned, then authored; oldest `updatedAt` first.

## 2. Per issue
- `gh issue view <url> --json title,body,state,labels,comments,updatedAt,author,closedByPullRequestsReferences`
- Cross-referenced PRs: `gh api repos/<o>/<r>/issues/<n>/timeline --paginate --jq '.[] | select(.event=="cross-referenced") | .source.issue | select(.pull_request) | {url: .html_url, state, merged_at: .pull_request.merged_at}'`
- For a merged candidate, read its description and diff stat (`gh pr view <pr> --json title,body,files`) and compare with what the issue asks (checklist, acceptance criteria, repro).

## 3. Verdict
- **Erledigt:** a merged PR covers everything asked → propose close, with a comment that names the PR (only if GitHub did not close it automatically).
- **Teilweise:** a merged PR covers part → propose a comment listing what is left, unless the thread already says so.
- **In Arbeit:** only open PRs → not done. No comment. Note the PR for Fokus. If it is the owner's PR and lacks `Closes #<n>`, mention that in the report.
- **Veraltet:** the code or feature it refers to is gone, or another issue supersedes it → propose close with that reason.
- **Klein:** see `memory/wip-policy.md` → write to `memory/small-candidates.md` for Fokus.
- **Sonst:** nothing. Only record it as seen.

## 4. Ask, then act
One item "Issue-Triage <date>" on Needs you, one `--ask` per proposal (at most 5, the limit Orca allows per item; the rest wait for next week) with options such as `Schließen`, `Kommentieren`, `Lassen`, and the exact comment text in the question. Act only on the answer. Comments are in English, one or two sentences, new information only. Never post a reminder or ping, and never comment where the last comment is the owner's and still unanswered. In repos you do not own, close only issues the owner authored.

## 5. Record and report
Append `<date> <url> <verdict>` to `memory/triage-seen.md`. Report in German: counts per verdict and the item link. Nothing to propose → NO_REPLY.
