# Agent Instructions — hogwarts monorepo

This repository is a Claude Code **marketplace** that hosts multiple plugins, plus a few standalone tools that are not plugins.

## Structure

- `.claude-plugin/marketplace.json` — registers every plugin in `plugins/`
- `plugins/<name>/` — one self-contained plugin per folder, each with its own `.claude-plugin/plugin.json`, `hooks/` and `skills/`; everything in it ships to users
- `.claude/rules/<name>.md` — contributor notes of one plugin, loaded by Claude Code when it works on files in `plugins/<name>/`
- `tools/<name>/` — one self-contained npm package per folder with a CLI, syncing config into `~/.claude`, syncing the Orca bots into this repo (`dobby`), recording each Mac's Homebrew packages (`accio-brew`) or dev tooling for this repo (e.g. `sorting-hat` validates every plugin and its skills); not registered in the marketplace
- `.github/workflows/validate-plugins.yml` — single CI pipeline that validates the marketplace, each plugin and each tool

When working on a specific plugin, read its `.claude/rules/<name>.md`, for a tool its `AGENTS.md`, for context (architecture, conventions, scope boundaries).

## Adding a new plugin

1. Create `plugins/<new-plugin>/` with at minimum `.claude-plugin/plugin.json`
2. Add an entry to `.claude-plugin/marketplace.json`:
   ```json
   {
     "name": "<new-plugin>",
     "source": "./plugins/<new-plugin>",
     "description": "..."
   }
   ```
3. Extend `.github/workflows/validate-plugins.yml` with a job for the new plugin
4. Put contributor notes in `.claude/rules/<new-plugin>.md` with `paths: ["plugins/<new-plugin>/**"]`, not in a `CLAUDE.md` in the plugin: strict validation rejects that

## Adding a new tool

1. Create `tools/<new-tool>/` with a `package.json` (`bin`, `files`, `scripts.test`), an `AGENTS.md` and a `CLAUDE.md` that holds only `@AGENTS.md`
2. Extend `.github/workflows/validate-plugins.yml` with a job that runs `npm test` in it
3. List it under "Tools" in the root `README.md`

## Conventions

- Plugin and tool names are lowercase-kebab.
- Each plugin and tool owns its dependencies (e.g. `package.json`) inside its folder. No monorepo-level package manager.
- Hook commands inside each plugin should reference `${CLAUDE_PLUGIN_ROOT}` so they remain relocatable.
- Per-plugin docs live under `plugins/<name>/docs/` as plain markdown — no static-site builder.
