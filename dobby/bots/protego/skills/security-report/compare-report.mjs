// Compares the current alerts with the last report; --save makes them the new baseline.
// Usage: node compare-report.mjs <work-dir> <last-report.json> [--save <YYYY-MM-DD>]
// Reads alerts.jsonl, mine.json, others.json and personal.jsonl (emaarco/* repos) from <work-dir>.
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [workDir, baselineFile, saveFlag, saveDate] = process.argv.slice(2)
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'))
const readLines = (name) => readFileSync(join(workDir, name), 'utf8').split('\n').filter(Boolean).map((line) => JSON.parse(line))
const byUrl = (alerts) => new Map(alerts.map((alert) => [alert.url, alert]))
const ownedAlerts = (report) => byUrl([...Object.values(report.mine).flat(), ...report.personal])
const missingFrom = (other, alerts) => [...alerts.values()].filter((alert) => !other.has(alert.url))

function printBundles(title, alerts) {
  const bundles = Map.groupBy(alerts, (alert) => [alert.sev, alert.repo, alert.subject, alert.fix ?? '-'].join(' '))
  console.log(`## ${title}: ${alerts.length}`)
  for (const [bundle, members] of [...bundles].sort()) {
    const paths = [...new Set(members.map((member) => member.path ?? ''))].slice(0, 3).join(', ')
    console.log(members.length, bundle, `[${paths}]`, (members[0].title ?? '').slice(0, 110), members[0].url)
  }
}

const baseline = readJson(baselineFile)
const critical = byUrl(readLines('alerts.jsonl').filter((alert) => alert.sev === 'critical'))
const current = {
  mine: readJson(join(workDir, 'mine.json')),
  personal: readLines('personal.jsonl'),
  others: readJson(join(workDir, 'others.json')),
  critical_all: [...critical.keys()].sort(),
}
const before = ownedAlerts(baseline)
const now = ownedAlerts(current)
const severities = Object.entries(Object.groupBy([...now.values()], (alert) => alert.sev)).map(([sev, alerts]) => `${alerts.length} ${sev}`)

console.log('baseline', baseline.date)
printBundles('new', missingFrom(before, now))
printBundles('resolved', missingFrom(now, before))
printBundles('severity changed', [...now.values()].filter((alert) => before.has(alert.url) && before.get(alert.url).sev !== alert.sev))
console.log('owned now', now.size, `(${severities.join(', ')})`, 'before', before.size)
printBundles('owned critical', [...now.values()].filter((alert) => alert.sev === 'critical'))
console.log('critical overall', critical.size, 'before', baseline.critical_all.length)
printBundles('new critical overall', missingFrom(new Set(baseline.critical_all), critical))
console.log('others before', JSON.stringify(baseline.others))
console.log('others now', JSON.stringify(current.others))

if (saveFlag === '--save') {
  writeFileSync(baselineFile, JSON.stringify({ date: saveDate, ...current }, null, 1))
  console.log('saved')
}
