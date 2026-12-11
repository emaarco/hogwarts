# Flaky checks

- 2026-12-08 Miragon/diagit Release (publish firefox): AMO approval timeout, intermittent (f s s s f s). Infra/external.
- 2026-12-08 Miragon/brand-toolbox CI main: intermittent (1 of 6 red).
- 2026-12-08 Miragon/micro-frontend-blueprints CI main: intermittent (1 of 6 red).
- 2026-12-08 emaarco/quarkusaurus OpenWiki Pages deploy: failed after 5 green; re-run once.
- 2026-12-08 emaarco/slidev-addon-diagram-js Build (run 48033375807, branch emaarco/demo-deck-light): all 994 tests passed, 1 unhandled error from inferno render after tests/src/dmn/DecisionSimulation.test.ts; next commit green 10 min later, so no re-run.
- 2026-12-08 emaarco/accio-brew CI (run 48068756462, main): infra – macOS arm64 hosted runner not acquired within 15 min (GitHub capacity). Re-run once.
- 2026-12-08 emaarco/accio-brew CI run 48068756462 attempt 2 also failed: macOS runner again not acquired (runs-on: macos-latest). Reported.
- 2026-12-10 Miragon/diagit Canary (GitHub DOM drift): diagit-diff element not found on live github.com after 45s (2/4 specs). First failure after 5 green days. Re-ran once (flaky or GitHub DOM change).
- 2026-12-10 Miragon/process-engine-blueprints Nightly (Playwright zeebe-native): 4 tests 'userTask ... not yet waiting' (timing). History f f s s s f. Re-ran once.
- 2026-12-10 Miragon/process-engine-blueprints CI (Bruno e2e, cibseven/operaton-remote) on emaarco branch: Gradle download got HTTP 429 Too Many Requests. Infra. Re-ran once.
- 2026-12-10 emaarco/distributed-horcruxes Pre-Merge Checks (Bruno e2e) on emaarco branch: could not resolve kotlin-gradle-plugin 2.4.21 (dependency download). Infra. Re-ran once.
- 2026-12-10 emaarco/accio-brew CI main: macOS arm64 runner not acquired again (3rd time). Re-ran once.
- 2026-12-11 process-engine-blueprints Nightly (main, 48704429635): Maven Central HTTP 429 for kotlin-gradle-plugins-bom 2.5.0. Re-run.
- 2026-12-11 process-engine-blueprints CI (emaarco/outbox-01-report-failed-completion, 48603520607): kotlin-gradle-plugin 2.5.0 not resolved (Maven Central 429). Re-run.
- 2026-12-11 process-engine-recipes build (main, 48706483080): Maven Central HTTP 429 during configuration. Re-run.
- 2026-12-11 process-engine-blueprints CI (emaarco/outbox-01/-02 branches, 48757236753, 48751939881, 48750208662): Maven Central HTTP 429 in Gradle and Maven Bruno e2e jobs. Re-run.
- 2026-12-11 process-engine-blueprints CI (emaarco/chore-process-engine-api, 48782766845): Maven 3.10.2 wrapper download from Maven Central failed 3x. Re-run.
