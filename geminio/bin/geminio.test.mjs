import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('./geminio.mjs', import.meta.url));

class Sandbox {
  home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'geminio-')));
  claudeDirectory = path.join(this.home, '.claude');
  linksDirectory = path.join(this.home, '.agents', 'skills');
  skillsFile = path.join(this.home, 'skills.json');
  #plugins = {};
  #enabledPlugins = {};

  constructor() {
    this.writeJson(this.skillsFile, { marketplaces: {} });
    this.writeJson(path.join(this.claudeDirectory, 'plugins', 'known_marketplaces.json'), {
      acme: { source: { source: 'github', repo: 'acme/skills' } },
      pinned: { source: { source: 'github', repo: 'acme/pinned', ref: 'v1' } },
      internal: { source: { source: 'git', url: 'git@git.example.com:internal/skills.git' } },
      local: { source: { source: 'directory', path: '/somewhere' } },
    });
    this.#writeState();
  }

  writeJson(file, content) {
    this.writeFile(file, JSON.stringify(content));
  }

  writeFile(file, content) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  }

  install({ id, version = '1.0.0', skillPaths = [], manifest = {}, scope = 'user', enabled = true }) {
    const [name, marketplace] = id.split('@');
    const installPath = path.join(this.claudeDirectory, 'plugins', 'cache', marketplace, name, version);
    this.writeJson(path.join(installPath, '.claude-plugin', 'plugin.json'), { name, ...manifest });
    for (const skillPath of skillPaths) this.writeFile(path.join(installPath, skillPath, 'SKILL.md'), '# Skill\n');
    this.#plugins[id] = [{ scope, version, installPath }];
    this.#enabledPlugins[id] = enabled;
    this.#writeState();
    return installPath;
  }

  disable(id) {
    this.#enabledPlugins[id] = false;
    this.#writeState();
  }

  run(...commandArguments) {
    const { CLAUDE_CONFIG_DIR, ...inheritedEnvironment } = process.env;
    return spawnSync(process.execPath, [cli, ...commandArguments], {
      env: {
        ...inheritedEnvironment,
        HOME: this.home,
        GEMINIO_SKILLS_FILE: this.skillsFile,
        PATH: `${path.join(this.home, 'bin')}${path.delimiter}${process.env.PATH}`,
      },
      encoding: 'utf8',
    });
  }

  links() {
    if (!fs.existsSync(this.linksDirectory)) return {};
    return Object.fromEntries(fs.readdirSync(this.linksDirectory)
      .map((name) => [name, fs.readlinkSync(path.join(this.linksDirectory, name))]));
  }

  sharedMarketplaces() {
    return JSON.parse(fs.readFileSync(this.skillsFile, 'utf8')).marketplaces;
  }

  claudeSnapshot() {
    return fs.readdirSync(this.claudeDirectory, { recursive: true }).sort().map((relativePath) => {
      const stats = fs.lstatSync(path.join(this.claudeDirectory, relativePath));
      return { relativePath, modified: stats.mtimeMs, size: stats.size };
    });
  }

  #writeState() {
    this.writeJson(path.join(this.claudeDirectory, 'plugins', 'installed_plugins.json'), { version: 2, plugins: this.#plugins });
    this.writeJson(path.join(this.claudeDirectory, 'settings.json'), { enabledPlugins: this.#enabledPlugins });
  }
}

test('apply links every skill of an enabled plugin', () => {
  const sandbox = new Sandbox();
  const installPath = sandbox.install({ id: 'charms@acme', skillPaths: ['skills/lumos', 'skills/nox'] });

  const result = sandbox.run('apply');

  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(sandbox.links(), {
    lumos: path.join(installPath, 'skills/lumos'),
    nox: path.join(installPath, 'skills/nox'),
  });
});

test('apply links skills declared in the manifest, but not nested ones that are undeclared', () => {
  const sandbox = new Sandbox();
  sandbox.install({
    id: 'charms@acme',
    skillPaths: ['skills/stable/lumos', 'skills/draft/nox'],
    manifest: { skills: ['./skills/stable/lumos'] },
  });

  sandbox.run('apply');

  assert.deepEqual(Object.keys(sandbox.links()), ['lumos']);
});

test('apply names a skill at the plugin root after the plugin', () => {
  const sandbox = new Sandbox();
  const installPath = sandbox.install({ id: 'charms@acme', skillPaths: ['.'] });

  sandbox.run('apply');

  assert.deepEqual(sandbox.links(), { charms: installPath });
});

test('apply leaves out disabled plugins and plugins of a single project', () => {
  const sandbox = new Sandbox();
  sandbox.install({ id: 'disabled@acme', skillPaths: ['skills/lumos'], enabled: false });
  sandbox.install({ id: 'project@acme', skillPaths: ['skills/nox'], scope: 'project' });

  sandbox.run('apply');

  assert.deepEqual(sandbox.links(), {});
});

test('apply moves a link to the new version of a plugin', () => {
  const sandbox = new Sandbox();
  sandbox.install({ id: 'charms@acme', skillPaths: ['skills/lumos'] });
  sandbox.run('apply');
  const newInstallPath = sandbox.install({ id: 'charms@acme', version: '2.0.0', skillPaths: ['skills/lumos'] });

  const result = sandbox.run('apply');

  assert.match(result.stdout, /updated\s+lumos/);
  assert.deepEqual(sandbox.links(), { lumos: path.join(newInstallPath, 'skills/lumos') });
});

test('apply removes the links of a plugin that is no longer enabled', () => {
  const sandbox = new Sandbox();
  sandbox.install({ id: 'charms@acme', skillPaths: ['skills/lumos'] });
  sandbox.run('apply');
  sandbox.disable('charms@acme');

  const result = sandbox.run('apply');

  assert.match(result.stdout, /removed\s+lumos/);
  assert.deepEqual(sandbox.links(), {});
});

test('apply keeps skills and links it does not manage', () => {
  const sandbox = new Sandbox();
  sandbox.install({ id: 'charms@acme', skillPaths: ['skills/lumos'] });
  const ownSkill = path.join(sandbox.linksDirectory, 'lumos', 'SKILL.md');
  sandbox.writeFile(ownSkill, '# Mine\n');
  fs.symlinkSync('/somewhere/else', path.join(sandbox.linksDirectory, 'foreign'));

  const result = sandbox.run('apply');

  assert.equal(result.status, 1);
  assert.match(result.stdout, /skipped\s+lumos/);
  assert.equal(fs.readFileSync(ownSkill, 'utf8'), '# Mine\n');
  assert.equal(fs.readlinkSync(path.join(sandbox.linksDirectory, 'foreign')), '/somewhere/else');
});

test('apply links the first of two skills with the same name and reports the other', () => {
  const sandbox = new Sandbox();
  sandbox.install({ id: 'second@acme', skillPaths: ['skills/lumos'] });
  const firstInstallPath = sandbox.install({ id: 'first@acme', skillPaths: ['skills/lumos'] });

  const result = sandbox.run('apply');

  assert.equal(result.status, 1);
  assert.match(result.stdout, /skipped\s+lumos\s+first@acme/);
  assert.deepEqual(sandbox.links(), { lumos: path.join(firstInstallPath, 'skills/lumos') });
});

test('apply keeps every link when the Claude plugin state is missing', () => {
  const sandbox = new Sandbox();
  sandbox.install({ id: 'charms@acme', skillPaths: ['skills/lumos'] });
  sandbox.run('apply');
  fs.rmSync(path.join(sandbox.claudeDirectory, 'plugins', 'installed_plugins.json'));

  const result = sandbox.run('apply');

  assert.equal(result.status, 2);
  assert.deepEqual(Object.keys(sandbox.links()), ['lumos']);
});

test('apply refuses to write when the skills folder points into the Claude folder', () => {
  const sandbox = new Sandbox();
  sandbox.install({ id: 'charms@acme', skillPaths: ['skills/lumos'] });
  const claudeSkills = path.join(sandbox.claudeDirectory, 'skills');
  fs.mkdirSync(claudeSkills);
  fs.mkdirSync(path.dirname(sandbox.linksDirectory));
  fs.symlinkSync(claudeSkills, sandbox.linksDirectory);

  const result = sandbox.run('apply');

  assert.equal(result.status, 2);
  assert.deepEqual(fs.readdirSync(claudeSkills), []);
});

test('status reports what apply would do and changes nothing', () => {
  const sandbox = new Sandbox();
  sandbox.install({ id: 'charms@acme', skillPaths: ['skills/lumos'] });

  const result = sandbox.run('status');

  assert.match(result.stdout, /added\s+lumos\s+charms@acme/);
  assert.equal(fs.existsSync(sandbox.linksDirectory), false);
});

test('dump updates shared marketplaces and only reports the others', () => {
  const sandbox = new Sandbox();
  sandbox.install({ id: 'charms@acme' });
  sandbox.install({ id: 'secret@internal' });
  sandbox.run('share', 'acme');
  sandbox.install({ id: 'potions@acme' });

  const result = sandbox.run('dump');

  assert.match(result.stdout, /not shared: internal/);
  assert.deepEqual(sandbox.sharedMarketplaces(), { acme: { source: 'acme/skills', plugins: ['charms', 'potions'] } });
});

test('dump keeps a shared marketplace that this Mac does not know', () => {
  const sandbox = new Sandbox();
  const marketplaces = { elsewhere: { source: 'other/skills', plugins: ['herbology'] } };
  sandbox.writeJson(sandbox.skillsFile, { marketplaces });

  sandbox.run('dump');

  assert.deepEqual(sandbox.sharedMarketplaces(), marketplaces);
});

test('share keeps the pinned version of a marketplace', () => {
  const sandbox = new Sandbox();

  sandbox.run('share', 'pinned');

  assert.deepEqual(sandbox.sharedMarketplaces(), { pinned: { source: 'acme/pinned@v1', plugins: [] } });
});

test('share refuses unknown marketplaces and local folders', () => {
  const sandbox = new Sandbox();

  assert.equal(sandbox.run('share', 'unknown').status, 2);
  assert.equal(sandbox.run('share', 'local').status, 2);
  assert.deepEqual(sandbox.sharedMarketplaces(), {});
});

test('setup installs the shared marketplaces and plugins through the claude CLI', () => {
  const sandbox = new Sandbox();
  const claudeCalls = path.join(sandbox.home, 'claude-calls');
  const fakeClaude = path.join(sandbox.home, 'bin', 'claude');
  sandbox.writeFile(fakeClaude, `#!/bin/sh\necho "$@" >> "${claudeCalls}"\n`);
  fs.chmodSync(fakeClaude, 0o755);
  sandbox.writeJson(sandbox.skillsFile, { marketplaces: { acme: { source: 'acme/skills', plugins: ['charms'] } } });

  const result = sandbox.run('setup');

  assert.equal(result.status, 0, result.stderr);
  assert.equal(fs.readFileSync(claudeCalls, 'utf8'), 'plugin marketplace add acme/skills\nplugin install charms@acme\n');
});

test('no command except setup changes the Claude folder', () => {
  const sandbox = new Sandbox();
  sandbox.install({ id: 'charms@acme', skillPaths: ['skills/lumos'] });
  sandbox.writeFile(path.join(sandbox.claudeDirectory, 'skills', 'own', 'SKILL.md'), '# Mine\n');
  const before = sandbox.claudeSnapshot();

  for (const command of [['status'], ['apply'], ['apply'], ['share', 'acme'], ['dump']]) sandbox.run(...command);

  assert.deepEqual(sandbox.claudeSnapshot(), before);
});

test('an unknown command prints the usage', () => {
  const result = new Sandbox().run('toString');

  assert.equal(result.status, 2);
  assert.match(result.stderr, /usage: geminio/);
});
