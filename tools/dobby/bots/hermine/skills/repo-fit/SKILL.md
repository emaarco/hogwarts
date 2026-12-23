---
name: repo-fit
description: Weekly check, on a rotating quarter of the repos, of strengths and gaps (README, tests, architecture tests, guardrails, agent setup) for the repos where the owner is code owner. Maps radar findings onto them and proposes at most one concrete improvement per repo. Use for the weekly Repo-Abgleich run.
---

# Repo fit

1. **Repos:** `~/.orca/shared/codeowner-repos.txt` plus non-fork `emaarco/*` repos. Take the quarter checked longest ago (`memory/repos/last-checked.md`, one line `<date> <repo>`; never checked comes first) and update it afterwards. Read from local clones (`orca repo list`), else via `gh api`. A repo it cannot read is named in the report.
2. **Matrix** per repo, in `memory/repos/<org>-<repo>.md` (a subfolder, which is not synced publicly). Columns:
   - stack
   - README quality (purpose, install, usage)
   - basic tests and how CI runs them
   - architecture tests
   - unused-code checks (knip and the like)
   - mutation testing
   - lint and format gates
   - agent rules (AGENTS.md/CLAUDE.md, skills, hooks)
   - pre-commit hooks and CI checks
   - open PRs or issues that already work on any of these
3. **Pick** at most one improvement per repo and month: the smallest step with the clearest benefit, preferring radar findings that fit the stack. Skip it when the repo already has it, or when an open PR or issue covers it.
4. **Describe** it: what, why here, where in the repo (paths), benefit, effort (S/M/L), risk, prerequisites, alternative. Add a tiny example where that helps, e.g. one ArchUnit rule.
5. **Hand over:** one item per proposal, status Planned, titled `Idee: <repo> – <improvement>`. Lumos surfaces it when the light is green. A proposal in another bot's area becomes a hint item for that bot instead.
6. **Report** in German: the top 3 proposals by benefit and effort, plus the number of repos checked. Nothing new: NO_REPLY.
