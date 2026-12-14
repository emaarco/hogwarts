---
name: sync-bots
description: Bring the approved Orca bots into tools/dobby of the public repo emaarco/hogwarts through one squash-merged pull request, and ask the owner about new bots first. Use when the scheduled sync wakes you or the owner answers whether a bot may be synced.
---

# Sync bots

Work in `~/orca/dobby-sync`, a clone of emaarco/hogwarts used only for this sync (never the owner's checkout `~/orca/emaarco/hogwarts`). The tool is `tools/dobby/bin/dobby.mjs`. **emaarco/hogwarts is public**: whatever is committed there is world-readable.

## 1. New bots first

```bash
cd ~/orca/dobby-sync && node tools/dobby/bin/dobby.mjs pending
```

For each slug it prints (a bot on neither the approved nor the local declined list):
- An open item "Bot öffentlich syncen: <Name>?" already exists (`orca bot item list`) → leave it, nothing to do for this bot.
- Otherwise read the bot's files in `~/.orca/bots/<slug>/` (SOUL.md, MEMORY.md, memory/*.md, skills/, its automation prompts) and note anything customer-specific or personal (customer names, hosts, ticket keys, colleagues' handles). Add an item titled "Bot öffentlich syncen: <Name>?" and set it to Needs you with that finding in --comment and `--ask 'Darf <Name> öffentlich nach emaarco/hogwarts?' --option 'Ja' --option 'Nein, nur lokal'`. Never write the slug of a pending or declined bot into the repo, a commit, a PR or MEMORY.md.

When the owner answers on such an item: Ja → `node tools/dobby/bin/dobby.mjs approve <slug>` (it lands with the next sync PR); Nein → `node tools/dobby/bin/dobby.mjs decline <slug>` (local only). Then close the item.

## 2. Start from the right branch

```bash
git fetch --prune
gh pr list -R emaarco/hogwarts --state open --search "head:dobby/sync-" --json number,headRefName,url
```

- An open sync PR exists (a merge was blocked earlier): `git switch -C <headRefName> origin/<headRefName>`.
- Otherwise: `git switch main && git reset --hard origin/main && git switch -c dobby/sync-$(date +%Y%m%d-%H%M)`.

`reset --hard` is safe here: this clone holds no other work, and `tools/dobby/bots/` is regenerated from `~/.orca/bots` in the next step.

## 3. Export and review

```bash
node tools/dobby/bin/dobby.mjs export && tools/accio-brew/bin/accio-brew dump ~/orca/dobby-sync && git status --porcelain
```

- Empty → `git switch main`, delete the new branch, stop (NO_REPLY unless step 1 asked something).
- Read the whole `git diff` and every new file. Stop without committing and report when a line looks like a secret (token, key, password, auth header, URL with credentials), names a customer (name, host, ticket key), names a colleague's handle, or a whole bot folder disappears. Ask the bot that owns the text to reword it rather than editing the export.
- Only `tools/dobby/bots/`, `tools/dobby/synced-bots.json` and `tools/accio-brew/brewfiles/hosts/` may change. A Brewfile package that names a customer or employer-internal tool goes on the local exclude list `~/.config/accio-brew/exclude` (one name per line), then dump again. Anything else in the diff → stop and report.

## 4. Commit, push, pull request

- One Conventional Commit with type `chore` and scope `dobby`, e.g. `chore(dobby): sync ci-failures flaky-check notes`; several bots → `chore(dobby): sync bots`.
- `git add tools/dobby tools/accio-brew/brewfiles/hosts && git commit -m "<message>" && git push -u origin HEAD`
- No open PR yet: `gh pr create -R emaarco/hogwarts --base main --title "<commit subject>" --body "<one line per changed bot: what changed>"`

## 5. Squash-merge

Wait for the checks (`gh pr checks <number> -R emaarco/hogwarts --watch`), then `gh pr merge <number> -R emaarco/hogwarts --squash --delete-branch`.

If the merge is blocked (rules, checks, review), leave the PR open and report it with the reason; the next run continues on its branch.

## 6. Back to main

`git switch main && git pull --ff-only && git branch -D <branch>` once merged, so the next precheck compares against the merged state.

## 7. Report

In German: the PR link, merged or not, one line per changed bot, and any bot now waiting for the owner's decision.
