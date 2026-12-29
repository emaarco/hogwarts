# Dobby — Contributor Notes

## What this is

Not a Claude Code plugin, not registered in the marketplace and not published (`private`). An npm package with one CLI, `dobby`, that mirrors the owner's approved Orca bots from `~/.orca/bots/<slug>/` into `bots/<name>/`. Node, no dependencies. CI runs its tests in the `validate-dobby` job.

## Architecture

`bin/dobby.mjs <command> → BotApprovals (lib/bot-approvals.mjs) decides which bots may leave the computer → BotExport (lib/bot-export.mjs) mirrors them`

- Approved slugs live in `synced-bots.json` (committed, sorted). Declined slugs live only in `~/.config/dobby/declined-bots.json`. Pending = local bots on neither list.
- A bot's slug is its folder in `~/.orca/bots`; Orca never changes it, so both lists and every command use it. The repo folder is named after the bot's current name ("Salt & Pepper" → `salt-and-pepper`), and its `bot.json` records the slug.
- `export` mirrors approved bots and deletes every `bots/<name>` folder whose recorded slug is not approved or whose bot has a new name. An approved bot missing on this computer keeps its folder. Two bots with the same folder name stop the export.
- `precheck` exports, then exits 0 when `git status` shows changes under `bots/` or a bot is pending; otherwise 1. It prints nothing.
- Automations come from `orca automations list --json`, matched to a bot by its id in `bot.json`.

## Files

- `bin/dobby.mjs` — CLI entrypoint, wires paths and commands
- `lib/bot-approvals.mjs` — `BotApprovals`, the approved and declined lists
- `lib/bot-export.mjs` — `BotExport`, what to copy from a bot and what to leave out
- `synced-bots.json` — the approved slugs
- `bots/<name>/` — exported bots; generated, never edit by hand
- `avatars/<name>.svg`, `.png` — one picture per bot, see `avatars/README.md`; `export` never touches this folder
- `**/*.test.mjs` — co-located tests; `npm test` also runs those of the exported bot skills

## Overrides

Env vars, used by the tests: `DOBBY_ORCA_BOTS_DIR` (default `~/.orca/bots`), `DOBBY_SYNC_DIR` (default this folder), `DOBBY_DECLINED_FILE` (default `~/.config/dobby/declined-bots.json`). The CLI tests put a fake `orca` on `PATH`.

## Running

```
npm test
```

## Rules

- This repo is public. A slug that is not approved never goes into the repo: not into `synced-bots.json`, tests, docs, commit messages or command output that gets committed. Tests use made-up slugs.
- Change a bot in Orca, then export; never hand-edit `bots/`.
- Never commit secrets, run journals (`memory/journal/`), `*.txt` state files or `specs/`. Read the full diff of `bots/` before committing it.

## Scope boundaries

- No install onto another computer yet.
- No runtime dependencies.
