## Task: review dependency exceptions in this repository

Exceptions are anything that overrides what the package manager or update bot would do. Each was added for a then-valid reason (security fix, breaking change, bug, incompatibility) and may have outlived it. Find every one, check whether its reason still holds, and remove or tighten the ones you can.

### What counts (open list: add any other mechanism that does the same)
- Forced/replaced versions: JS `resolutions`, `overrides`, `pnpm.overrides` / pnpm-workspace.yaml `overrides`, `packageExtensions`, `patchedDependencies`, `patch:` protocol. Gradle `resolutionStrategy.force`, `eachDependency { useVersion }`, `dependencySubstitution`, constraints with `strictly`/`because`, `exclude` on dependencies/configurations, `{ strictly }` / `!!` in version catalogs, enforced platforms. Maven `dependencyManagement` entries pinning transitives, `<exclusions>`, enforcer `bannedDependencies`. go.mod `replace`/`exclude`, Cargo `[patch]`, Python `override-dependencies` / constraints files (uv, pip, Poetry), Dockerfile version pins set because of a bug.
- Ignored updates: Dependabot `ignore` (names, `versions`, `update-types`); Renovate `packageRules` with `enabled: false`, `allowedVersions`, `matchUpdateTypes` limits, `ignoreDeps`.
- Suppressed advisories/findings: `npmAuditIgnoreAdvisories` in .yarnrc.yml, audit-ci allowlists, `.snyk`, `.trivyignore`, osv-scanner ignores, OWASP dependency-check suppressions, dismissed Dependabot alerts (`gh api repos/<o>/<r>/dependabot/alerts?state=dismissed`).
Search the whole repo, not only the root build file; skip node_modules, build, target, .gradle and other generated/vendored dirs.

### Per exception
1. Why it exists: adjacent comment, `git log -S'<name>' -- <file>`, commit message, linked PR/issue. One sentence.
2. Exit condition: the concrete fact that would make it unnecessary (e.g. "parent X depends on Y >= 3.5.0", "GHSA-… has a patched version in our range", "library Z 5.x works with our code").
3. Is it met now? Use the ecosystem tools (`yarn why`, `npm ls`, `pnpm why`, `gradle dependencies`/`dependencyInsight`, `mvn dependency:tree`, `go mod why`, `cargo tree`), registry latest versions and changelogs, and the GitHub Advisory DB:
   `gh api graphql -f query='{securityVulnerabilities(ecosystem:<NPM|MAVEN|GO|RUST|PIP|…>, package:"<name>", first:50){nodes{advisory{ghsaId summary} vulnerableVersionRange firstPatchedVersion{identifier}}}}'`
   For an ignored update, check whether the update applies and the repo's checks pass with it.
4. Outcome. Goal (owner, 2026-12-10): get rid of exceptions. Always try Remove first, including via an update path: bump the parent that ships the fix (same major), or another route. Tighten only when no removal path exists and the pinned version has an open advisory; then the PR body says what is still missing for removal.
   - Remove: exit condition met. Delete it, bump the dependency that makes it unnecessary if needed. Removing an ignore entry: apply the update in the same PR as proof.
   - Tighten: still needed but should change (pinned version has its own advisory, ignore covers more than needed, a suppressed advisory now has a fix). Smallest change that fixes it.
   - Keep: reason still holds. Change nothing in code except adding a short comment with reason and exit condition next to it if none exists (in a PR only if you are opening one for this repo anyway).
   - Unclear: reason not found, or removal changes behaviour you can't verify. Don't touch it; report it.

### Verify before any PR
Regenerate lockfiles / resolved trees with the ecosystem tool. Check the resolved version is the expected one and no version with an open advisory remains. Run the repo's checks (build, lint, typecheck, tests, plus E2E if CI runs them; find them in build scripts and CI workflows). If a check fails, open no PR: report the exception as unclear with the failing output.

### Output
- Remove/Tighten: one PR per exception; combine only when they share one cause (e.g. one upstream release makes three obsolete). Conventional Commits title, e.g. `fix(deps): drop dompurify resolution now that monaco-editor ships a patched version` or `chore(deps): stop ignoring jackson 3.x updates`. Body in English (use the `miragon-github:write-pr-description` skill): original reason, evidence the exit condition is met, the change, how you verified. Signed commits. Before opening, search for your own existing open PR for the same exception (`gh pr list --search '<package> in:title' --author @me`) and update it instead of opening a duplicate.
- Keep/Unclear: no PR and no issue (owner decision 2026-12-10: issues are too noisy). Put the full table (kind, file, package, original reason, exit condition, current state, outcome, PR link) in your final report. The previous table for this repo, if any, is in the spec below; update it. Note where an override only applies in this repo but the affected package reaches consumers of a published library.
- Never merge. Never raise a direct dependency across a major version, unless you are removing an ignore entry that exists for exactly that major.
- Do nothing else outside this repo's PRs.

### Report back
Per exception: kind, file, package, outcome, PR link if any. List removals first; for Tighten/Keep state the concrete exit condition. Plus the full table as Markdown.
