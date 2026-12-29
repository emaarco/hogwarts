# 🫧 Evanesco

> *"Evanesco!": and the botched potion is gone from the cauldron.*

## The name
*Evanesco* is the Vanishing Spell. In Potions class, Snape uses it to make Harry's failed potion disappear with a flick of the wand. Dependency exceptions are leftovers like that: an override, a pin or an ignored update was added once for a good reason, a security fix or a breaking change. Then it stays long after the reason is gone, and silently holds back updates. This bot makes them vanish, as soon as they are no longer needed.

## The problem it solves
Exceptions are easy to add and nobody removes them. A year later nobody knows why `dompurify` is forced to an old version or why Dependabot ignores every React major, and every one of them blocks updates or hides vulnerabilities.

## What counts as an exception
In every ecosystem, not just npm:
- **Forced versions:** npm/yarn/pnpm `overrides` and `resolutions`; Gradle `resolutionStrategy`, `strictly` and `!!` in `libs.versions.toml`; Maven `dependencyManagement` pins and `<exclusions>`; go `replace`; Cargo `[patch]`; uv/pip constraints.
- **Pins Dependabot can't see:** tool versions such as `ktlint { version.set(…) }` or `pitestVersion`, and deliberately held versions in workflows and Dockerfiles.
- **Ignored updates:** `ignore` entries in `.github/dependabot.yml`, Renovate `packageRules`.
- **Suppressed findings:** audit allowlists, `.snyk`, `.trivyignore`, dismissed Dependabot alerts.
- **Coverage gaps:** folders with a manifest that `dependabot.yml` doesn't watch at all.

## How it works
1. **Register:** for each exception it records why it exists (comment, `git log`, PR) and its **exit condition**, the concrete fact that would make it unnecessary, e.g. "mermaid allows dompurify ≥ 3.5".
2. **Daily check (09:00):** it checks every exit condition against the current `main`, the package registries and the GitHub Advisory Database. This runs after Sprout, so it also catches what today's updates made obsolete.
3. **Remove:** when a condition is met, a worker removes the exception in a PR. When it removes an `ignore` entry, it applies the previously ignored update in the same PR as proof. Before every PR it regenerates the lockfiles and runs the repo's build and tests.
4. **Monthly full scan:** it searches every code-owner repo for new or unregistered exceptions.

The goal is always removal, if needed by raising the parent package. Tightening a pin is only a last resort, when the pinned version has its own vulnerability.

## What you get
```
Entfernt: dompurify-Override in repo-a (mermaid 11.6 erlaubt 3.5) → PR #412
Bleibt: React-Major-Ignore in repo-b – wartet auf Excalidraw mit React 19
```

## When it runs
Exit conditions daily at 09:00; full scan on the 1st of each month.

## What it may do and never does
- It may open PRs that remove or tighten exceptions (signed, with an English description of the reason and the evidence).
- It never merges, never opens status issues and never touches Dependabot or Renovate PRs (that's Sprout).

## Works with
- **Sprout** merges the updates that often make an exception obsolete.
- **Protego** registers every override it proposes here, so the override doesn't become a permanent one.

Rules: [SOUL.md](./SOUL.md)
