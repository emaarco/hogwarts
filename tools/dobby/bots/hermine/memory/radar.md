# Radar

One line per finding, newest first: date found | topic | finding | source (publication date) | status. Repo mapping for the next `repo-fit` run: `memory/state/radar-fit.md` (not synced publicly).

- 2026-12-23 | Regeln für Agenten | Claude Code reads AGENTS.md natively, but by default only when no CLAUDE.md or CLAUDE.local.md exists in or above the working directory; a CLAUDE.md that only links AGENTS.md does not load it, an `@AGENTS.md` import does | https://code.claude.com/docs/en/memory (read 2026-12-23), v2.1.277 (2026-09-18) | anwenden
- 2026-12-23 | Regeln für Agenten | Context files did not generally raise task success and cost over 20% more on average; instructions are followed, repository overviews do not help; useful for non-standard practices | https://arxiv.org/abs/2602.11988 (v3 2026-09-29, preprint) | anwenden
- 2026-12-23 | Architekturtests | Konsist 1.0.0-beta.1: fixes files silently skipped by architecture checks, failure messages can explain the fix, breaking API changes (`resideIn*` is now `residesIn*`); API freeze candidate for 1.0.0 | https://github.com/LemonAppDev/konsist/releases/tag/v1.0.0-beta.1 (2026-11-04) | probieren
- 2026-12-23 | Mutation Testing | TestSuiteBench: agent-written suites stay below 60% mutation score on 165 apps | https://arxiv.org/abs/2610.13065 (2026-10-09, preprint) | anwenden
- 2026-12-23 | Mutation Testing | Feeding surviving mutants back to a model killed 78% of them (4 Python subjects, single author) | https://arxiv.org/abs/2607.23002 (2026-07-25, preprint) | beobachten
- 2026-12-23 | Evals | `claude plugin eval` runs a plugin's eval suite with scored JSON and HTML reports | https://github.com/anthropics/claude-code/releases/tag/v2.1.269 (2026-09-11) | anwenden
- 2026-12-23 | Evals | Skill gains shrink to near no-skill level when agents must find the skill themselves among 34k | https://arxiv.org/abs/2604.04323 (2026-04-06, preprint) | beobachten
- 2026-12-23 | Guardrails | ktlint 2.0.0: no longer maintained by Pinterest, Maven coordinates moved to `io.github.ktlint.core` | https://github.com/ktlint/ktlint/releases/tag/2.0.0 (2026-12-07) | beobachten (Dependencies: Sprout/Evanesco)
- 2026-12-23 | Guardrails | Branch rulesets can block merges on a coverage threshold; public preview for GitHub Code Quality on Team and Enterprise Cloud | https://github.blog/changelog/2026-06-30-github-code-coverage-merge-protection-for-pull-requests (2026-06-30) | beobachten
- 2026-12-23 | Mutation Testing | PIT 1.31.0 needs Java 17 or later at runtime | https://github.com/hcoles/pitest/releases/tag/1.31.0 (2026-12-14) | beobachten
