---
name: sync-bots
description: Bring the approved Orca bots into dobby of the public repo emaarco/hogwarts through one squash-merged pull request, and ask the owner about new bots first. Use when the scheduled sync wakes you or the owner answers whether a bot may be synced.
---

# Sync bots

Work in `~/orca/dobby-sync`, a clone of emaarco/hogwarts used only for this sync (never the owner's checkout `~/orca/emaarco/hogwarts`). The tool is `dobby/bin/dobby.mjs`. **emaarco/hogwarts is public**: whatever is committed there is world-readable.

## 1. New bots first

```bash
cd ~/orca/dobby-sync && node dobby/bin/dobby.mjs pending
```

For each slug it prints (a bot on neither the approved nor the local declined list):
- An open item "Bot öffentlich syncen: <Name>?" already exists (`orca bot item list`) → leave it, nothing to do for this bot.
- Otherwise read the bot's files in `~/.orca/bots/<slug>/` (SOUL.md, MEMORY.md, memory/*.md, skills/, its automation prompts) and note anything customer-specific or personal (customer names, hosts, ticket keys, colleagues' handles). Add an item titled "Bot öffentlich syncen: <Name>?" and set it to Needs you with that finding in --comment and `--ask 'Darf <Name> öffentlich nach emaarco/hogwarts?' --option 'Ja' --option 'Nein, nur lokal'`. Never write the slug of a pending or declined bot into the repo, a commit, a PR or MEMORY.md.

When the owner answers on such an item: Ja → `node dobby/bin/dobby.mjs approve <slug>` (it lands with the next sync PR); Nein → `node dobby/bin/dobby.mjs decline <slug>` (local only). Then close the item.

## 2. Start from the right branch

```bash
git fetch --prune
gh pr list -R emaarco/hogwarts --state open --search "head:dobby/sync-" --json number,headRefName,url
```

- An open sync PR exists (a merge was blocked earlier): `git switch -C <headRefName> origin/<headRefName>`.
- Otherwise: `git switch main && git reset --hard origin/main && git switch -c dobby/sync-$(date +%Y%m%d-%H%M)`.

`reset --hard` is safe here: this clone holds no other work, and `dobby/bots/` is regenerated from `~/.orca/bots` in the next step.

## 3. Export and review

```bash
node dobby/bin/dobby.mjs export && accio-brew/bin/accio-brew dump ~/orca/dobby-sync && node geminio/bin/geminio.mjs dump && git status --porcelain
```

- Empty → `git switch main`, delete the new branch, stop (NO_REPLY unless step 1 asked something).
- Read the whole `git diff` and every new file. Stop without committing and report when a line looks like a secret (token, key, password, auth header, URL with credentials), names a customer (name, host, ticket key), names a colleague's handle, or a whole bot folder disappears. Ask the bot that owns the text to reword it rather than editing the export.
- `geminio dump` names marketplaces that are not shared. Never run `geminio share` and never write those names into the repo, a commit, a PR or MEMORY.md; the owner decides that.
- Only `dobby/bots/`, `dobby/synced-bots.json`, `accio-brew/brewfiles/hosts/` and `geminio/skills.json` may change. A Brewfile package that names a customer or employer-internal tool goes on the local exclude list `~/.config/accio-brew/exclude` (one name per line), then dump again. Anything else in the diff → stop and report.

## 4. Commit, push, pull request

- Titles are Conventional Commits and say what actually changed, not just `sync bots`: type `chore` (or `feat`/`fix`/`docs` when a bot gained a capability, a fix or only notes), scope `dobby`, `accio-brew` or `geminio`, a subject of 8-14 words naming the bots and the change, e.g. `chore(dobby): sync moody flaky-check notes and protego parallel alert collection`. Never just `sync bots`.
- **Fixed split:** `accio-brew/`, `dobby/` and `geminio/` never share a commit or a PR, so each folder keeps a clean history. Bot changes go first (`chore(dobby): ...`, one PR, or several when bot topics are clearly separate), the Brewfile change second as its own commit and PR (`chore(accio-brew): update <host> Brewfile: <what changed, e.g. added/removed packages>`), stacked on top, the plugin list last (`chore(geminio): update the shared plugins: <what changed>`). Only one of them changed → a single PR with only that folder.
- Stack with `gh stack` when there are two or more PRs (`gh stack --help` first; `gh stack init`, one branch per PR, or `gh stack link` for existing PRs) and merge it with `gh stack merge --squash`, not PR by PR. Also split bot changes into several PRs when topics are clearly separate. Never split one bot's files across PRs.
- `git add <paths of one topic> && git commit -m "<title>" && git push -u origin HEAD`
- No open PR yet: `gh pr create -R emaarco/hogwarts --base main --title "<commit subject>"` with a body written by the `miragon-github:write-pr-description` skill (English), at least one line per changed bot.

## 5. Squash-merge (owner allows merging myself, also with auto-merge)

Wait for the checks (`gh pr checks <number> -R emaarco/hogwarts --watch`), then `gh pr merge <number> -R emaarco/hogwarts --squash --delete-branch`. If it says the base branch policy blocks it because checks have not appeared yet, retry the same command with `--auto` (merges once checks pass). Never use `--admin`.

If it is still blocked (rules, review), leave the PR open and report the reason; the next run continues on its branch.

## 6. Back to main

`git switch main && git pull --ff-only && git branch -D <branch>` once merged, so the next precheck compares against the merged state.

## 7. Report

In German: the PR link, merged or not, one line per changed bot, and any bot now waiting for the owner's decision.
