// Assigns each alert to its code owners.
//
// Usage: node match-owners.mjs <work-dir> <owner-handle> [<owner-handle> ...]
// Reads <work-dir>/alerts.jsonl and <work-dir>/codeowners/, writes <work-dir>/mine.json
// (alerts owned by the given handles, by repo) and <work-dir>/others.json (owner handle -> alert count).
import fs from 'node:fs';
import path from 'node:path';
import { CodeOwners } from './code-owners.mjs';

const [workDir, ...handles] = process.argv.slice(2);
if (!workDir || handles.length === 0) {
  console.error('usage: node match-owners.mjs <work-dir> <owner-handle> [<owner-handle> ...]');
  process.exit(2);
}
const myHandles = new Set(handles.map((handle) => handle.toLowerCase()));

function readCodeOwners(repo) {
  const file = path.join(workDir, 'codeowners', repo.replaceAll('/', '__'));
  return fs.existsSync(file) ? new CodeOwners(fs.readFileSync(file, 'utf8')) : undefined;
}

function countBy(items, keyOf) {
  const counts = {};
  for (const item of items) counts[keyOf(item)] = (counts[keyOf(item)] ?? 0) + 1;
  return counts;
}

const writeJson = (fileName, value) => fs.writeFileSync(path.join(workDir, fileName), JSON.stringify(value, null, 1));

const alerts = fs.readFileSync(path.join(workDir, 'alerts.jsonl'), 'utf8').split('\n').filter(Boolean).map((line) => JSON.parse(line));
const alertsByRepo = Object.groupBy(alerts, (alert) => alert.repo);

const mine = {};
const otherOwners = [];
let reposWithoutCodeowners = 0;
for (const [repo, repoAlerts] of Object.entries(alertsByRepo)) {
  const codeOwners = readCodeOwners(repo);
  if (!codeOwners) {
    reposWithoutCodeowners += 1;
    continue;
  }
  for (const alert of repoAlerts) {
    const owners = [...codeOwners.ownersOf(alert.path ?? '')];
    if (owners.some((owner) => myHandles.has(owner))) (mine[repo] ??= []).push(alert);
    otherOwners.push(...owners.filter((owner) => !myHandles.has(owner)));
  }
}

const othersByCount = Object.entries(countBy(otherOwners, (owner) => owner)).sort(([, first], [, second]) => second - first);
writeJson('mine.json', mine);
writeJson('others.json', Object.fromEntries(othersByCount));

const mineByCount = Object.entries(mine).sort(([, first], [, second]) => second.length - first.length);
for (const [repo, repoAlerts] of mineByCount) console.log(repo, repoAlerts.length, JSON.stringify(countBy(repoAlerts, (alert) => alert.type)));
console.log(`mine: ${Object.values(mine).flat().length} alerts in ${mineByCount.length} repos; repos without CODEOWNERS: ${reposWithoutCodeowners}`);
