import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('./dobby.mjs', import.meta.url));

// A scratch setup: Orca's bots folder, a git repo as sync folder, a local declined file and a fake `orca` CLI.
function createSandbox() {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'dobby-cli-'));
  const sandbox = {
    orcaBotsDir: path.join(directory, 'orca-bots'),
    syncDir: path.join(directory, 'repo'),
    declinedFile: path.join(directory, 'local', 'declined-bots.json'),
    binDir: path.join(directory, 'bin'),
  };
  fs.mkdirSync(sandbox.syncDir);
  fs.mkdirSync(sandbox.binDir);
  const fakeOrca = path.join(sandbox.binDir, 'orca');
  fs.writeFileSync(fakeOrca, '#!/bin/sh\necho \'{"result":{"automations":[]}}\'\n');
  fs.chmodSync(fakeOrca, 0o755);
  git(sandbox, 'init', '--quiet');
  return sandbox;
}

function git(sandbox, ...args) {
  execFileSync('git', ['-c', 'user.name=test', '-c', 'user.email=test@example.com', ...args], { cwd: sandbox.syncDir });
}

function addOrcaBot(sandbox, slug, name = slug) {
  const botDir = path.join(sandbox.orcaBotsDir, slug);
  fs.mkdirSync(botDir, { recursive: true });
  fs.writeFileSync(path.join(botDir, 'bot.json'), JSON.stringify({ id: `id-${slug}`, name, agent: 'claude' }));
  fs.writeFileSync(path.join(botDir, 'SOUL.md'), `# ${slug}\n`);
}

function runDobby(sandbox, ...args) {
  return spawnSync('node', [cli, ...args], {
    env: {
      ...process.env,
      PATH: `${sandbox.binDir}${path.delimiter}${process.env.PATH}`,
      DOBBY_ORCA_BOTS_DIR: sandbox.orcaBotsDir,
      DOBBY_SYNC_DIR: sandbox.syncDir,
      DOBBY_DECLINED_FILE: sandbox.declinedFile,
    },
    encoding: 'utf8',
  });
}

test('pending lists local bots that are neither approved nor declined, one per line', () => {
  const sandbox = createSandbox();
  for (const slug of ['ci-watcher', 'new-bot', 'private-bot']) addOrcaBot(sandbox, slug);
  runDobby(sandbox, 'approve', 'ci-watcher');
  runDobby(sandbox, 'decline', 'private-bot');

  assert.equal(runDobby(sandbox, 'pending').stdout, 'new-bot\n');
});

test('decline keeps the slug out of the sync folder', () => {
  const sandbox = createSandbox();
  addOrcaBot(sandbox, 'private-bot');

  runDobby(sandbox, 'decline', 'private-bot');
  runDobby(sandbox, 'export');

  assert.match(fs.readFileSync(sandbox.declinedFile, 'utf8'), /private-bot/);
  assert.equal(fs.existsSync(path.join(sandbox.syncDir, 'synced-bots.json')), false);
  assert.equal(fs.existsSync(path.join(sandbox.syncDir, 'bots', 'private-bot')), false);
});

test('export prints only the approved bots it exported', () => {
  const sandbox = createSandbox();
  addOrcaBot(sandbox, 'ci-watcher');
  addOrcaBot(sandbox, 'private-bot');
  runDobby(sandbox, 'approve', 'ci-watcher');

  const result = runDobby(sandbox, 'export');

  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, 'exported ci-watcher\n');
});

test('precheck exits 0 when export changed the bots folder', () => {
  const sandbox = createSandbox();
  addOrcaBot(sandbox, 'ci-watcher');
  runDobby(sandbox, 'approve', 'ci-watcher');

  const result = runDobby(sandbox, 'precheck');

  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, '');
});

test('precheck exits non-zero when nothing changed and nothing is pending', () => {
  const sandbox = createSandbox();
  addOrcaBot(sandbox, 'ci-watcher');
  runDobby(sandbox, 'approve', 'ci-watcher');
  runDobby(sandbox, 'export');
  git(sandbox, 'add', '.');
  git(sandbox, 'commit', '--quiet', '-m', 'sync');

  const result = runDobby(sandbox, 'precheck');

  assert.notEqual(result.status, 0);
  assert.equal(result.stdout, '');
});

test('precheck stays quiet for a synced bot whose name differs from its slug', () => {
  const sandbox = createSandbox();
  addOrcaBot(sandbox, 'ci-watcher', 'Night Watch');
  runDobby(sandbox, 'approve', 'ci-watcher');
  runDobby(sandbox, 'export');
  git(sandbox, 'add', '.');
  git(sandbox, 'commit', '--quiet', '-m', 'sync');

  assert.equal(runDobby(sandbox, 'precheck').status, 1);
  assert.equal(runDobby(sandbox, 'pending').stdout, '');
});

test('precheck exits 0 when a bot is pending even though nothing changed', () => {
  const sandbox = createSandbox();
  addOrcaBot(sandbox, 'ci-watcher');
  runDobby(sandbox, 'approve', 'ci-watcher');
  runDobby(sandbox, 'export');
  git(sandbox, 'add', '.');
  git(sandbox, 'commit', '--quiet', '-m', 'sync');
  addOrcaBot(sandbox, 'new-bot');

  assert.equal(runDobby(sandbox, 'precheck').status, 0);
});

test('an unknown command prints the usage and fails', () => {
  const sandbox = createSandbox();

  const result = runDobby(sandbox, 'install');

  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /usage: dobby/);
});
