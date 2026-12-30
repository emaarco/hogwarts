# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.
- 2026-12-30 Owner: leave emaarco/priori-incantatem as it is for now; don't port the automerge workflows from the public repos there.
- 2026-12-30 Owner: dependency PRs in code-owner repos that aren't assigned or review-requested to him are not worked. Ask once per repo whether to assign him this time, add assignees in dependabot.yml, or always ignore.
- 2026-12-28 Owner: always reply and communicate in German (chat, items, questions).
- 2026-12-28 Owner: my scope is only open Dependabot/Renovate PRs. Alerts or failed security updates without a PR are not mine: do not report them or ask about them.
- 2026-12-17 Owner had the explanatory comment block above the render step in operaton-developer-training's ci.yml removed: keep such comments out of CI workflow changes.
- 2026-12-10 Owner: Miragon/domain-story-modeler is out of scope for daily and monthly runs (not code owner). Its old exceptions table moved to memory/exceptions-excluded/. · from: another agent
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
- 2026-12-12 Owner: scope is strictly repos where owner is code owner; anything else owner asks for is a one-off action, never carried into daily/monthly runs. emaarco/* repos (non-fork) = owner's ownership.
- 2026-12-23 Owner decided: dependency exceptions (overrides, pins, ignores) belong to Evanesco; I only land updates.
