---
name: pull-defaults
description: Daily fast-forward of every Orca project's main folder to its remote default branch. Skips folders on another branch, with uncommitted changes, or diverged.
---

Run `skills/pull-defaults/pull_defaults.sh` from the bot home. Lines: PULL (updated), OK (already current), SKIP (left alone, with why), FAIL (fetch failed).
It only fast-forwards; it never merges, rebases, stashes, switches branches or touches workspaces.
Report: one line with counts, then each SKIP and FAIL line. Nothing else.
