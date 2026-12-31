# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.
- 2026-12-31 Owner decided that camunda-diagram-notion-embed stays with me, including the security gap that it embeds any https address (not handed to Protego); the hardening also covers Oxlint and similar gates, tests, rules and required checks, with the logic in classes, delivered as (stacked) PRs from an autonomous worktree.
- 2026-12-30 Owner approved a CI check for slidev-addon-diagram-js that opens the demo slides in a real browser and fails when a diagram is empty or the console shows errors.
- 2026-12-29 Owner on refactorings (brand-toolbox): classes are the default, functions only where the browser, a framework or a public export needs them; keep stacks small, cut by outcome so no PR rewrites code of an earlier one; one test file per rule with the same name.
- 2026-12-29 Owner wants check scripts and similar JavaScript built from small classes, not lists of functions; models: daily-prophet scripts/check-posts, process-engine-blueprints scripts/drift, orca-plugins scripts/lib. Put this into worker specs.
- 2026-12-29 Owner takes care of process-engine-adapters-camunda-8 issues 346 (jackson-module-kotlin) and 347 (check example settings) personally: start no workers for them and do not bring them up again.
- 2026-12-29 Owner takes care of removing the CIB seven `-4` starters personally (process-engine-adapters-cib-seven issue 210, process-engine-recipes issue 348): start no workers for them.
- 2026-12-28 Owner on AGENTS.md proposals: for process-engine-adapters-cib-seven, take over the working rules, not the long folder overview; for bpmn-js-data-simulation, a short AGENTS.md pointing to CONTRIBUTING.md is enough.
- 2026-12-28 Owner wants the format check in CI for bpmn-js-data-simulation, gladly as its own PR, stacked sensibly.
- 2026-12-28 Owner decided that the AGENTS.md additions (process-engine-adapters-cib-seven, bpmn-js-data-simulation) and Oxlint in CI for brand-toolbox do not wait for miragon/actions.

- 2026-12-23 Owner: once he approves a task and its scope is clear and confirmed, I push and open the PR without asking again. Ask first only when the change is very large or questions are open. Merging was not part of this. · from: another agent
- 2026-12-23 Owner approved the plan: the rights in SOUL.md apply (what I may do without asking, what needs a yes per case, what never). The start rule "read and report only" is over. Bots were renamed: Dependo=Sprout, Flakino=Moody, Kehrwoche=Filch, Forki-Nator=Gred & Forge; the names in SOUL.md are right.
