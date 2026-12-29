# Agent Instructions — hogwarts monorepo

This repository is a Claude Code **marketplace** that hosts one plugin, `felix-felicis`, plus a few standalone tools that are not plugins. Every plugin and tool is a folder in the root: one with `.claude-plugin/plugin.json` is a plugin, one with `package.json` is a tool.

## Structure

- `.claude-plugin/marketplace.json` — registers every plugin
- `felix-felicis/` — the plugin: skills only; everything in it ships to users
- `.claude/rules/<name>.md` — contributor notes of one plugin, loaded by Claude Code when it works on files in its folder
- `protego-totalum/`, `imperio/`, `dobby/`, `accio-brew/` — the tools: one self-contained npm package each with a CLI, syncing config into `~/.claude` (`protego-totalum`, `imperio`), syncing the Orca bots into this repo (`dobby`) or recording each Mac's Homebrew packages (`accio-brew`); not registered in the marketplace
- `.github/workflows/validate-plugins.yml` — single CI pipeline that validates the marketplace, each plugin and each tool

When working on a specific plugin, read its `.claude/rules/<name>.md`, for a tool its `AGENTS.md`, for context (architecture, conventions, scope boundaries).

## Adding a new plugin

1. Create `<new-plugin>/` with at minimum `.claude-plugin/plugin.json`
2. Add an entry to `.claude-plugin/marketplace.json`:
   ```json
   {
     "name": "<new-plugin>",
     "source": "./<new-plugin>",
     "description": "..."
   }
   ```
3. Extend `.github/workflows/validate-plugins.yml` with a job for the new plugin, and add its folder to the `paths` of the skill validation
4. Put contributor notes in `.claude/rules/<new-plugin>.md` with `paths: ["<new-plugin>/**"]`, not in a `CLAUDE.md` in the plugin: strict validation rejects that

## Adding a new tool

1. Create `<new-tool>/` with a `package.json` (`bin`, `files`, `scripts.test`), an `AGENTS.md` and a `CLAUDE.md` that holds only `@AGENTS.md`
2. Extend `.github/workflows/validate-plugins.yml` with a job that runs `npm test` in it
3. Add its folder to the npm `directories` in `.github/dependabot.yml`
4. List it in the root `README.md`

## Conventions

- Plugin and tool names are lowercase-kebab.
- Each plugin and tool owns its dependencies (e.g. `package.json`) inside its folder. No monorepo-level package manager.
- Hook commands inside each plugin should reference `${CLAUDE_PLUGIN_ROOT}` so they remain relocatable.
- Per-plugin docs live under `<name>/docs/` as plain markdown — no static-site builder.
