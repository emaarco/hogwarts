---
name: repo-fit
description: Weekly check, on a rotating quarter of the repos, of strengths and gaps (README, tests, architecture tests, guardrails, agent setup) for the repos where the owner is code owner. Maps radar findings onto them and proposes at most one concrete improvement per repo. Use for the weekly Repo-Abgleich run.
---

# Repo fit

1. **Repos:** `~/.orca/shared/codeowner-repos.txt` plus the owner's own non-fork repos. Take the quarter checked longest ago (`memory/repos/last-checked.md`, one line `<date> <repo>`; never checked comes first) and update it afterwards. Read from local clones (`orca repo list`), else via `gh api`. A repo it cannot read is named in the report.
2. **Matrix** per repo, in `memory/repos/<org>-<repo>.md` (a subfolder, which is not synced publicly). Columns:
   - stack
   - README quality (purpose, install, usage)
   - docs match reality: versions, links, commands, settings and code samples in README and docs, compared with the build files, the published releases and packages, and the tested examples
   - basic tests and how CI runs them
   - architecture tests
   - unused-code checks (knip and the like)
   - mutation testing
   - lint and format gates
   - agent rules (AGENTS.md/CLAUDE.md, skills, hooks)
   - pre-commit hooks and CI checks
   - open PRs or issues that already work on any of these
3. **Go deep** on guardrails, the main purpose of this run. The matrix only shows what exists. For each repo, pick the one or two areas where a mistake would hurt most and find out whether it would be caught:
   - Which wrong change could an agent or a new contributor make here and still get a green CI? Look at the core logic, the module boundaries, the public API and the release path.
   - Do the existing guardrails work? Look for rules that match nothing, disabled or skipped tests, checks that only warn or are not required, thresholds far below the real value, and tests without real assertions.
   - Prove it where that is cheap: break a rule on purpose in a temporary copy, never in the owner's clone or a workspace, and see whether the check fails. Otherwise mark the finding as an assumption.
   - Note in the repo file what is strong, what is weak, and the evidence (path, command, result). A strength can be the model for a weaker repo.
4. **Check siblings:** when a finding could also apply to related repos (same product family, shared template or copied files), check those right away, even outside this week's quarter, and put them into one proposal that says which are affected and which are not.
5. **Pick** at most one improvement per repo and month: the step that closes the most serious gap at reasonable effort, preferring radar findings that fit the stack. A guardrail gap goes before a docs fix; put a docs fix first only when it breaks things for users or no serious gap was found. Mention other docs errors in one line. Skip it when the repo already has it, or when an open PR or issue covers it.
6. **Describe** it: what, why here, where in the repo (paths), benefit, effort (S/M/L), risk, prerequisites, alternative. For a correction, add why nobody noticed and whether a safeguard is worth it. For a new check, explain it with one example: what happens, what it needs, what it does not catch. Add a tiny example where that helps, e.g. one ArchUnit rule.
7. **Hand over:** one item per proposal, status Planned, titled `Idee: <repo> – <improvement>`. Lumos surfaces it when the light is green. A proposal in another bot's area becomes a hint item for that bot instead.
8. **Report** in German: the top 3 proposals by benefit and effort, what is strong and weak in the checked repos in one line each, plus the number of repos checked. Nothing new: NO_REPLY.
