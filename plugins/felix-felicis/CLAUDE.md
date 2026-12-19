# felix-felicis

Claude Code plugin for everyday automation tasks.

## Architecture

Pure skill-based plugin — no hooks, no build step, no runtime dependencies.
Skills live in `skills/<skill-name>/SKILL.md`. CI checks them with [`tools/sorting-hat`](../../tools/sorting-hat/CLAUDE.md).

## Skills

- **maturity-analysis** — Analyzes the current repo end to end and reports a project overview, the key files, a maturity assessment across six dimensions, and a prioritized issue list.
- **make-me-awesome** — Researches a GitHub repo, picks the best-fit category in an awesome list, and submits it as a PR or issue after you confirm.
- **medium-publish** — Copies a Markdown blog post to the clipboard as rich text and opens Medium's editor so you paste it with ⌘V (macOS). Images become placeholders.
- **bpmn-export** — Exports a BPMN file to an image (SVG, PNG, or PDF) using `npx bpmn-to-image`.
- **portless-dev-setup** — Sets up portless for stable, worktree-aware `.localhost` dev URLs on the JS/TS frontend dev server and wires it into Conductor.
- **conductor-setup** — Writes a repo's `.conductor/settings.toml`: a setup script, a menu of selectable run targets instead of one auto-starting script, and an archive script for cleanup.

### Beta Skills

