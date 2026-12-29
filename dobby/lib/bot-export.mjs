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

  // Returns the exported slugs. Removes every repo bot folder that is not approved or no longer named after its bot.
  run(approvedSlugs) {
    const approved = new Set(approvedSlugs);
    const slugsToExport = this.localBotSlugs().filter((slug) => approved.has(slug));
    const repoFolders = this.#repoFoldersBySlug(slugsToExport);
    this.#removeStaleBotFolders(approved, repoFolders);
    if (slugsToExport.length === 0) return [];
    const automations = this.#listAutomations();
    for (const slug of slugsToExport) this.#exportBot(slug, repoFolders.get(slug), automations);
    return slugsToExport;
  }

  #repoFoldersBySlug(slugs) {
    const repoFolders = new Map();
    const slugsByRepoFolder = new Map();
    for (const slug of slugs) {
      const repoFolder = repoFolderFor(readJson(path.join(this.#orcaBotsDir, slug, 'bot.json')).name);
      if (slugsByRepoFolder.has(repoFolder)) {
        throw new Error(`${slugsByRepoFolder.get(repoFolder)} and ${slug} would both export to bots/${repoFolder}; rename one in Orca`);
      }
      slugsByRepoFolder.set(repoFolder, slug);
      repoFolders.set(slug, repoFolder);
    }
    return repoFolders;
  }

  // An approved bot missing on this computer keeps its folder: only its recorded slug still tells whose folder it is.
  #removeStaleBotFolders(approved, repoFolders) {
    if (!fs.existsSync(this.#repoBotsDir)) return;
    for (const repoFolder of fs.readdirSync(this.#repoBotsDir)) {
      const repoBotDir = path.join(this.#repoBotsDir, repoFolder);
      const slug = exportedSlug(repoBotDir);
      const isCurrent = approved.has(slug) && (repoFolders.get(slug) ?? repoFolder) === repoFolder;
      if (!isCurrent) fs.rmSync(repoBotDir, { recursive: true, force: true });
    }
  }

  #exportBot(slug, repoFolder, automations) {
    const orcaBotDir = path.join(this.#orcaBotsDir, slug);
    const repoBotDir = path.join(this.#repoBotsDir, repoFolder);
    fs.rmSync(repoBotDir, { recursive: true, force: true });
    fs.mkdirSync(repoBotDir, { recursive: true });
    const identity = exportBotIdentity(slug, orcaBotDir, repoBotDir);
    exportTopLevelFiles(orcaBotDir, repoBotDir);
    exportSkills(orcaBotDir, repoBotDir);
    exportMemoryNotes(orcaBotDir, repoBotDir);
    exportAutomations(automations.filter((automation) => automation.bot?.botId === identity.id), repoBotDir);
  }
}

function repoFolderFor(botName) {
  const repoFolder = botName
    .toLowerCase()
    .replaceAll('&', 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  if (!repoFolder) throw new Error(`bot name gives no folder name: ${botName}`);
  return repoFolder;
}

function exportedSlug(repoBotDir) {
  const identityFile = path.join(repoBotDir, 'bot.json');
  return fs.existsSync(identityFile) ? readJson(identityFile).slug : undefined;
}

function exportBotIdentity(slug, orcaBotDir, repoBotDir) {
  const identity = readJson(path.join(orcaBotDir, 'bot.json'));
  const { name, agent, avatar } = identity;
  writeJson(path.join(repoBotDir, 'bot.json'), { slug, name, agent, avatar });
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

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function writeJson(file, value) {
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
}
