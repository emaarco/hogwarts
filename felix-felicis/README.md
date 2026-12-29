# 🍀 Felix Felicis

> *Felix Felicis* — liquid luck. One sip, and the boring parts of running a repo go your way.

**Claude Code skills for running a repo: find out what's missing, automate releases, get dependency updates merged, and a few everyday chores.**

## ⚡ Install

Inside Claude Code:

```text
/plugin marketplace add emaarco/hogwarts
/plugin install felix-felicis@emaarco
```

Every skill is a slash command. Not sure where to start? Run `/maturity-analysis` on a repo.

## 📖 Skills

`beta` skills are not yet proven on many repos, so review their output more carefully. `GitHub` and `macOS` skills work only there.

### Repo health

- **[maturity-analysis](./skills/maturity-analysis/SKILL.md)**: Rates a repo across six dimensions and lists the issues to fix first.
- **[guardrails-setup](./skills/guardrails-setup/SKILL.md)** `beta` `GitHub`: Adds or audits quality gates such as architecture rules and coverage that can only rise.
- **[dependency-graph](./skills/dependency-graph/SKILL.md)** `beta`: Draws the folder-level import graph of a TS/JS or Java/Kotlin codebase and finds cycles and layer violations.
- **[revelio](./skills/revelio/SKILL.md)**: Lists the tool calls, permissions and API requests that failed for Claude in this repo. `/revelio patterns` groups the recurring ones and suggests fixes. It reads local transcripts, which Claude Code keeps for 30 days by default.

### Releases and CI

- **[release-please-setup](./skills/release-please-setup/SKILL.md)** `beta` `GitHub`: Sets up or audits release-please, for one release or one per module.
- **[secure-publish-setup](./skills/secure-publish-setup/SKILL.md)** `beta` `GitHub`: Publishes to npm without a token, via OIDC trusted publishing.
- **[release-audit](./skills/release-audit/SKILL.md)** `beta` `GitHub`: Checks release and supply-chain readiness and returns a prioritized plan.
- **[dependency-update-shepherd](./skills/dependency-update-shepherd/SKILL.md)** `beta`: Gets red Renovate and Dependabot PRs or MRs mergeable without asking you. Pushes fixes on its own, merges only on request.
- **[optimize-github-actions](./skills/optimize-github-actions/SKILL.md)** `beta` `GitHub`: Finds and fixes wasted CI runs.

### Writing and talks

- **[sonorus](./skills/sonorus/SKILL.md)** `beta`: Builds a talk in three steps: storyboard, clickable prototype, Slidev deck. Runs several agents in parallel and needs Node and Python 3. See [the example](./skills/sonorus/assets/example/).
- **[slidev-toolkit-migration](./skills/slidev-toolkit-migration/SKILL.md)** `beta`: Moves a Slidev deck onto the [Miragon template](https://github.com/Miragon/slidev-deck-template).
- **[medium-publish](./skills/medium-publish/SKILL.md)** `macOS`: Copies a Markdown post as rich text, ready to paste into Medium.
- **[make-me-awesome](./skills/make-me-awesome/SKILL.md)** `GitHub`: Submits a repo to an awesome list after you confirm.

### Everyday chores

- **[clockify](./skills/clockify/SKILL.md)** `beta`: Reads and books [Clockify](https://clockify.me) time entries, with a preview before every write. Needs `jq` and the `CLOCKIFY_*` env vars; times are Europe/Berlin.
- **[clipboard](./skills/clipboard/SKILL.md)** `beta` `macOS`: Copies several texts as separate clipboard-history entries.
- **[bpmn-export](./skills/bpmn-export/SKILL.md)**: Exports a BPMN file to SVG, PNG or PDF.
- **[svg-to-png](./skills/svg-to-png/SKILL.md)** `beta`: Renders an SVG to PNG with [`resvg`](https://github.com/linebender/resvg).

More skills for pinning dependencies, Dependabot, auto-merge and PR descriptions are in the [Miragon marketplace](https://github.com/Miragon/skills).

## 🔁 Coming from the Revelio plugin

Revelio is now part of this plugin. Remove the old one with `/plugin uninstall revelio@emaarco`.

## 🦉 Send an owl

Bugs and ideas are welcome as [issues](https://github.com/emaarco/hogwarts/issues/new/choose). To contribute, see [CONTRIBUTING.md](../CONTRIBUTING.md). Licensed under [MIT](../LICENSE).
