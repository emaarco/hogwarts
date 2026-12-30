import fs from 'node:fs';

export class SharedPlugins {
  #file;

  constructor(file) {
    this.#file = file;
  }

  marketplaces() {
    return JSON.parse(fs.readFileSync(this.#file, 'utf8')).marketplaces;
  }

  share({ marketplace, claudePlugins }) {
    const source = claudePlugins.marketplaceSource(marketplace);
    if (!source) throw new Error(`Claude Code does not know a marketplace called ${marketplace}`);
    this.#write({ ...this.marketplaces(), [marketplace]: { source, plugins: [] } });
    this.refresh(claudePlugins);
  }

  refresh(claudePlugins) {
    const enabledPlugins = claudePlugins.enabled();
    const refreshedEntries = Object.entries(this.marketplaces()).map(([marketplace, entry]) => {
      const source = claudePlugins.marketplaceSource(marketplace);
      if (!source) return [marketplace, entry];
      const plugins = enabledPlugins.filter((plugin) => plugin.marketplace === marketplace).map(({ name }) => name);
      return [marketplace, { source, plugins }];
    });
    this.#write(Object.fromEntries(refreshedEntries));
  }

  unshared(enabledPlugins) {
    const sharedMarketplaces = Object.keys(this.marketplaces());
    return [...new Set(enabledPlugins.map(({ marketplace }) => marketplace))]
      .filter((marketplace) => !sharedMarketplaces.includes(marketplace));
  }

  #write(marketplaces) {
    const sorted = Object.fromEntries(Object.entries(marketplaces).sort(([left], [right]) => left.localeCompare(right)));
    fs.writeFileSync(this.#file, `${JSON.stringify({ marketplaces: sorted }, null, 2)}\n`);
  }
}
