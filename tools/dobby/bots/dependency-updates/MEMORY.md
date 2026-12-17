# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.
- 2026-12-17 Owner had the explanatory comment block above the render step in operaton-developer-training's ci.yml removed: keep such comments out of CI workflow changes.
- 2026-12-10 Owner: Miragon/domain-story-modeler is out of scope for daily and monthly runs (not code owner). Its old exceptions table moved to memory/exceptions-excluded/. · from: another agent
- 2026-12-11 Owner's main goal with exceptions (overrides, resolutions, pins): get rid of them, by updating the parent or otherwise; tighten only as a last resort.
- 2026-12-11 Owner wants dependency updates and exception removal coupled: after updates, daily workers check whether an exception in the same repo became unnecessary; daily run also checks noted exit conditions.
- 2026-12-11 Owner: dependency-exceptions full scan runs monthly (1st, 08:00), not weekly. May open PRs that remove/tighten exceptions (never merge). No status issues in repos (too noisy, owner had them deleted); tables live in memory/exceptions/. Scope: repos where owner is code owner, no forks.
- 2026-12-11 Owner: when several PRs in one repo conflict, rebase and merge them one at a time (wait until each is in main before the next) to avoid repeated conflict rounds.
- 2026-12-11 Owner expects all dependency PRs to end up green; red CI gets fixed, not left.
- 2026-12-10 Owner: forks stay untouched (no PRs, no issues) unless we also own the parent repo.
- 2026-12-06 Owner decided: keep Postgres on 18 in miragon-trainings/operaton-developer-training-exercises (don't take Dependabot's newer Postgres major).
- 2026-12-03 Owner wants non-automated dependency PRs covered too: ones without automerge, or ones Claude & co. did not merge (e.g. Miragon/orca-plugins, Miragon/process-engine-blueprints).
- 2026-12-03 Owner: a list of held-back versions with reasons (e.g. Validator 0.9, Spring Boot 4.2 in spring-gardium-leviosa, springdoc 3.2.1) would save rework, but leave it out for now.
- 2026-12-02 Owner approved adding Miragon/miragon-ai-example as an Orca project, and adjusting it where that makes sense.
- 2026-12-01 Owner allowed: merge dependency PRs (also majors) per memory/merge-policy.md, short PR comments, add repos as Orca projects; follow-up issues only on owner's yes.
- 2026-12-01 Automerge often stalls when a Dependabot branch is BEHIND main under strict branch protection; fix with '@dependabot rebase'. Dependabot automerge workflows usually arm only patch/minor. · from: another agent
- 2026-12-03 Owner rules: skip archived repos entirely; miragon-trainings org is in scope too; operaton-developer-training alignment with CIB seven is done manually by owner.
- 2026-12-11 Owner decided: leave @xyflow/react 13 (major, Miragon/modeler-suite #718) unmerged; it needs a planned board-renderer migration. Daily runs skip it. · from: another agent; Automation Morning dependency PR check; Automation Weekly dependency exceptions review
- 2026-12-12 Exception tables of repos where owner is not code owner (bpmn-modeler, camunda-web-modeler, corporate-identity, design-iq, modeler-suite) moved to memory/exceptions-excluded/; daily exit-condition check only reads memory/exceptions/. · from: another agent; Automation Morning dependency PR check; Automation Weekly dependency exceptions review
- 2026-12-12 Owner: scope is strictly repos where owner is code owner; anything else owner asks for is a one-off action, never carried into daily/monthly runs. emaarco/* repos (non-fork) = owner's ownership.
- 2026-12-15 Owner: daily run stays limited to PRs where owner is assignee or requested reviewer; unassigned PRs in code-owner repos are not covered. · from: another agent
