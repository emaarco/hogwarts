# 🧦 Dobby

> *Dobby is free* — and so is every bot its owner lets go.

**The author's Orca bots as code: one folder per bot in [`bots/`](./bots), named after the bot and versioned in one place. Their pictures are in [`avatars/`](./avatars).**

Not a plugin: a small script that mirrors the Orca bots of this computer into `bots/`, but only the ones the owner approved. This repo is public, so every other bot stays on the computer.

## 🪄 What a bot folder holds

| File | What it is |
|---|---|
| `bot.json` | Slug, name, agent and avatar (without Orca's machine-local id) |
| `SOUL.md` | Who the bot is, how it works, what it may never do |
| `MEMORY.md`, `memory/*.md` | Decisions and rules the owner gave it |
| `skills/` | The bot's own skills |
| `automations.json` | Its schedules, from `orca automations list` |
| other files | Scripts the bot runs, e.g. `check-ci.sh` |

Left out on purpose: files Orca rewrites (`AGENTS.md`, `CLAUDE.md`, the skill symlinks), run journals, check cursors and scratch specs.

## 🔐 Which bots leave the computer

| List | Where | Holds |
|---|---|---|
| Approved | [`synced-bots.json`](./synced-bots.json), committed | Bots that `export` mirrors into `bots/` |
| Declined | `~/.config/dobby/declined-bots.json`, local only (`DOBBY_DECLINED_FILE` overrides it) | Bots that never leave the computer |

A bot on neither list is pending: `export` skips it until the owner decides. Taking a bot off `synced-bots.json` removes its folder on the next `export`.

## ⚡ Run

From the repo root, with Node 20+ and the `orca` CLI:

```bash
node dobby/bin/dobby.mjs pending          # bots waiting for a decision, one per line
node dobby/bin/dobby.mjs approve <slug>   # add to synced-bots.json
node dobby/bin/dobby.mjs decline <slug>   # add to the local declined file
node dobby/bin/dobby.mjs export           # mirror the approved bots into dobby/bots/
node dobby/bin/dobby.mjs precheck         # export, then exit 0 only if bots/ changed or a bot is pending
```

`<slug>` is the bot's folder in `~/.orca/bots`, which stays the same when the bot is renamed. In the repo, the folder follows the bot's current name.

Review the diff of `bots/` before committing it. `precheck` is meant for an Orca automation's `--precheck`, so the run wakes only when there is work.

## 🚫 Non-goals

- **No install.** Bringing the bots onto another computer is not built yet.
- **No secret scanning.** Read the diff before committing.

## 🦉 Send an owl

Bugs and ideas are welcome as [issues](https://github.com/emaarco/hogwarts/issues/new/choose). To contribute, see [CONTRIBUTING.md](../CONTRIBUTING.md). Licensed under [MIT](../LICENSE).
