# Geminio — Contributor Notes

## What this is

Not a Claude Code plugin, not registered in the marketplace and not published (`private`). An npm package with one CLI, `geminio`, that links the skills of the enabled Claude Code plugins into `~/.agents/skills` and keeps the list of shared plugins in `skills.json`. Node, no dependencies. CI runs its tests in the `validate-geminio` job.

## Architecture

`bin/geminio.mjs <command> → ClaudePlugins (lib/claude-plugins.mjs) reads what is installed → SkillLinks (lib/skill-links.mjs) or SharedPlugins (lib/shared-plugins.mjs)`

- `plan` decides per skill between added, updated, unchanged, removed and skipped; `apply` executes that plan, `status` only prints it.
- There is no lock file: a link is ours when it points into `<Claude config>/plugins/cache`. Everything else in `~/.agents/skills` is never touched.
- Skills of a plugin: `skills/*/SKILL.md`, plus the paths in `skills` of its `plugin.json`, or a `SKILL.md` in the plugin root, which is named after the plugin.
- `skills.json` is its own allowlist: `dump` only refreshes marketplaces that `share` added, and keeps one this Mac does not know.
- Claude Code's `installed_plugins.json` and `known_marketplaces.json` are not a documented API. Stop with an error when one is missing or looks different; an empty result would remove every link.

## Files

- `bin/geminio.mjs` — CLI entrypoint, wires paths and commands
- `lib/claude-plugins.mjs` — `ClaudePlugins`, the enabled plugins, their skills and marketplaces; read-only
- `lib/skill-links.mjs` — `SkillLinks`, the managed links in `~/.agents/skills`
- `lib/shared-plugins.mjs` — `SharedPlugins`, reads and writes `skills.json`
- `skills.json` — the shared marketplaces and plugins; written by `share` and `dump`
- `bin/geminio.test.mjs` — runs the CLI against a throwaway home folder

## Overrides

`CLAUDE_CONFIG_DIR` (default `~/.claude`) and `GEMINIO_SKILLS_FILE` (default `skills.json` in this folder). The tests set `HOME` and put a fake `claude` on `PATH`.

## Running

```
npm test
```

## Rules

- Only `setup` may change the Claude Code setup, and only through the `claude` CLI. A test compares the Claude folder before and after every other command.
- This repo is public. Never put an unshared marketplace or plugin name into code, tests, docs or commit messages. Tests use made-up names such as `charms@acme`.

## Scope boundaries

- Skills only: no MCP servers, hooks, subagents or commands.
- No plugin updates and no scheduling of its own.
