# Agent Instructions — hogwarts monorepo

This repository is a Claude Code **marketplace** that hosts one plugin, `felix-felicis`, plus a few standalone tools that are not plugins. Every plugin and tool is a folder in the root: one with `.claude-plugin/plugin.json` is a plugin, one with `package.json` is a tool.

## Structure

- `.claude-plugin/marketplace.json` — registers every plugin
- `felix-felicis/` — the plugin: skills only; everything in it ships to users
- `protego-totalum/`, `imperio/`, `dobby/`, `accio-brew/`, `geminio/` — the tools: one self-contained npm package each with a CLI, syncing config into `~/.claude` (`protego-totalum`, `imperio`), syncing the Orca bots into this repo (`dobby`), recording each Mac's Homebrew packages (`accio-brew`) or linking plugin skills for other harnesses (`geminio`); not registered in the marketplace
- `.github/workflows/validate-plugins.yml` — single CI pipeline that validates the marketplace, each plugin and each tool

When working on a tool, read its `AGENTS.md` for context (architecture, conventions, scope boundaries). The notes for the plugin are below, because strict validation rejects a `CLAUDE.md` in a plugin folder.

## felix-felicis

Skills only: no hooks, no build step, no runtime dependencies. Skills stay generic: no company-specific context, credentials or references to private systems.

To add a skill:

1. Create `felix-felicis/skills/<skill-name>/SKILL.md` with `name`, `description` and `allowed-tools` in the frontmatter.
2. Put everything else into `scripts/` (code), `references/` (docs loaded on demand), `assets/` (templates and data) or `evals/`. `SKILL.md` and each reference stay within 500 lines; `validate-agent-skills` checks this in CI.
3. List it in `felix-felicis/README.md`, marked `beta` until it has run successfully on at least a couple of real repos. The README is the only place that records the status. Leave a skill out of it while its approach is still unproven.

Notes on single skills, with paths relative to `felix-felicis/skills/`:

- **sonorus**: `STORYBOARD.md` in the talk's workspace is the source of truth for content, and its `status` picks the phase. Each phase has its own reference and ends on an approval gate, so the agent never reads ahead. Keep it independent of any one Slidev template, and send nothing to external services: talks may be internal. When `sonorus/assets/steps.js`, `player.html` or `gallery.html` change, copy them into `sonorus/assets/example/prototype/` too (`gallery.html` as `index.html`).
- **revelio**: `revelio/scripts/read-failures.mjs` reads Claude Code's transcripts, whose format is not a documented API: skip what you don't understand, never throw on it. It never writes, moves or deletes transcripts and does not redact what it shows. Test it with `node --test felix-felicis/skills/revelio/scripts/*.test.mjs`.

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
4. Put contributor notes in a section of this file, not in a `CLAUDE.md` in the plugin: strict validation rejects that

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
