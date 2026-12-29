import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { BotApprovals } from './bot-approvals.mjs';

function createApprovals() {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'dobby-approvals-'));
  const approvedFile = path.join(directory, 'repo', 'synced-bots.json');
  const declinedFile = path.join(directory, 'local', 'declined-bots.json');
  return { approvals: new BotApprovals({ approvedFile, declinedFile }), approvedFile, declinedFile };
}

test('approve keeps the approved list sorted and free of duplicates', () => {
  const { approvals, approvedFile } = createApprovals();

  approvals.approve('weekly-report');
  approvals.approve('ci-watcher');
  approvals.approve('weekly-report');

  assert.deepEqual(JSON.parse(fs.readFileSync(approvedFile, 'utf8')), { bots: ['ci-watcher', 'weekly-report'] });
});

test('decline writes only to the local declined file', () => {
  const { approvals, approvedFile, declinedFile } = createApprovals();

  approvals.decline('private-bot');

  assert.deepEqual(approvals.declined(), ['private-bot']);
  assert.equal(fs.existsSync(approvedFile), false);
  assert.match(fs.readFileSync(declinedFile, 'utf8'), /private-bot/);
});

test('a declined bot is not pending', () => {
  const { approvals } = createApprovals();
  approvals.approve('ci-watcher');
  approvals.decline('private-bot');

  assert.deepEqual(approvals.pending(['ci-watcher', 'new-bot', 'private-bot']), ['new-bot']);
});

test('declining an approved bot is refused', () => {
  const { approvals } = createApprovals();
  approvals.approve('ci-watcher');

  assert.throws(() => approvals.decline('ci-watcher'), /is approved/);
});

test('a slug that is not lowercase-kebab is refused', () => {
  const { approvals } = createApprovals();

  assert.throws(() => approvals.approve('../escape'), /not a bot slug/);
  assert.throws(() => approvals.approve(undefined), /not a bot slug/);
});
