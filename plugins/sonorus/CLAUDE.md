# Sonorus — Contributor Notes

## What this is

A skills-only Claude Code plugin that builds a talk in three gated phases: a persona-reviewed storyboard, a clickable HTML prototype of the whole deck, then the Slidev deck in the speaker's template.

## Architecture

`/sonorus` → reads `status` in the workspace's `STORYBOARD.md` → loads the one phase reference it resumes → that phase ends on a gate, an `AskUserQuestion` approval that sets the next `status`.

`STORYBOARD.md` is the single source of truth for content in every phase; the prototype and the deck follow it. The phase references are split by sequence on purpose: the agent reads only the phase it runs, so later phases do not pull it past the current gate.

## Files

- `.claude-plugin/plugin.json` — plugin manifest (marketplace entry lives in repo root `/.claude-plugin/marketplace.json`)
- `skills/sonorus/SKILL.md` — `/sonorus`, phase detection, gates, rules for every phase
- `skills/sonorus/references/storyboard.md` — phase 1: brief, draft, persona review loop
- `skills/sonorus/references/prototype.md` — phase 2: prototype folder, slide contract, directions, full deck, checks
- `skills/sonorus/references/deck.md` — phase 3: template rules, picture-to-component mapping, section-by-section build
- `skills/sonorus/assets/storyboard-template.md` — the `STORYBOARD.md` skeleton
- `skills/sonorus/assets/steps.js`, `player.html`, `gallery.html` — copied unchanged into each `prototype/`: click states per slide, the keyboard player, the review gallery
- `docs/example-outbox/` — reference run of phases 1 and 2 (storyboard, three rounds of directions); when the assets change, copy them into its `prototype/` too

## Conventions

- Zero runtime dependencies. The assets are plain HTML and JavaScript; the prototype is served with `python3 -m http.server` and screenshotted with Playwright through `npx`.
- The skill is user-invocable only (`disable-model-invocation: true`).
- Template-agnostic: phase 3 reads the template's own docs, authoring skill and validator. No template's layouts or rules are copied into this plugin.

## Scope boundaries

- No image generation or other external service for pictures: talks may be internal.
- No hooks.
- Not a slide-authoring guide for a specific template; the template's own skill is that.
