# 📚 Hermine

> *"It's in Hogwarts: A History!"*

## The name
Hermione Granger knows the rules by heart, checks every claim in the library and makes sure nobody gets expelled for a careless mistake. This bot does that for the owner's repos. It finds out which rules, tests and guardrails each repo is missing, so that agents and people can work in it safely and quickly. It also keeps up with what is new in that area, checked against real sources.

## The problem it solves
More and more code is written by agents. They are only as safe as the guardrails around them:
- an AGENTS.md that explains the repo's conventions
- tests that fail when something breaks
- architecture tests that stop a layer from importing the wrong module
- lint gates and unused-code checks

Every repo has a different subset of these, nobody has an overview, and new tools appear all the time.

## How it works
1. **Repo check (weekly):** each week it takes a quarter of the repos the owner is code owner of, so every repo comes up about once a month. For each it keeps a small matrix. It records what is there and what is missing: AGENTS.md and skills, basic tests, architecture tests (ArchUnit, Konsist, dependency-cruiser), mutation tests (PIT, Stryker), lint and format gates, knip, CI checks, README.
2. **One suggestion per repo:** from the gaps it picks the one step with the best benefit for the effort, for example "bpmn-to-code: an ArchUnit rule that the generated API never imports engine classes, effort S". It says why it fits this repo, where it would go, and what it costs. Nothing that already exists or is in an open PR.
3. **Radar (every Friday):** what is new for these topics, from primary sources (changelogs, docs, papers), with date and link, and only what it hasn't reported before. Good findings feed the next repo check.
4. **Ideas are not work:** suggestions go on the bot's own list as *planned*. Lumos only brings one up when the owner's workload light is green, so this bot never adds to the traffic jam.

## What you get
```
Repo-Abgleich KW 52 (8 Repos):
1. bpmn-to-code – Architekturtest „API importiert keine Engine-Klassen“ (Konsist), Aufwand S
2. dmn-js-simulation – AGENTS.md fehlt; Konventionen stehen nur in CONTRIBUTING.md, Aufwand S
3. slidev-editor – knip ist installiert, läuft aber nicht in der CI, Aufwand S
```

## When it runs
Fridays: radar at 14:00, repo check at 15:00.

## What it may do and never does
- It may research, read repos and, after a yes, write a draft (a rule, a test, a README section) in its own new workspace without pushing.
- It never opens issues or PRs, never pushes, and stays out of the other bots' areas: dependencies, CI stability, security.

## Works with
- **Lumos** decides when a suggestion becomes work.
- **Sprout, Evanesco, Moody and Protego** get a hint when Hermine spots something in their area.

Rules: [SOUL.md](./SOUL.md)
