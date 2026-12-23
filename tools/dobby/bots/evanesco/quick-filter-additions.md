# Lücken im Vorfilter von `dependency-exceptions` (Schritt 2)

Der Vorfilter entscheidet, ob ein Repo überhaupt einen Worker bekommt. Folgende Ausnahmen trifft das heutige Muster nicht. Sie wurden bisher nur gefunden, wenn das Repo zufällig noch andere Treffer hatte (Beispiele: ktlint- und PIT-Pins).

Zum bestehenden `git grep -E`-Muster hinzufügen:

```
|[0-9]!!"|version\.set\(|[tT]oolVersion|pitestVersion|(#|//) *(pin(ned)?|hold|held|keep at|do not (update|upgrade)|stay on)\b
```

| Muster | Trifft |
|---|---|
| `[0-9]!!"` | Gradle-Kurzform für strenge Versionen im Version Catalog (`"1.2.3!!"`) |
| `version\.set\(`, `toolVersion`, `pitestVersion` | Tool-Versionen in Gradle-Plugins, die Dependabot nicht sieht (ktlint, jacoco, pitest, checkstyle) |
| Kommentar-Marker | bewusst festgehaltene Versionen in `.github/workflows/*.yml` (Action-Versionen, `node-version`, `java-version`), Dockerfiles (`FROM image:tag`), `libs.versions.toml`, `.nvmrc` |

Absichtlich nicht aufgenommen: `node-version:` oder `FROM` ohne Kommentar. Sie stehen in fast jedem Repo und würden für jedes einen Worker starten.

Zusätzlich je Repo prüfen, ohne Grep: Verzeichnisse mit Manifest (`package.json`, `build.gradle.kts`, `pom.xml`, `Dockerfile`), die in `.github/dependabot.yml` unter keinem `directory`/`directories` stehen, gelten als Abdeckungslücke.
