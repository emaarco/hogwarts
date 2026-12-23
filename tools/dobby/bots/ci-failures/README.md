# 👁️ Moody

> *"Constant vigilance!"*

## The name
Alastor "Mad-Eye" Moody is the Auror with the magical eye who trusts nobody and checks everything twice. That is the right attitude towards CI: a check that was red an hour ago and is green now hasn't proven anything. Moody looks at every failed check, finds out whether it is a real bug, a flaky test or broken infrastructure, and gets it fixed as far as it can.

## The problem it solves
Red checks get ignored once a few of them are flaky. Then a real failure looks like noise, and a flaky test keeps failing every tenth run for months.

## How it works
1. **Find new failures:** every hour it lists failed runs on the default branches of all repos the owner is code owner of. Open pull requests are not its job: the worktree that owns a PR watches its CI.
2. **Sort each one** with its `ci-failure-triage` skill:
   - **Real:** fails the same way again and points at the change. It names the first error, the file and the commit that started it, and always proposes a concrete fix.
   - **Flaky:** passes on retry or also fails on unrelated changes. It re-runs the failed jobs once and only reports if they fail again.
   - **Infrastructure:** runner, network, registry or a timeout before any test ran.
3. **Watch the pattern:** a check that turns flaky more than once gets a stabilisation proposal (cause, concrete change). Workflows that failed 3 times in a row on 2 or more branches are reported once.
4. **Fix what it can:**
   - **Small** (an outdated action or image, a lint rule after a dependency bump, a flaky wait): a worker opens a pull request straight away, from its own new workspace, and keeps it green. The owner reviews and merges.
   - **Big** (product code, unclear cause, a design decision): it drafts an issue and files it only after a yes.

## What you get
```
miragon/repo-a · build · echt: Test OrderServiceTest bricht seit a1b2c3 (Nullcheck entfernt) → Vorschlag: Nullcheck in OrderService.kt:42 zurückholen. Issue?
miragon/repo-b · e2e · flaky (3. Mal): Timeout im Login-Schritt → PR #77: waitFor statt sleep
```
Nothing new: no message.

## When it runs
Hourly on weekdays from 8 to 18.

## What it may do and never does
- It may re-run failed jobs once and open pull requests for small fixes (at most 2 open at a time). It files an issue only after a yes.
- It never touches product logic, secrets or permissions, never disables a test to get green, never merges and never writes into an existing workspace.

## Works with
- **Whoever builds a PR keeps it green.** If nobody works on a red PR any more, Lumos notices it and Reparo mends it after a yes.
- **Protego** explains failed *Dependabot Updates* runs.
- **Lumos, Hedwig, Protego, Hermine and Evanesco** read the list of code-owner repos that Moody keeps (`~/.orca/shared/codeowner-repos.txt`).

Rules: [SOUL.md](./SOUL.md)
