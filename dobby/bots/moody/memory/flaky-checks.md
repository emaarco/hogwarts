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
- 2026-12-14 bpmn-to-code Mutation Testing 49059524542: Gradle classpath could not resolve (Repo 429/infra) -> rerun
- 2026-12-14 process-engine-blueprints Nightly 49060547448: kotlin jpa plugin 2.5.0 not resolvable (429/infra) -> rerun
- 2026-12-15 process-engine-blueprints Nightly 49453466027: Maven Central HTTP 429 (surefire plugin), infra; re-run --failed. (Nightly also flaky 2026-12-14.)
- 2026-12-15 hogwarts Validate Plugins 49352320156: macOS arm64 runner not acquired (capacity), infra; later runs green, no re-run.
- 2026-12-16 process-engine-recipes build 49709605771: Maven/Gradle downloads failed (wget apache-maven zip, gradle classpath), infra; re-run --failed.
- 2026-12-16 hogwarts Validate Plugins 49574252696: test_init_on_github_fails_without_gh failed once, later runs green; flaky, no re-run.
- 2026-12-17 process-engine-blueprints Nightly 49965414774: Maven Central HTTP 429 in PIT jobs (cibseven-embedded, zeebe-native, Kotlin/Gradle), infra; re-run --failed.
- 2026-12-17 process-engine-blueprints Nightly 50020032991 (emaarco/ci-gradle-cache-key): Maven Central HTTP 429 in PIT cibseven-embedded; "before" run of the cache key test (item 98), already reported, deliberately not re-run.
- 2026-12-17 process-engine-blueprints Nightly 50029378654 (emaarco/test-gradle-cache-key, deleted): Maven Central HTTP 429 in PIT operaton-remote; option C of the cache key test (item 98), already reported, deliberately not re-run.
- 2026-12-18 process-engine-recipes build 50177503463 (main): wget of apache-maven-3.10.2-bin.zip from Maven Central failed in recipe cibseven/agentic-orchestration, infra; not re-run because the next build on the same commit (50216867588) passed.
  Suggestion 2026-12-18: build.yaml runs setup-java without cache, so every recipe job downloads the Maven wrapper zip and all dependencies from Maven Central. Add cache: maven to setup-java (also caches ~/.m2/wrapper), optionally MAVEN_ARGS retry settings.
- 2026-12-18 bpmn-cli release-please 50246684284 (main, v0.11.0): homebrew/update-tap gave up after 10 x 30 s waiting for the npm tarball (404); 0.11.0 is on npm now. Timing race, re-run --failed.
- 2026-12-18 developer-trainings Release 50246960219 (main): release-please failed with "other side closed" (network), infra; not re-run, the next four Release runs passed.
- 2026-12-18 process-engine-recipes build 50262614718 (cibseven/user-task-forms): 429 from Gradle Plugin Portal; re-run --failed.
  Stabilisation: Maven cache (PR #341) does not help Gradle recipes; add gradle/actions/setup-gradle (or setup-java cache: gradle) to the Gradle recipe jobs so plugin downloads come from cache.
- 2026-12-21 blueprints Nightly 50435967326 (19.12., Bruno zeebe-process-engine-api "our application has left the inbox" 1/49) and 50574263630 (20.12., wget apache-maven-3.10.2 failed): not re-run, Nightly 21.12. green.
- 2026-12-21 blueprints CI 50533072847 (emaarco branch, Playwright cibseven: Gradle could not resolve kotlin jpa plugin 2.5.0): not re-run, next CI on branch green.
  Stabilisation: apache-maven-3.10.2 wrapper download failed twice (recipes, blueprints java-maven starter). In blueprints, cache ~/.m2/wrapper (and setup-java cache: maven) for java-maven starters, as done in recipes PR #341.
- 2026-12-21 emaarco/quarkusaurus OpenWiki Pages 50820695743: deploy-pages "Fetching artifact metadata failed" (GitHub API); re-run --failed.
- 2026-12-22 blueprints Nightly 50960725293 (Bruno cibseven-process-engine-api Java/Maven): Maven Central GET failures; re-run --failed. Same maven-cache suggestion as above applies (Bruno Java/Maven job too).
- 2026-12-23 blueprints Nightly 51235137414 (frontend-react Playwright zeebe-native): Maven Central GET sarif4k-jvm failed (infra); re-run --failed. Third Maven-Central blip in Nightly since 21.12; PR #324 caches Maven only, not the Gradle deps of frontend-react — suggestion: setup-gradle cache for the Gradle examples too.
- 2026-12-23 talks Deck CI 51349134504 (main, public/beyond-the-chat): window-size-independent slide 2, 2.3px y-shift, run before green, CI-only commit -> flaky (render timing); re-run --failed.
- 2026-12-25 hogwarts Release 51406553812: release-please GraphQL "Something went wrong while executing your query" (GitHub API, infra); re-run --failed.
- 2026-12-25 blueprints Nightly 51498032545 (24.12): PIT "Tests failing without mutation" CheckstyleRulesFireTest in 5 java-maven examples; next Nightly 25.12 green -> flaky, not re-run. Watch: if it recurs, PIT runs the test in a different working dir/classpath than surefire (fixture lookup).
- 2026-12-28 talks Deck CI 52224211721: window-size-independent rule, 8 slides of beyond-the-chat (icons 0x0 at 1920x1200), same sha 29db4cd green on 25.12. Second time; re-run --failed. Stabilisation question already with owner.
- 2026-12-28 blueprints Nightly 52048967090 (27.12): PIT "Tests failing without mutation" in common-architecture-tests, 5 java-maven examples, again green 28.12. Second time (24.12) → stabilisation as CI fix.
- 2026-12-28 bpmn-cli nightly 51883557099 (26.12) fuzz metricsMismatch/addedMismatch seed no-room-no-branch-s245433343; same sha green 27./28.12. Random-seed fuzz find, no re-run.
- 2026-12-28 bpmn-to-code Mutation Testing 36515475566 is from 29.09, main green since; stale.
- 2026-12-29 blueprints Nightly 52439412923: Playwright zeebe-native, 01-happy-path click timeout 30s (also 27.12 05-bike-unavailable, PR-326 branch run) → recurring, stabilisation as CI fix. talks 52224211721 failed again after re-run → reported.
- 2026-12-30 diagit Canary 52691913168: live github.com commit+PR diff, diagit-diff not injected after 45s (possible GitHub DOM drift or slow page); re-run --failed.
- 2026-12-30 blueprints Nightly 52668891867: zeebe-process-engine-api Bruno e2e "expected true to equal false" (async Zeebe race suspected); first time; re-run --failed. PERSISTENT line (main + old fix/nightly-pit-fixture-reports) covered by this.
