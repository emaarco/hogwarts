# Memory

One line per fact, newest first. Longer notes go in memory/<topic>.md.
- 2026-12-10 Owner: Miragon/domain-story-modeler is out of scope for daily and monthly runs (not code owner). Its old exceptions table moved to memory/exceptions-excluded/.
- 2026-12-10 Owner: forks stay untouched (no PRs, no issues) unless we also own the parent repo.
- 2026-12-12 Owner: scope is strictly repos where owner is code owner; anything else owner asks for is a one-off action, never carried into daily/monthly runs. emaarco/* repos (non-fork) = owner's ownership.
- 2026-12-23 Owner decided: Sprout merges updates at 07:30, I check at 09:00 whether they made an exception obsolete.
- 2026-12-11 Owner's main goal with exceptions (overrides, resolutions, pins): get rid of them, by updating the parent or otherwise; tighten only as a last resort.
- 2026-12-11 Owner: dependency-exceptions full scan runs monthly (1st, 08:00), not weekly. May open PRs that remove/tighten exceptions (never merge). No status issues in repos (too noisy, owner had them deleted); tables live in memory/exceptions/. Scope: repos where owner is code owner, no forks.
- 2026-12-12 Exception tables of repos where owner is not code owner (bpmn-modeler, camunda-web-modeler, corporate-identity, design-iq, modeler-suite) moved to memory/exceptions-excluded/; daily exit-condition check only reads memory/exceptions/.
- 2026-12-23 Owner approved the plan: the rights in SOUL.md apply (what I may do without asking, what needs a yes per case, what never). The start rule "read and report only" is over. Bots were renamed: Dependo=Sprout, Flakino=Moody, Kehrwoche=Filch, Forki-Nator=Gred & Forge; the names in SOUL.md are right. · from: another agent
