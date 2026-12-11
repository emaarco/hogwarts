import fs from 'node:fs';
import path from 'node:path';

// Orca rewrites these on every start; everything else in a bot's top level is the bot's own.
const orcaManagedFiles = new Set(['AGENTS.md', 'CLAUDE.md', 'bot.json']);
// Machine-local state that never leaves the computer: run journals, check cursors, scratch specs.
const isPortableMemoryFile = (fileName) => fileName.endsWith('.md');

// Mirrors approved bots from Orca's bots folder into the repo's bots folder, minus Orca-managed files and machine-local state.
export class BotExport {
  #orcaBotsDir;
  #repoBotsDir;
  #listAutomations;

  constructor({ orcaBotsDir, repoBotsDir, listAutomations }) {
    this.#orcaBotsDir = orcaBotsDir;
    this.#repoBotsDir = repoBotsDir;
    this.#listAutomations = listAutomations;
  }

  localBotSlugs() {
    if (!fs.existsSync(this.#orcaBotsDir)) return [];
    return fs
      .readdirSync(this.#orcaBotsDir)
      .filter((slug) => fs.existsSync(path.join(this.#orcaBotsDir, slug, 'bot.json')))
      .sort();
  }

  // Returns the exported slugs. Removes every repo bot folder that is not approved.
  run(approvedSlugs) {
    const approved = new Set(approvedSlugs);
    this.#removeUnapprovedBotFolders(approved);
    const slugsToExport = this.localBotSlugs().filter((slug) => approved.has(slug));
    if (slugsToExport.length === 0) return [];
    const automations = this.#listAutomations();
    for (const slug of slugsToExport) this.#exportBot(slug, automations);
    return slugsToExport;
  }

  #removeUnapprovedBotFolders(approved) {
    if (!fs.existsSync(this.#repoBotsDir)) return;
    for (const slug of fs.readdirSync(this.#repoBotsDir)) {
      if (!approved.has(slug)) fs.rmSync(path.join(this.#repoBotsDir, slug), { recursive: true, force: true });
    }
  }

  #exportBot(slug, automations) {
    const orcaBotDir = path.join(this.#orcaBotsDir, slug);
    const repoBotDir = path.join(this.#repoBotsDir, slug);
    fs.rmSync(repoBotDir, { recursive: true, force: true });
    fs.mkdirSync(repoBotDir, { recursive: true });
    const identity = exportBotIdentity(orcaBotDir, repoBotDir);
    exportTopLevelFiles(orcaBotDir, repoBotDir);
    exportSkills(orcaBotDir, repoBotDir);
    exportMemoryNotes(orcaBotDir, repoBotDir);
    exportAutomations(automations.filter((automation) => automation.bot?.botId === identity.id), repoBotDir);
  }
}

function exportBotIdentity(orcaBotDir, repoBotDir) {
  const identity = JSON.parse(fs.readFileSync(path.join(orcaBotDir, 'bot.json'), 'utf8'));
  const { name, agent, avatar } = identity;
  writeJson(path.join(repoBotDir, 'bot.json'), { name, agent, avatar });
  return identity;
}

function exportTopLevelFiles(orcaBotDir, repoBotDir) {
  for (const fileName of fs.readdirSync(orcaBotDir)) {
    const source = path.join(orcaBotDir, fileName);
    if (orcaManagedFiles.has(fileName) || !fs.statSync(source).isFile()) continue;
    fs.cpSync(source, path.join(repoBotDir, fileName));
  }
}

function exportSkills(orcaBotDir, repoBotDir) {
  const skillsDir = path.join(orcaBotDir, 'skills');
  if (fs.existsSync(skillsDir)) fs.cpSync(skillsDir, path.join(repoBotDir, 'skills'), { recursive: true });
}

function exportMemoryNotes(orcaBotDir, repoBotDir) {
  const memoryDir = path.join(orcaBotDir, 'memory');
  if (!fs.existsSync(memoryDir)) return;
  for (const fileName of fs.readdirSync(memoryDir)) {
    const source = path.join(memoryDir, fileName);
    if (!fs.statSync(source).isFile() || !isPortableMemoryFile(fileName)) continue;
    fs.mkdirSync(path.join(repoBotDir, 'memory'), { recursive: true });
    fs.cpSync(source, path.join(repoBotDir, 'memory', fileName));
  }
}

function exportAutomations(botAutomations, repoBotDir) {
  if (botAutomations.length === 0) return;
  const portableAutomations = botAutomations
    .map((automation) => ({
      name: automation.name,
      prompt: automation.prompt,
      precheck: automation.precheck,
      agent: automation.agentId,
      runsIn: automation.bot.runsIn,
      resultsTo: automation.bot.resultsTo,
      rrule: automation.rrule,
      timezone: automation.timezone,
      enabled: automation.enabled,
      missedRunPolicy: automation.missedRunPolicy,
      missedRunGraceMinutes: automation.missedRunGraceMinutes,
    }))
    .sort((first, second) => first.name.localeCompare(second.name));
  writeJson(path.join(repoBotDir, 'automations.json'), portableAutomations);
}

function writeJson(file, value) {
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
}