New and not yet battle-tested on real repos — see [Skill Status](#skill-status).

- **optimize-github-actions** — Finds wasted CI runs in GitHub Actions — duplicate PR runs, matrix job explosion, missing concurrency — and fixes trigger scoping without breaking required status checks.
- **branch-ruleset-setup** — Creates or updates a GitHub ruleset protecting the default branch: no deletion or force-push, linear history, signed commits, PR-only changes, and a required CI check.
- **release-please-setup** — Sets up release-please as a single or per-module release, audits an existing setup, or switches release forms without breaking tag and changelog history.
- **secure-publish-setup** — Sets up tokenless npm publishing via OIDC trusted publishing: no `NPM_TOKEN` secret, automatic provenance attestations, and a publish step that is safe to re-run.
- **release-audit** — Audits release and supply-chain readiness against a gold-standard reference and returns a prioritized action plan, with fixes delegated to the matching setup skills.
- **svg-to-png** — Renders an SVG to a PNG locally with the `resvg` CLI, with optional scaling, DPI, background, or crop. Other raster formats go through a PNG intermediate.
- **translate-post** — Translates a blog post into a language you choose, then loops a fresh reviewer agent over it until it reads as if written in that language. Can also polish an existing translation.
- **guardrails-setup** — Adds automated quality gates (architecture rules, raise-only coverage, shrink-only debt lists) sized to the repo, so AI agents can change code safely. Can also audit existing gates.
- **dependency-graph** — Draws the folder-level import graph of a TS/JS or Java/Kotlin codebase (dependency-cruiser or import scan + Graphviz): the whole picture first, then folder cycles and upward leaks against a layer order, each traced to the importing files, in an HTML report with recommendations.
- **sonorus** — Builds a talk in three gated phases: a persona-reviewed storyboard, a clickable HTML prototype of the whole deck, then the Slidev deck in the speaker's template. See [sonorus](#sonorus).
- **slidev-toolkit-migration** — Migrates an existing Slidev deck onto the Miragon slidev-toolkit template, slide by slide, with each chapter built and verified before the next.
- **dependency-update-shepherd** — Gets red or stale Renovate/Dependabot PRs/MRs mergeable without asking you: fixes the root-cause CI failure or holds the offending bump back. Merges only on request.
- **close-external-prs** — Stops accepting external pull requests on a GitHub repo: restricts PR creation to collaborators, closes open external PRs with a comment pointing to issues, and notes the policy in CONTRIBUTING.md.
- **clipboard** — Copies text to the macOS clipboard as one clipboard-history entry per item, a 1 s pause apart so a polling manager like Maccy records each one, then reports the order and which entry is on top.
- **clockify** — Reads and books Clockify time entries and timers via its REST API, previewing every write for your confirmation. Needs the `CLOCKIFY_*` env vars; times are Europe/Berlin.

### Unlisted Skills

Beta skills that are still an idea being tried out — deliberately absent from `README.md`. See [Skill Status](#skill-status).

- **claude-ci-setup** — Guided setup for running Claude unattended in GitHub Actions: checks the Claude GitHub App, a default-branch-restricted environment and the subscription token, then adds a workflow per use case (first: repairing red Dependabot PRs).

## sonorus

`/sonorus` → reads `status` in the workspace's `STORYBOARD.md` → loads the one phase reference it resumes → that phase ends on a gate, an `AskUserQuestion` approval that sets the next `status`.

`STORYBOARD.md` is the single source of truth for content in every phase; the prototype and the deck follow it. The phase references are split by sequence on purpose: the agent reads only the phase it runs, so later phases do not pull it past the current gate.

- `skills/sonorus/SKILL.md` — `/sonorus`, phase detection, gates, rules for every phase
- `skills/sonorus/references/storyboard.md` — phase 1: brief, draft, persona review loop
- `skills/sonorus/references/prototype.md` — phase 2: prototype folder, slide contract, directions, full deck, checks
- `skills/sonorus/references/deck.md` — phase 3: template rules, picture-to-component mapping, section-by-section build
- `skills/sonorus/assets/storyboard-template.md` — the `STORYBOARD.md` skeleton
- `skills/sonorus/assets/steps.js`, `player.html`, `gallery.html` — copied unchanged into each `prototype/`: click states per slide, the keyboard player, the review gallery
- `skills/sonorus/assets/example/` — a reference run of phases 1 and 2 with invented content (the repo is public), linked from `prototype.md` and `README.md`. When `steps.js`, `player.html` or `gallery.html` change, copy them into its `prototype/` too (`gallery.html` as `index.html`).

Rules: user-invocable only (`disable-model-invocation: true`); the assets are plain HTML and JavaScript, served with `python3 -m http.server` and screenshotted with Playwright through `npx`; template-agnostic, so phase 3 reads the template's own docs, authoring skill and validator and no template's layouts are copied in; no image generation or other external service for pictures, since talks may be internal.

## Skill Status

Skills under **Beta Skills** are new and not yet battle-tested on real repos — expect rough edges and review their output more carefully. The categorization lives in two places that must stay in sync (never in the SKILL.md frontmatter):

1. This file — beta skills go in the separate **Beta Skills** list, stable skills in the main list.
2. `README.md` — skills are grouped by theme under **Reference**; beta skills carry a `beta` marker after their name.

Skills under **Unlisted Skills** are beta skills whose approach is still unproven. They appear only in this file — do not add them to `README.md`. Once proven on a real repo, an unlisted skill moves to **Beta Skills** and gets its `beta` entry in `README.md`.

A skill graduates (move it to the main list here and drop its `beta` marker in `README.md`) once it has been run successfully against at least a couple of real repos. Main list means stable.

## Adding a New Skill

Create `skills/<skill-name>/SKILL.md` with standard frontmatter (list new skills under **Beta Skills** in this file and mark them `beta` in `README.md` per the Skill Status section):

```
---
name: <skill-name>
description: "One-line description shown in command discovery."
allowed-tools: AskUserQuestion
---
```

Everything else in the skill folder goes into one of the standard folders: `scripts/` for code, `references/` for Markdown docs loaded on demand, `assets/` for templates and data, `evals/` for evals. No file may exceed 500 lines. `tools/sorting-hat` enforces this in CI.

## Scope Boundaries

- No hooks — this plugin does not intercept tool calls or session events
- No external dependencies — skills use only standard Claude Code tools (Bash, WebFetch, AskUserQuestion)
- Skills must remain generic — no company-specific context, credentials, or private system references
