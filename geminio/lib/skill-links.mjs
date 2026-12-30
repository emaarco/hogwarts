import fs from 'node:fs';
import path from 'node:path';

export class SkillLinks {
  #directory;
  #pluginCacheDirectory;

  constructor({ directory, pluginCacheDirectory }) {
    this.#directory = directory;
    this.#pluginCacheDirectory = pluginCacheDirectory;
  }

  plan(plugins) {
    const wantedSkills = new Map();
    const clashes = [];
    for (const plugin of plugins) {
      for (const { name, directory } of plugin.skills) {
        const skill = { name, directory, plugin: plugin.id };
        const owner = wantedSkills.get(name);
        if (owner) clashes.push({ ...skill, outcome: 'skipped', reason: `${owner.plugin} has a skill with this name` });
        else wantedSkills.set(name, skill);
      }
    }
    return [
      ...[...wantedSkills.values()].map((skill) => this.#compare(skill)),
      ...clashes,
      ...this.#retiredLinks(wantedSkills),
    ].sort((left, right) => left.name.localeCompare(right.name));
  }

  apply(plugins) {
    this.#assertOutsideClaude();
    const changes = this.plan(plugins);
    for (const { name, directory, outcome } of changes) {
      if (['updated', 'removed'].includes(outcome)) fs.unlinkSync(this.#pathOf(name));
      if (['added', 'updated'].includes(outcome)) this.#link(name, directory);
    }
    return changes;
  }

  #compare(skill) {
    if (!this.#isTaken(skill.name)) return { ...skill, outcome: 'added' };
    const currentTarget = this.#managedTarget(skill.name);
    if (!currentTarget) return { ...skill, outcome: 'skipped', reason: 'the name is taken by a skill geminio does not manage' };
    return { ...skill, outcome: currentTarget === skill.directory ? 'unchanged' : 'updated' };
  }

  #retiredLinks(wantedSkills) {
    if (!fs.existsSync(this.#directory)) return [];
    return fs.readdirSync(this.#directory)
      .filter((name) => !wantedSkills.has(name) && this.#managedTarget(name))
      .map((name) => ({ name, outcome: 'removed' }));
  }

  #managedTarget(name) {
    const link = this.#pathOf(name);
    if (!fs.lstatSync(link).isSymbolicLink()) return undefined;
    const target = path.resolve(this.#directory, fs.readlinkSync(link));
    return isInside(this.#pluginCacheDirectory, target) ? target : undefined;
  }

  #isTaken(name) {
    return fs.lstatSync(this.#pathOf(name), { throwIfNoEntry: false }) !== undefined;
  }

  #link(name, directory) {
    fs.symlinkSync(directory, this.#pathOf(name));
  }

  #assertOutsideClaude() {
    fs.mkdirSync(this.#directory, { recursive: true });
    const claudeDirectory = fs.realpathSync(path.resolve(this.#pluginCacheDirectory, '..', '..'));
    if (isInside(claudeDirectory, fs.realpathSync(this.#directory))) {
      throw new Error(`${this.#directory} points into ${claudeDirectory}, geminio never writes there`);
    }
  }

  #pathOf(name) {
    return path.join(this.#directory, name);
  }
}

function isInside(directory, candidate) {
  const relativePath = path.relative(directory, candidate);
  return !relativePath.startsWith('..') && !path.isAbsolute(relativePath);
}
