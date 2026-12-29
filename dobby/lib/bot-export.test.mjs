import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { BotExport } from './bot-export.mjs';

function createOrcaBot(orcaBotsDir, slug, name = slug) {
  const botDir = path.join(orcaBotsDir, slug);
  fs.mkdirSync(path.join(botDir, 'memory', 'journal'), { recursive: true });
  fs.mkdirSync(path.join(botDir, 'skills', 'triage'), { recursive: true });
  fs.writeFileSync(path.join(botDir, 'bot.json'), JSON.stringify({ id: `id-${slug}`, name, agent: 'claude', avatar: '🤖' }));
  fs.writeFileSync(path.join(botDir, 'SOUL.md'), `# ${slug}\n`);
  fs.writeFileSync(path.join(botDir, 'AGENTS.md'), 'managed by Orca\n');
  fs.writeFileSync(path.join(botDir, 'memory', 'rules.md'), 'a rule\n');
  fs.writeFileSync(path.join(botDir, 'memory', 'last-check.txt'), 'cursor\n');
  fs.writeFileSync(path.join(botDir, 'memory', 'journal', 'run.md'), 'journal\n');
  fs.writeFileSync(path.join(botDir, 'skills', 'triage', 'SKILL.md'), 'skill\n');
}

function createBotExport() {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'dobby-export-'));
  const orcaBotsDir = path.join(directory, 'orca-bots');
  const repoBotsDir = path.join(directory, 'repo', 'bots');
  createOrcaBot(orcaBotsDir, 'ci-watcher');
  createOrcaBot(orcaBotsDir, 'private-bot');
  const automations = [
    { name: 'Watch CI', prompt: 'p', agentId: 'claude', rrule: '0 9 * * 1', bot: { botId: 'id-ci-watcher', runsIn: 'new', resultsTo: 'chat' } },
    { name: 'Private run', prompt: 'p', agentId: 'claude', rrule: '0 9 * * 1', bot: { botId: 'id-private-bot', runsIn: 'new', resultsTo: 'chat' } },
  ];
  const botExport = new BotExport({ orcaBotsDir, repoBotsDir, listAutomations: () => automations });
  return { botExport, orcaBotsDir, repoBotsDir };
}

test('exports an approved bot without Orca-managed files and machine-local state', () => {
  const { botExport, repoBotsDir } = createBotExport();

  botExport.run(['ci-watcher']);

  const botDir = path.join(repoBotsDir, 'ci-watcher');
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(botDir, 'bot.json'), 'utf8')), { slug: 'ci-watcher', name: 'ci-watcher', agent: 'claude', avatar: '🤖' });
  assert.deepEqual(fs.readdirSync(botDir).sort(), ['SOUL.md', 'automations.json', 'bot.json', 'memory', 'skills']);
  assert.deepEqual(fs.readdirSync(path.join(botDir, 'memory')), ['rules.md']);
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(botDir, 'automations.json'), 'utf8')).map((automation) => automation.name), ['Watch CI']);
});

test('does not export a bot that is not approved', () => {
  const { botExport, repoBotsDir } = createBotExport();

  const exportedSlugs = botExport.run(['ci-watcher']);

  assert.deepEqual(exportedSlugs, ['ci-watcher']);
  assert.deepEqual(fs.readdirSync(repoBotsDir), ['ci-watcher']);
});

test('removes the folder of a bot that is no longer approved', () => {
  const { botExport, repoBotsDir } = createBotExport();
  botExport.run(['ci-watcher', 'private-bot']);

  botExport.run(['ci-watcher']);

  assert.deepEqual(fs.readdirSync(repoBotsDir), ['ci-watcher']);
});

test('lists only local folders that hold a bot.json', () => {
  const { botExport } = createBotExport();

  assert.deepEqual(botExport.localBotSlugs(), ['ci-watcher', 'private-bot']);
});

test('names the repo folder after the bot and keeps returning its slug', () => {
  const { botExport, orcaBotsDir, repoBotsDir } = createBotExport();
  createOrcaBot(orcaBotsDir, 'ci-watcher', 'Salt & Pepper');

  const exportedSlugs = botExport.run(['ci-watcher']);

  assert.deepEqual(exportedSlugs, ['ci-watcher']);
  assert.deepEqual(fs.readdirSync(repoBotsDir), ['salt-and-pepper']);
});

test('moves the repo folder when a bot is renamed', () => {
  const { botExport, orcaBotsDir, repoBotsDir } = createBotExport();
  botExport.run(['ci-watcher']);
  createOrcaBot(orcaBotsDir, 'ci-watcher', 'Night Watch');

  botExport.run(['ci-watcher']);

  assert.deepEqual(fs.readdirSync(repoBotsDir), ['night-watch']);
});

test('keeps the renamed folder of an approved bot that is missing on this computer', () => {
  const { botExport, orcaBotsDir, repoBotsDir } = createBotExport();
  createOrcaBot(orcaBotsDir, 'ci-watcher', 'Night Watch');
  botExport.run(['ci-watcher']);
  fs.rmSync(path.join(orcaBotsDir, 'ci-watcher'), { recursive: true });

  botExport.run(['ci-watcher']);

  assert.deepEqual(fs.readdirSync(repoBotsDir), ['night-watch']);
});

test('refuses two bots with the same folder name and leaves the repo untouched', () => {
  const { botExport, orcaBotsDir, repoBotsDir } = createBotExport();
  botExport.run(['ci-watcher', 'private-bot']);
  createOrcaBot(orcaBotsDir, 'private-bot', 'CI Watcher');

  assert.throws(() => botExport.run(['ci-watcher', 'private-bot']), /ci-watcher and private-bot/);
  assert.deepEqual(fs.readdirSync(repoBotsDir), ['ci-watcher', 'private-bot']);
});

test('touches nothing next to the bots folder', () => {
  const { botExport, repoBotsDir } = createBotExport();
  const avatar = path.join(repoBotsDir, '..', 'avatars', 'ci-watcher.svg');
  fs.mkdirSync(path.dirname(avatar), { recursive: true });
  fs.writeFileSync(avatar, '<svg/>');

  botExport.run([]);
  botExport.run(['ci-watcher']);

  assert.equal(fs.readFileSync(avatar, 'utf8'), '<svg/>');
});
