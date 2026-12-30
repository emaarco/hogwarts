#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ClaudePlugins } from '../lib/claude-plugins.mjs';
import { SharedPlugins } from '../lib/shared-plugins.mjs';
import { SkillLinks } from '../lib/skill-links.mjs';

const claudePlugins = new ClaudePlugins(process.env.CLAUDE_CONFIG_DIR ?? path.join(os.homedir(), '.claude'));
const sharedPlugins = new SharedPlugins(
  process.env.GEMINIO_SKILLS_FILE ?? fileURLToPath(new URL('../skills.json', import.meta.url)),
);
const skillLinks = new SkillLinks({
  directory: path.join(os.homedir(), '.agents', 'skills'),
  pluginCacheDirectory: claudePlugins.cacheDirectory,
});

function report(changes) {
  for (const { outcome, name, plugin = '', reason } of changes) {
    if (outcome !== 'unchanged') console.log([outcome.padEnd(9), name.padEnd(34), reason ?? plugin].join(' ').trimEnd());
  }
  console.log(`${changes.filter(({ outcome }) => outcome === 'unchanged').length} skills unchanged`);
  if (changes.some(({ outcome }) => outcome === 'skipped')) process.exitCode = 1;
}

function dump() {
  sharedPlugins.refresh(claudePlugins);
  for (const marketplace of sharedPlugins.unshared(claudePlugins.enabled())) {
    console.log(`not shared: ${marketplace} (geminio share ${marketplace})`);
  }
}

function setup() {
  for (const [marketplace, { source, plugins }] of Object.entries(sharedPlugins.marketplaces())) {
    runClaude('marketplace', 'add', source);
    for (const plugin of plugins) runClaude('install', `${plugin}@${marketplace}`);
  }
}

function runClaude(...pluginArguments) {
  execFileSync('claude', ['plugin', ...pluginArguments], { stdio: 'inherit' });
}

const commands = {
  status: () => report(skillLinks.plan(claudePlugins.enabled())),
  apply: () => report(skillLinks.apply(claudePlugins.enabled())),
  dump,
  share: (marketplace) => sharedPlugins.share({ marketplace, claudePlugins }),
  setup,
};

const [commandName, marketplace] = process.argv.slice(2);
const command = Object.hasOwn(commands, commandName ?? '') ? commands[commandName] : undefined;
if (!command || (commandName === 'share' && !marketplace)) {
  console.error('usage: geminio <status|apply|dump|share <marketplace>|setup>');
  process.exit(2);
}
try {
  command(marketplace);
} catch (error) {
  console.error(`geminio: ${error.message}`);
  process.exit(2);
}
