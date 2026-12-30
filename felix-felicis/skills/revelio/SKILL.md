---
name: revelio
description: "List recent failed tool calls, rejections, auto-mode denials and API errors from this repo's Claude Code transcripts, or group the recurring ones and suggest a fix per pattern. Usage: /revelio [patterns] [last N | since … | in session …]"
argument-hint: "[patterns] [last N | since … | in session …]"
disable-model-invocation: true
allowed-tools: Bash(node:*), Bash(git rev-parse:*), Read
---

# /revelio

Reveal what failed in this repo, read straight from Claude Code's session transcripts.

Two modes:

- **Recent** (default): the latest failures as a table.
- **Patterns**: when the prompt says `patterns`, or asks what keeps failing or how to stop it. Failures that recur across sessions, each with a suggested fix.

## 1. Read the failures

Resolve the project root with `git rev-parse --show-toplevel`, otherwise the current working directory. Transcripts are stored per project root, so a git worktree has its own.

```bash
node "${CLAUDE_PLUGIN_ROOT}/skills/revelio/scripts/read-failures.mjs" --project "<root>" [--limit <n>] [--session <id>] [--since <iso>] [--until <iso>]
```

Outside Claude Code, use `scripts/read-failures.mjs` in this skill's folder instead of that path.

Take the limit, session id or time range from the user's prompt. Turn relative ranges ("since yesterday", "last hour") into ISO 8601 timestamps. Without a limit in the prompt, pass `--limit 20` in recent mode and no limit in patterns mode.

The script prints one JSON object per line, newest first: `timestamp`, `sessionId`, `kind`, `tool`, `input`, `error`.

If it prints nothing, reply with exactly this and stop:

> Nothing to reveal — the transcripts are quiet.

## 2a. Recent: render a compact table

Columns: `time` | `session` | `kind` | `tool` | `summary`

- `time`: `YYYY-MM-DD HH:MM` in local time
- `session`: first 8 characters of `sessionId`
- `kind`: `tool-error`, `user-rejected`, `automode-blocked`, `api-error`, or whatever other kind the script reports
- `tool`: `tool`, or `—`
- `summary`: the first meaningful line of `error`, at most 80 characters; for a Bash failure, prefix the command from `input`

End with one line: `N failures shown. Transcripts older than cleanupPeriodDays (default 30) are gone.`

## 2b. Patterns: group and suggest a fix

A pattern is the same failure in at least two sessions. Drop single-session failures. Group by `kind` + `tool` + what failed, normalised so incidental details don't split a group:

- Bash: the command's program and subcommand (`pnpm test`, `docker build`), plus the error's first line with paths, ids and numbers stripped
- File tools: the path or glob that failed, plus the error's first line
- `user-rejected` / `automode-blocked`: the tool and the command or path that was denied
- `api-error`: the error code (`rate_limit`, `authentication_failed`, …)

Pick the lever that would stop each pattern, and name the concrete change:

- **Sharpen a skill or CLAUDE.md** — the agent keeps using a wrong command, flag, or path. Say what to write and where.
- **Add a hook** — a check that should run before the tool call (`PreToolUse`) or block it outright.
- **Adjust a permission** — the same safe action is rejected or auto-mode-blocked again and again: allow it in `.claude/settings.json`. If the denial is right, say the agent needs to learn to stop trying.
- **Fix the environment** — a missing tool, a dead service, an expired login.

Read the repo's `CLAUDE.md` or the relevant skill before suggesting a change to it.

Sort by number of sessions, most first. For each pattern:

```
### <short name> — <N> failures in <S> sessions, last <YYYY-MM-DD>
kind/tool: <kind> / <tool>
example: <one representative error, max 120 chars>
fix: <lever> — <the concrete change>
```

End with one line: `Transcripts older than cleanupPeriodDays (default 30) are gone, so patterns only cover that window.`
