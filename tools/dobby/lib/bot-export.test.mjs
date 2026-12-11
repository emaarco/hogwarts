import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { BotExport } from './bot-export.mjs';

function createOrcaBot(orcaBotsDir, slug) {
  const botDir = path.join(orcaBotsDir, slug);
  fs.mkdirSync(path.join(botDir, 'memory', 'journal'), { recursive: true });
  fs.mkdirSync(path.join(botDir, 'skills', 'triage'), { recursive: true });
  fs.writeFileSync(path.join(botDir, 'bot.json'), JSON.stringify({ id: `id-${slug}`, name: slug, agent: 'claude', avatar: '🤖' }));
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
  return { botExport, repoBotsDir };
}

test('exports an approved bot without Orca-managed files and machine-local state', () => {
  const { botExport, repoBotsDir } = createBotExport();

  botExport.run(['ci-watcher']);

  const botDir = path.join(repoBotsDir, 'ci-watcher');
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(botDir, 'bot.json'), 'utf8')), { name: 'ci-watcher', agent: 'claude', avatar: '🤖' });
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
