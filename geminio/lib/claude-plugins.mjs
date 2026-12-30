import fs from 'node:fs';
import path from 'node:path';

export class ClaudePlugins {
  #configDirectory;

  constructor(configDirectory) {
    this.#configDirectory = configDirectory;
  }

  get cacheDirectory() {
    return path.join(this.#configDirectory, 'plugins', 'cache');
  }

  enabled() {
    const { enabledPlugins = {} } = this.#readJson('settings.json');
    const { plugins } = this.#readJson('plugins/installed_plugins.json');
    if (!plugins) throw new Error('installed_plugins.json has an unknown format');
    return Object.entries(plugins)
      .filter(([id]) => enabledPlugins[id] === true)
      .flatMap(([id, installations]) => installations
        .filter(({ scope }) => scope === 'user')
        .map(({ installPath, version }) => describePlugin({ id, installPath, version })))
      .sort((left, right) => left.id.localeCompare(right.id));
  }

  marketplaceSource(marketplace) {
    const source = this.#readJson('plugins/known_marketplaces.json')[marketplace]?.source;
    if (!source) return undefined;
    if (source.source === 'github') return source.ref ? `${source.repo}@${source.ref}` : source.repo;
    if (source.source === 'git') return source.ref ? `${source.url}#${source.ref}` : source.url;
    throw new Error(`${marketplace} is a ${source.source} marketplace, only github and git can be shared`);
  }

  #readJson(relativePath) {
    const file = path.join(this.#configDirectory, relativePath);
    if (!fs.existsSync(file)) throw new Error(`${file} not found, is Claude Code set up on this Mac?`);
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  }
}

function describePlugin({ id, installPath, version }) {
  const separator = id.lastIndexOf('@');
  const name = id.slice(0, separator);
  if (!fs.existsSync(installPath)) throw new Error(`${id} is enabled, but ${installPath} is missing`);
  return {
    id,
    name,
    marketplace: id.slice(separator + 1),
    version,
    skills: findSkills({ pluginName: name, installPath }),
  };
}

function findSkills({ pluginName, installPath }) {
  const searchRoots = [path.join(installPath, 'skills'), ...declaredSkillPaths(installPath)];
  const directories = [...new Set(searchRoots.flatMap(skillDirectoriesIn))];
  if (directories.length === 0 && isSkill(installPath)) return [{ name: pluginName, directory: installPath }];
  return directories.map((directory) => ({ name: path.basename(directory), directory }));
}

function declaredSkillPaths(installPath) {
  const manifest = path.join(installPath, '.claude-plugin', 'plugin.json');
  if (!fs.existsSync(manifest)) return [];
  const { skills = [] } = JSON.parse(fs.readFileSync(manifest, 'utf8'));
  return [skills].flat().map((skillPath) => path.resolve(installPath, skillPath));
}

function skillDirectoriesIn(directory) {
  if (isSkill(directory)) return [directory];
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory)
    .map((entryName) => path.join(directory, entryName))
    .filter(isSkill);
}

function isSkill(directory) {
  return fs.existsSync(path.join(directory, 'SKILL.md'));
}
