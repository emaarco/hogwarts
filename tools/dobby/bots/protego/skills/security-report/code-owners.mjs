// The owners a CODEOWNERS file gives a path, by GitHub's rules: the last matching line wins.
export class CodeOwners {
  #rules;

  constructor(codeownersText) {
    this.#rules = codeownersText.split('\n').flatMap(CodeOwners.#parseLine);
  }

  ownersOf(path) {
    return new Set(this.#rules.findLast((rule) => rule.matches(path))?.owners);
  }

  static #parseLine(line) {
    const [pattern, ...owners] = line.replace(/#.*/, '').split(/\s+/).filter(Boolean);
    if (!pattern) return [];
    return [{ matches: CodeOwners.#matcherFor(pattern), owners: owners.map((owner) => owner.toLowerCase()) }];
  }

  static #matcherFor(pattern) {
    // An alert without a path still belongs to the owner of everything.
    if (pattern === '*') return () => true;
    const matchesFolderOnly = pattern.endsWith('/');
    const segments = pattern.replace(/^\//, '').replace(/\/$/, '').split('/');
    const isAnchored = pattern.startsWith('/') || segments.length > 1;
    const start = isAnchored ? '^' : '^(?:.*/)?';
    const regex = new RegExp(start + CodeOwners.#segmentsToRegex(segments) + CodeOwners.#endFor(segments.at(-1), matchesFolderOnly));
    return (path) => regex.test(path);
  }

  static #segmentsToRegex(segments) {
    return segments
      .map((segment, index) => {
        const isLast = index === segments.length - 1;
        if (segment === '**') return isLast ? '.+' : '(?:.*/)?';
        return CodeOwners.#segmentToRegex(segment) + (isLast ? '' : '/');
      })
      .join('');
  }

  static #segmentToRegex(segment) {
    return segment
      .replace(/[.+^${}()|[\]\\]/g, '\\$&')
      .replace(/\*+/g, '[^/]*')
      .replaceAll('?', '[^/]');
  }

  // A name also covers everything below it, but `docs/*` stops at the files directly in docs.
  static #endFor(lastSegment, matchesFolderOnly) {
    if (matchesFolderOnly) return '/';
    return lastSegment === '*' ? '$' : '(?:/|$)';
  }
}
