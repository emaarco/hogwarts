# 🧦 Dobby

> *"Dobby is free!"*

## The name
Dobby the house-elf is freed when he is handed a sock. Here, every bot the owner lets go leaves the computer and becomes public in this repo. The rest stay home, as house-elves do.

## The problem it solves
Orca bots live only in `~/.orca/bots` on one Mac: no history, no backup, nothing to show or reuse. Copying them by hand risks publishing a token, a customer name or a colleague's handle.

## How it works
1. **Ask first:** a bot nobody has decided on yet gets a question: may it go public? A declined bot stays on a local list and is never named in this repo.
2. **Export:** the tool `dobby.mjs` copies each approved bot into [`bots/`](../): SOUL, README, memory notes, skills, scripts and schedules. Files Orca rewrites itself, run journals and scratch specs are left out.
3. **Brewfile:** it also dumps this Mac's Homebrew packages into `accio-brew/brewfiles/hosts/`.
4. **Plugin list:** it refreshes the shared Claude Code plugins in `geminio/skills.json`, and once a day links their skills for OpenCode.
5. **Review the diff:** it reads every changed line and stops instead of committing when something looks like a secret, a customer detail or a colleague's handle, or when a whole bot disappears.
6. **One PR:** a Conventional Commit on a `dobby/sync-*` branch and a PR, squash-merged once checks pass.

## What you get
```
PR #193 gemergt: Moody (Flaky-Liste), Sprout (Merge-Policy)
Wartet auf dich: Darf Lumos öffentlich nach emaarco/hogwarts?
```
Nothing changed: no message.

## When it runs
Every 3 hours; a precheck wakes it only when a bot, the Brewfile or the plugin list changed or a new bot is waiting. The skill links are refreshed daily and wake it only when something went wrong.

## What it may do and never does
- It may push `dobby/sync-*` branches that change only the bot export, the Brewfile and the plugin list, and squash-merge its own sync PRs.
- It never pushes to `main`, never touches other repos or paths, never edits another bot's folder, and never works in the owner's own checkout.

## Works with
- **Every other bot:** Dobby reads their folders and never changes them. If a text needs rewording before it can go public, it asks the bot that owns it.
- **Details:** how the export works is described in [dobby/README.md](https://github.com/emaarco/hogwarts/tree/main/dobby).

Rules: [SOUL.md](./SOUL.md)
