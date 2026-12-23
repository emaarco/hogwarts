#!/bin/zsh
# Measures free disk space and rebuildable caches and prints the command that would clear each one. Deletes nothing.
playwright_profiles=~/Library/Caches/ms-playwright-mcp
stale_days=7

size_of() { du -sh "$1" 2>/dev/null | cut -f1 | tr -d ' '; }

echo "FREE $(df -g /System/Volumes/Data | awk 'NR==2 {print $4}') GB of $(df -g /System/Volumes/Data | awk 'NR==2 {print $2}') GB"

stale_profiles=()
for profile in $playwright_profiles/mcp-chrome-*(N/); do
  [[ -z $(find "$profile" -mtime -$stale_days -print -quit 2>/dev/null) ]] && stale_profiles+=$profile
done
if (( ${#stale_profiles} )); then
  stale_kb=$(du -sk $stale_profiles | awk '{s+=$1} END {print s}')
  echo "PROPOSE $(( stale_kb / 1024 ))M Playwright MCP: ${#stale_profiles} browser profiles unused for ${stale_days}+ days :: find $playwright_profiles -maxdepth 1 -name 'mcp-chrome-*' -type d ! -newermt '-${stale_days} days' -exec rm -rf {} +"
fi

if command -v brew >/dev/null; then
  echo "PROPOSE $(size_of "$(brew --cache)") Homebrew download cache and old versions :: brew cleanup -s"
fi

unavailable_simulators=$(xcrun simctl list devices unavailable 2>/dev/null | grep -c '(')
(( unavailable_simulators )) && echo "PROPOSE ? $unavailable_simulators iOS simulators of runtimes no longer installed :: xcrun simctl delete unavailable"

jetbrains_caches=~/Library/Caches/JetBrains
for product in IntelliJIdea DataGrip WebStorm PyCharm GoLand Rider CLion RustRover PhpStorm; do
  versions=($jetbrains_caches/${product}[0-9]*(N/On))
  for old_version in ${versions[2,-1]}; do
    echo "PROPOSE $(size_of $old_version) JetBrains cache of old version ${old_version:t} :: rm -rf '$old_version'"
  done
done
[[ -d $jetbrains_caches/analyzer ]] && echo "PROPOSE $(size_of $jetbrains_caches/analyzer) JetBrains analyzer cache (inspection runs) :: rm -rf '$jetbrains_caches/analyzer'"

if command -v podman >/dev/null && podman info >/dev/null 2>&1; then
  podman system df 2>/dev/null | awk 'NR>1 {print "PODMAN", $0}'
  echo "PROPOSE ? podman: unused images, stopped containers and volumes (see PODMAN lines) :: podman system prune --volumes"
fi

echo "PROPOSE $(size_of ~/.npm) npm cache :: npm cache clean --force"
echo "PROPOSE $(size_of ~/Library/Caches/Yarn) Yarn cache :: yarn cache clean"
echo "PROPOSE $(size_of ~/.gradle/caches) Gradle caches :: rm -rf ~/.gradle/caches"
echo "PROPOSE $(size_of ~/.m2/repository) Maven repository :: rm -rf ~/.m2/repository"
echo "PROPOSE $(size_of "$HOME/Library/Application Support/Code/User/workspaceStorage") VS Code workspaceStorage (only while VS Code is closed) :: rm -rf ~/Library/Application\\ Support/Code/User/workspaceStorage"
for download_cache in ~/.cache/miragon-*(N/); do
  echo "PROPOSE $(size_of $download_cache) ${download_cache:t}: tools downloaded by miragon-brand skills :: rm -rf '$download_cache'"
done

for other in ~/.ollama/models ~/Library/Developer/CoreSimulator/Devices ~/Library/Caches/ms-playwright ~/.cache/puppeteer ~/Library/Caches/pnpm ~/.nx ~/.bun/install/cache; do
  [[ -d $other ]] && echo "INFO $(size_of $other) $other"
done
