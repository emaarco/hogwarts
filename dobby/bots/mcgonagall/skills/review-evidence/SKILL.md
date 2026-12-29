---
name: review-evidence
description: Prepares pull requests that people sent to the owner for review. Tries out visible and functional changes in an own workspace and posts one compact comment with at most two images. Use for the weekday review preparation run or when the owner names a pull request.
---

# Review evidence

## 1. Find
`gh search prs --review-requested @me --state open --limit 100 --json url,title,author,isDraft,updatedAt`. Drop drafts, authors whose login ends in `[bot]` (do not trust `is_bot`, it is wrong for some apps) and the owner's own PRs. Drop PRs already in `memory/state/seen.json` (url, head SHA, result), unless the owner was asked for review again after the last entry and the head SHA changed. Skip PRs another bot has an open item for.

## 2. Sort
Read title, body, comments and diff (`gh pr view`, `gh pr diff`). Pick one:
- **Visible:** slides, styles, components, pages, diagrams, images.
- **Functional:** behaviour a user or caller can observe: endpoint, CLI, process, form.
- **Neither:** text, configuration, pure refactoring, tests. No trial and no comment, only the line in the report.
- **Already covered:** the PR has images or a verification that matches the current change. No comment.

## 3. Try it out
- The head branch must be in the same repository. A fork: ask the owner before running anything.
- One item per PR with its link, one worker in a new workspace (`--worktree new-child`), at most two at once. The worker checks out the PR head, pushes nothing, and uses no production credentials.
- **Visible:** use the PR's deploy preview if it shows the change, else start the app or deck as the repository's docs say. Take the same screen on the base branch and on the PR branch. Pick the one or two screens that show the change best; for many changed slides, the most changed ones, and name the rest.
- **Functional:** run the one main path the PR describes, plus one edge case if it is cheap. Note command and result. An image only when it shows more than a sentence.
- It does not start within 15 minutes of work: stop and report why. Do not repair the PR.
- Open every image before using it: right screen, no secrets, no customer data, no personal data.

## 4. Comment
Follow the comment format of the `miragon-github:write-pr-description` skill (`references/verification-comment.md`), shorter: English, at most five sentences, at most two images, last line says what was not checked. Start with `## Verification` and the sentence "Automated pre-check for the review, not a review." State only what was really tried.

```bash
gh pr comment <url> --body-file comment.md --attach ./before.png --attach ./after.png
```

- Private repository: post. Public repository (`gh repo view <repo> --json visibility`): put text and images on the item and ask first.
- Something looks broken: do not post. Put the finding on the item for the owner with `--ask 'An den PR schreiben?' --option 'Ja' --option 'Mache ich selbst' --option 'Ignorieren'`.
- Before posting, check that the head SHA is still the one you tried. If not, try again.

## 5. Tell the owner
Missing information you cannot prove yourself (why the change is made, linked issue) goes into the report, never as a guess into the comment. Record the PR in `memory/state/seen.json`, close the item, remove the workspace.

Report in German, one line per PR: `<link> · sichtbar · Kommentar mit 2 Bildern · auffällig: … · es fehlt: …`. Nothing new: NO_REPLY.
