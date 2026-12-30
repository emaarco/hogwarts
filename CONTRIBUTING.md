# 🧹 Contributing

> _Every spell here started as a chore someone hit twice._

Bug reports, feature ideas and refactor proposals go to [issues](https://github.com/emaarco/hogwarts/issues/new/choose).

## 🗺️ Repository layout

```
hogwarts/
├── .claude-plugin/marketplace.json   # registers the plugin
├── .github/workflows/                # shared CI
├── felix-felicis/                    # the Claude Code plugin
├── protego-totalum/                  # tool: sandbox and secret protection
├── imperio/                          # tool: code style rules
├── dobby/                            # tool: Orca bots as code
├── accio-brew/                       # tool: Homebrew packages per Mac
└── geminio/                          # tool: plugin skills for other harnesses
```

Each tool is a self-contained npm package and not in the marketplace. The architecture and conventions of the plugin are in [AGENTS.md](AGENTS.md), those of a tool in its own `AGENTS.md`.

## 🪄 Adding a plugin

1. Create `<name>/` with its own `.claude-plugin/plugin.json`.
2. Add an entry to `.claude-plugin/marketplace.json`.
3. Add a job for it to `.github/workflows/validate-plugins.yml` and its folder to the `paths` of the skill validation there.
4. Put contributor notes in a section of `AGENTS.md`, not in the plugin folder, which ships to users.

## 🛠 Adding a tool

1. Create `<name>/` with a `package.json` (`bin`, `files`, `scripts.test`), an `AGENTS.md` and a `CLAUDE.md` that holds only `@AGENTS.md`.
2. Add a job that runs `npm test` in it to `.github/workflows/validate-plugins.yml`.
3. Add its folder to the npm `directories` in `.github/dependabot.yml`.
4. List it in the root `README.md`.

## 🎩 Validation

CI runs two actions of [Miragon/actions](https://miragon.github.io/actions/) on every pull request: `validate-claude-code-plugins` runs `claude plugin validate --strict` on the marketplace and every plugin, and `validate-agent-skills` checks the layout, frontmatter and length of each skill in `felix-felicis/`.

To check a plugin before you push, run `claude plugin validate --strict <name>`.
