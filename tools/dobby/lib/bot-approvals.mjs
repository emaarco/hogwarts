import fs from 'node:fs';
import path from 'node:path';

const botSlugPattern = /^[a-z0-9][a-z0-9-]*$/;

// Which bots may leave this computer. Approved slugs live in the repo, declined slugs only in a local file outside any repo.
export class BotApprovals {
  #approvedFile;
  #declinedFile;

  constructor({ approvedFile, declinedFile }) {
    this.#approvedFile = approvedFile;
    this.#declinedFile = declinedFile;
  }

  approved() {
    return readSlugList(this.#approvedFile);
  }

  declined() {
    return readSlugList(this.#declinedFile);
  }

  approve(slug) {
    assertBotSlug(slug);
    writeSlugList(this.#approvedFile, [...this.approved(), slug]);
  }

  decline(slug) {
    assertBotSlug(slug);
    if (this.approved().includes(slug)) {
      throw new Error(`${slug} is approved; remove it from ${path.basename(this.#approvedFile)} before declining it`);
    }
    writeSlugList(this.#declinedFile, [...this.declined(), slug]);
  }

  pending(localSlugs) {
    const decided = new Set([...this.approved(), ...this.declined()]);
    return localSlugs.filter((slug) => !decided.has(slug));
  }
}

function assertBotSlug(slug) {
  if (!botSlugPattern.test(slug ?? '')) throw new Error(`not a bot slug: ${slug}`);
}

function readSlugList(file) {
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, 'utf8')).bots;
}

function writeSlugList(file, slugs) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const bots = [...new Set(slugs)].sort();
  fs.writeFileSync(file, `${JSON.stringify({ bots }, null, 2)}\n`);
}
