#!/usr/bin/env node
// Syncs approved Orca bots from ~/.orca/bots into this tool's bots/ folder.
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BotApprovals } from '../lib/bot-approvals.mjs';
import { BotExport } from '../lib/bot-export.mjs';

const syncDir = process.env.DOBBY_SYNC_DIR ?? fileURLToPath(new URL('..', import.meta.url));
const repoBotsDir = path.join(syncDir, 'bots');

const approvals = new BotApprovals({
  approvedFile: path.join(syncDir, 'synced-bots.json'),
  declinedFile: process.env.DOBBY_DECLINED_FILE ?? path.join(os.homedir(), '.config', 'dobby', 'declined-bots.json'),
});
const botExport = new BotExport({
  orcaBotsDir: process.env.DOBBY_ORCA_BOTS_DIR ?? path.join(os.homedir(), '.orca', 'bots'),
  repoBotsDir,
  listAutomations: () => JSON.parse(execFileSync('orca', ['automations', 'list', '--json'], { encoding: 'utf8' })).result.automations,
});

const pendingSlugs = () => approvals.pending(botExport.localBotSlugs());

function exportApprovedBots() {
  for (const slug of botExport.run(approvals.approved())) console.log(`exported ${slug}`);
}

// For an Orca automation's --precheck: exits 0 only when there is work, so the run wakes only then.
function precheck() {
  botExport.run(approvals.approved());
  const botChanges = execFileSync('git', ['status', '--porcelain', '--', repoBotsDir], { cwd: syncDir, encoding: 'utf8' });
  process.exit(botChanges.trim() || pendingSlugs().length > 0 ? 0 : 1);
}

const commands = {
  export: exportApprovedBots,
  precheck,
  pending: () => pendingSlugs().forEach((slug) => console.log(slug)),
  approve: (slug) => approvals.approve(slug),
  decline: (slug) => approvals.decline(slug),
};

const [commandName, slug] = process.argv.slice(2);
const command = commands[commandName];
if (!command) {
  console.error(`usage: dobby <export|precheck|pending|approve <slug>|decline <slug>>`);
  process.exit(2);
}
try {
  command(slug);
} catch (error) {
  console.error(`dobby: ${error.message}`);
  process.exit(2);
}
