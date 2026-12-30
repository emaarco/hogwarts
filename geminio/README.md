# 👯 Geminio

> *Geminio* — the Doubling Charm. One skill, and every harness has it.

**The skills of your Claude Code plugins, also in OpenCode, plus the list of plugins to set up the next Mac.**

You install and update plugins in Claude Code only. OpenCode understands the same `SKILL.md` format, but does not look into Claude Code's plugin folder. Geminio links each skill to a place OpenCode reads. Not a plugin: a small script that runs from a clone of this repo.

## 🪄 How it works

```text
Claude Code plugins ── geminio apply ──▶ ~/.agents/skills ──▶ OpenCode
        │
        └── geminio dump ──▶ skills.json ── geminio setup ──▶ the next Mac
```

- **Links, not copies.** `~/.agents/skills/clipboard` points to the installed plugin version. After a plugin update, `apply` moves the link.
- **Claude Code stays as it is.** Every command except `setup` only reads `~/.claude`, and Claude Code does not read `~/.agents/skills`.
- **Your own skills stay yours.** Geminio only changes links into Claude Code's plugin cache. If a name is taken, it reports `skipped`.

Only plugins that are enabled for your user count, not those of a single project.

## ⚡ Run

Needs Node 20+.

```sh
git clone https://github.com/emaarco/hogwarts.git
cd hogwarts
npx ./geminio status
npx ./geminio apply
```

| Command | Does |
|---|---|
| `geminio status` | Show what `apply` would change. |
| `geminio apply` | Add, update and remove the links. |
| `geminio dump` | Update the shared marketplaces in `skills.json` and name those that are not shared. |
| `geminio share <marketplace>` | Add a marketplace and its enabled plugins to `skills.json`. |
| `geminio setup` | Install everything from `skills.json` into Claude Code. Meant for a new Mac. |

`status` and `apply` exit with 1 when a skill was skipped, and every command exits with 2 on an error.

This repo is public, so nothing gets into `skills.json` before you `share` its marketplace. From then on, `dump` also adds its new plugins. To stop sharing one, delete its entry.

## 🧭 In OpenCode, by hand

You don't need Geminio for any of this:

| You want to | Do this |
|---|---|
| Use a skill | Mention it in the prompt: `@clipboard` |
| Add a single skill | `ln -s <skill-folder> ~/.agents/skills/<name>` |
| Add a whole folder of skills | Add its path to `skills` in `~/.config/opencode/opencode.json` |
| Hide a skill | Add `{ "action": "skill", "resource": "<name>", "effect": "deny" }` to `permissions` in the same file |

OpenCode also reads `~/.claude/skills`, including skills you switched off in Claude Code. Hide those with a `deny` rule.

Links only carry skills. The rest of a setup works like this:

| Part | In OpenCode |
|---|---|
| `~/.claude/CLAUDE.md` | Read as long as there is no `~/.config/opencode/AGENTS.md` |
| MCP servers | `opencode mcp add <name> --global --url <url>` |
| Subagents | Write them again in `~/.config/opencode/agents/<name>.md` |
| Hooks | No counterpart to link; needs an OpenCode plugin |

A skill can still rely on something only Claude Code has, such as `${CLAUDE_PLUGIN_ROOT}`. OpenCode finds such a skill, but parts of it may not work.

More in the OpenCode docs: [skills](https://opencode.ai/docs/skills/), [MCP servers](https://opencode.ai/docs/mcp-servers/), [instructions](https://opencode.ai/docs/instructions/).

## 🦉 Send an owl

Bugs and ideas are welcome as [issues](https://github.com/emaarco/hogwarts/issues/new/choose). To contribute, see [CONTRIBUTING.md](../CONTRIBUTING.md). Licensed under [MIT](../LICENSE).
