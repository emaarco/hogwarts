---
title: Outbox Pattern – Events, die nicht verloren gehen
status: storyboard-approved
audience: Backend-Entwickler:innen, die Spring Boot und Kafka kennen, das Outbox Pattern aber noch nicht eingesetzt haben
length: 15 Minuten Talk + 5 Minuten Fragen
language: Deutsch / Deutsch
takeaway: Schreib das Event in derselben Transaktion wie die Daten – verschickt wird es danach.
---

# Outbox Pattern – Events, die nicht verloren gehen

## Story arc

Der Talk beginnt mit einem Fehler, den jede:r im Raum schon gebaut hat: Die Bestellung ist gespeichert, aber das Event dazu kommt nie an. Er zeigt den vertrauten Code dahinter, warum beide Reihenfolgen darin scheitern und warum verteilte Transaktionen keine Lösung für den Alltag sind. Dann baut er die Outbox in einem wachsenden Bild auf: eine Tabelle in derselben Transaktion, ein Relay, das sie leert. Er endet mit den zwei Konsequenzen, die man vom ersten Tag an einplant, und löst den Einstieg auf: Diesmal kommt der Versand an.

## Sections

| # | Section | Slides | Minutes |
|---|---|---|---|
| 1 | Einstieg | 1–2 | 2 |
| 2 | Das Problem | 3–5 | 4 |
| 3 | Die Outbox | 6–9 | 4,5 |
| 4 | Konsequenzen | 10–11 | 2,5 |
| 5 | Abschluss | 12 | 1 |

## Slides

### 0. Outbox Pattern

- **Section**: Cover
- **Purpose**: Titelfolie im Cover-Rahmen des Templates
- **Picture**: Der Mesh-Hintergrund des Templates, Titel, Untertitel, Wortmarke.
- **On the slide**: „Knowledge Sharing“ / „Outbox Pattern“ / „Events, die nicht verloren gehen“
- **Clicks**: none
- **Speaker notes**: Begrüßung, eine Zeile zur Person.
- **Minutes**: 0
- **Sources**: none

### 1. Die Bestellung ist gespeichert – aber niemand erfährt davon

- **Section**: Einstieg
- **Purpose**: Hook: ein Fehler, den das Publikum kennt
- **Picture**: Links eine Datenbank mit einer Bestellkarte „#4711“ und grünem Haken. Rechts Versand, Rechnung, Lager – drei Services, die warten. Der Pfeil dazwischen bricht ab.
- **On the slide**: „#4711 gespeichert“ / „Versand wartet“
- **Clicks**: 1. Der Pfeil zu den Services bricht ab.
- **Speaker notes**: Wer hat so etwas schon in Produktion gesehen? Die Bestellung ist da, der Kunde hat bezahlt, aber der Versand hat nie ein Event bekommen. Niemand merkt es, bis sich der Kunde beschwert.
- **Minutes**: 1
- **Sources**: none

### 2. Datenbank und Broker teilen sich keinen Commit

- **Section**: Einstieg
- **Purpose**: Die Ursache benennen: zwei Systeme, kein gemeinsamer Commit
- **Picture**: Datenbank und Kafka als zwei getrennte Inseln. Eine Klammer „ein Commit?“ versucht, beide zu umfassen, und reißt in der Mitte.
- **On the slide**: „Datenbank“ / „Kafka“ / „ein Commit?“
- **Clicks**: 1. Die Klammer reißt.
- **Speaker notes**: Die Datenbank kann committen, Kafka kann eine Nachricht annehmen. Aber es gibt keinen Moment, in dem beide gemeinsam Ja sagen. Auch Springs Kafka-Transaktion, die an die DB-Transaktion gehängt wird, sind zwei Commits nacheinander. Und Kafkas Exactly-once gilt nur innerhalb von Kafka, nicht zwischen Datenbank und Broker.
- **Minutes**: 1
- **Sources**: none

### 3. Erst speichern, dann senden: Ein Crash dazwischen verliert das Event

- **Section**: Das Problem
- **Purpose**: Den vertrauten Code zeigen und die erste Reihenfolge scheitern lassen
- **Picture**: Oben der Fünfzeiler aus dem Alltag, groß gesetzt. Darunter eine Zeitleiste: „COMMIT“ – Blitz „Crash“ – „send()“ ausgegraut. Am Ende die Bestellkarte „#4711“ in der DB, daneben Kafka leer und rot.
- **On the slide**: `@Transactional void placeOrder() { orders.save(order); kafka.send("orders", event); }` / „COMMIT“ / „Crash“ / „send()“
- **Clicks**: 1. Commit. 2. Crash. 3. send() wird grau, Kafka rot.
- **Speaker notes**: So sieht es in fast jedem Projekt aus. Läuft send() nach dem Commit – etwa in einem Listener nach der Transaktion –, reicht eine Millisekunde Deploy, OOM-Kill oder Netzwerkausfall dazwischen. Retry im Code hilft nicht, denn der Prozess ist weg.
- **Minutes**: 2
- **Sources**: none

### 4. Erst senden, dann speichern: Das Event erzählt etwas, das nie passiert ist

- **Section**: Das Problem
- **Purpose**: Die zweite Reihenfolge scheitern lassen
- **Picture**: Dieselbe Zeitleiste, umgekehrt: „send()“ – „Rollback“. Die Bestellkarte „#4711“ liegt in Kafka, die DB ist leer und rot.
- **On the slide**: „send()“ / „Rollback“ / „Unique-Constraint verletzt“
- **Clicks**: 1. send(). 2. Rollback, DB rot.
- **Speaker notes**: Steht send() innerhalb der @Transactional-Methode, wird vor dem Commit gesendet. Scheitert der Commit dann – Unique-Constraint, Verbindung reißt ab –, packt der Versand ein Paket für eine Bestellung, die es nicht gibt. Das ist schlimmer als ein verlorenes Event.
- **Minutes**: 1
- **Sources**: none

### 5. Verteilte Transaktionen lösen das – zu einem Preis, den kaum jemand zahlt

- **Section**: Das Problem
- **Purpose**: 2PC als Ausweg nennen und begründet verwerfen
- **Picture**: Ein Koordinator „2PC“ spannt Fäden zu Datenbank und Kafka. Der Faden zu Kafka endet an einem durchgestrichenen Stecker „kein XA“.
- **On the slide**: „2PC“ / „Kafka: kein XA“
- **Clicks**: none
- **Speaker notes**: Two-Phase-Commit: Ein Koordinator fragt erst alle Beteiligten, ob sie committen können, und gibt dann allen gemeinsam das Go; fällt einer aus, warten alle. Kafka kann kein XA. Neuere Versionen können über KIP-939 an einem extern koordinierten 2PC teilnehmen, aber man braucht einen eigenen Koordinator, und die Verfügbarkeit aller bleibt gekoppelt.
- **Minutes**: 1
- **Sources**: https://microservices.io/patterns/data/transactional-outbox.html, https://cwiki.apache.org/confluence/spaces/KAFKA/pages/255071659/KIP-939+Support+Participation+in+2PC

### 6. Die Outbox

- **Section**: Die Outbox
- **Purpose**: Kapitelwechsel
- **Picture**: Ein großer Briefkasten-Umriss, das Wort „Outbox“.
- **On the slide**: „Die Outbox“
- **Clicks**: none
- **Speaker notes**: Outbox heißt Postausgang: Wie im Mailprogramm liegt die Nachricht erst im Postausgang und wird später verschickt. Die Idee ist so einfach, dass sie fast enttäuscht.
- **Minutes**: 0,5
- **Sources**: none

### 7. Das Event landet in derselben Transaktion wie die Daten

- **Section**: Die Outbox
- **Purpose**: Kern des Patterns: eine Datenbank, zwei Tabellen, ein Commit
- **Picture**: Links eine Datenbank, darin zwei Tabellen „orders“ und „outbox“. Eine Outbox-Zeile ist lesbar: `id`, `aggregate_id = 4711`, `type = OrderCreated`, `sent_at = null`, die Spalte `id` hervorgehoben. Eine einzige Klammer „ein Commit“ umfasst beide Tabellen – diesmal hält sie. Rechts ist Platz für das, was auf Folie 8 dazukommt.
- **On the slide**: „orders“ / „outbox“ / „ein Commit“ / die Outbox-Zeile
- **Clicks**: 1. Zeile in orders. 2. Zeile in outbox. 3. Die Klammer schließt sich.
- **Speaker notes**: Dieselbe @Transactional-Methode macht orders.save() und outbox.save(); kafka.send() fliegt raus. Entweder beides ist committed oder nichts. Merkt euch die id und die aggregate_id: Beide brauchen wir gleich noch.
- **Minutes**: 1,5
- **Sources**: none

### 8. Verschickt wird danach: Ein Relay leert die Outbox

- **Section**: Die Outbox
- **Purpose**: Den zweiten Teil ergänzen: wie das Event aus der Tabelle in den Broker kommt
- **Picture**: Dasselbe Bild wie Folie 7, die Datenbank bleibt an ihrer Stelle. Rechts kommen ein Relay und Kafka dazu. Die Outbox-Zeile wandert zu Kafka, Kafka antwortet mit „ack“, erst dann wird `sent_at` gesetzt.
- **On the slide**: „Relay“ / „Kafka“ / „ack“
- **Clicks**: 1. Relay liest. 2. Relay sendet. 3. Kafka bestätigt mit „ack“. 4. Zeile wird abgehakt.
- **Speaker notes**: Im einfachsten Fall eine @Scheduled-Methode im selben Service: ungesendete Zeilen lesen, an Kafka senden, auf die Bestätigung warten (acks=all), abhaken. Mit mehreren Pods holt jede Instanz ihre Zeilen mit SELECT … FOR UPDATE SKIP LOCKED, oder nur eine Instanz läuft das Relay (ShedLock). Die aggregate_id wird der Kafka-Key, so bleibt die Reihenfolge pro Bestellung erhalten. Und was passiert, wenn das Relay nach dem Senden, aber vor dem Abhaken abstürzt? Gleich.
- **Minutes**: 1,5
- **Sources**: none

### 9. Polling oder Log-Tailing: zwei Wege, die Outbox zu leeren

- **Section**: Die Outbox
- **Purpose**: Die zwei Implementierungsvarianten über ihren Unterschied in der Zeit zeigen
- **Picture**: Zoom auf die Strecke Outbox → Relay aus Folie 8. Links eine Zeitachse: Die Zeile wartet bis zum nächsten Uhr-Tick, die Lücke ist als Verzögerung markiert. Rechts fließt die Zeile ohne Lücke aus dem Transaktionslog zu Kafka, dazwischen ein Kasten „Debezium“.
- **On the slide**: „Polling“ / „Log-Tailing“ / „Debezium“
- **Clicks**: 1. Polling. 2. Log-Tailing.
- **Speaker notes**: Polling fragt alle paar hundert Millisekunden – einfach, aber mit Verzögerung und DB-Last; dafür braucht es einen Index auf den ungesendeten Zeilen, etwa partiell auf sent_at IS NULL. Log-Tailing: Die Datenbank schreibt jede Änderung ohnehin in ein Log, bei Postgres das WAL. Debezium liest dieses Log mit und gibt jede neue Outbox-Zeile an Kafka weiter. Dafür braucht es Kafka Connect und Debezium im Betrieb.
- **Minutes**: 1
- **Sources**: https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html

### 10. Mindestens einmal heißt: Konsumenten müssen Duplikate aushalten

- **Section**: Konsequenzen
- **Purpose**: Die wichtigste Konsequenz: Idempotenz beim Konsumenten
- **Picture**: Dasselbe Event „#4711 erstellt“ kommt zweimal beim Versand an. Der zweite Umschlag prallt an einem Stempel „schon verarbeitet“ ab.
- **On the slide**: „at-least-once“ / „#4711 erstellt“ ×2 / „schon verarbeitet“
- **Clicks**: 1. Erstes Event. 2. Zweites Event. 3. Stempel.
- **Speaker notes**: Crasht das Relay nach dem Senden, aber vor dem Abhaken, sendet es noch einmal: mindestens einmal, manchmal zweimal. Deshalb trägt jedes Event seine id. Der Konsument speichert sie in einer Tabelle processed_events mit Unique Key, in derselben Transaktion wie die eigentliche Verarbeitung. Ist die id schon drin, wird das Event übersprungen. Das ist dieselbe Idee wie die Outbox, nur auf der Empfängerseite.
- **Minutes**: 1,5
- **Sources**: none

### 11. Die Outbox wächst – plane das Aufräumen von Anfang an

- **Section**: Konsequenzen
- **Purpose**: Die zweite Konsequenz: Betrieb
- **Picture**: Eine große Zahl „2,4 Mio. Zeilen“ und eine Tabelle, die nach unten aus der Folie wächst.
- **On the slide**: „2,4 Mio. Zeilen nach 30 Tagen“
- **Clicks**: none
- **Speaker notes**: Gesendete Zeilen regelmäßig löschen, oder die Tabelle nach Tagen aufteilen und alte Tage komplett wegwerfen. Wer es vergisst, merkt es daran, dass die Abfrage des Relays nach ungesendeten Zeilen immer langsamer wird. Mit Debezium kann man die Zeile direkt nach dem Insert löschen, der Insert steht trotzdem im Log. Die Zahl ist ein Beispiel für 80.000 Bestellungen am Tag.
- **Minutes**: 1
- **Sources**: none

### 12. Speichern und Event in einem Commit – verschickt wird danach

- **Section**: Abschluss
- **Purpose**: Takeaway wiederholen und den Einstieg auflösen
- **Picture**: Die Szene von Folie 1, diesmal mit durchgehendem Pfeil: „#4711 → Versand ✓“. Daneben der Satz groß.
- **On the slide**: „Speichern und Event in einem Commit.“ / „Verschickt wird danach.“
- **Clicks**: none
- **Speaker notes**: Diesmal kommt der Versand an. Wenn ihr nur eines mitnehmt: Schreibt das Event in derselben Transaktion wie die Daten – verschickt wird es danach. Fragen?
- **Minutes**: 1
- **Sources**: none

## Open questions

- Gibt es ein eigenes Beispiel aus einem Projekt, das Folie 1 ersetzen kann?
- Ab welcher Kafka-Version KIP-939 verfügbar ist, steht noch nicht fest; vor dem Talk in den Apache-Release-Notes prüfen.

## Review log

### Round 1

- Applied `expert-1`: Folie 2 Notes: Springs Kafka-Transaktion sind zwei Commits nacheinander, Exactly-once nur innerhalb von Kafka.
- Applied `expert-2`: Folie 8 Notes: mehrere Pods (SKIP LOCKED oder ShedLock), aggregate_id als Kafka-Key.
- Applied `expert-3`: aggregate_id in der Outbox-Zeile auf Folie 7, Reihenfolge pro Bestellung in Folie 8 Notes.
- Applied `expert-4`: Folie 8 Klick „ack“ vor dem Abhaken, Notes: acks=all, auf das Ergebnis warten.
- Applied `expert-5`: Folie 5 „Kafka: kein XA“, KIP-939 in den Notes mit Quelle; Version als offene Frage.
- Applied `expert-6`: Folie 10 Notes: processed_events in derselben Transaktion.
- Applied `expert-7`, `expert-8`: Folie 11 und 9 Notes: Debezium löscht sofort, DB-Last und partieller Index.
- Applied `newcomer-1`, `coach-2`: der Fünfzeiler auf Folie 3, Notes ordnen send() innerhalb/außerhalb den Folien 3 und 4 zu.
- Applied `newcomer-2`: Folie 4 Ursache „Unique-Constraint verletzt“.
- Applied `newcomer-3`: Folie 5 Notes erklären 2PC in einem Satz.
- Applied `newcomer-4`: Folie 6 Notes erklären „Postausgang“.
- Applied `newcomer-5`: Outbox-Zeile auf Folie 7, Notes mit outbox.save().
- Applied `newcomer-6`: Folie 8 Notes: das Relay als @Scheduled-Methode.
- Applied `newcomer-7`: Folie 9 Notes erklären WAL und Debezium.
- Applied `newcomer-8`: Brücke am Ende von Folie 8, Folie 10 übersetzt at-least-once.
- Applied `newcomer-9`, `newcomer-10`, `newcomer-11`: konkrete Notes auf Folie 10, 11 und 12.
- Applied `coach-1`: Folie 12 Notes wiederholen den Takeaway wörtlich.
- Applied `coach-3`: Folie 8 heißt „Verschickt wird danach: …“.
- Applied `coach-4`: Folie 12 löst die Szene von Folie 1 auf.
- Applied `designer-1`: Folie 5 als Koordinator mit durchgestrichenem Stecker statt Waage.
- Applied `designer-2`: Folie 9 zeigt den Unterschied als Zeit statt als Pro/Contra-Liste.
- Applied `designer-3`: Folien 3 und 4 zeigen Endzustände mit Bestellkarte, rot auf der jeweils kaputten Seite.
- Applied `designer-4`: Folien 7 und 8 als ein wachsendes Bild, Folie 9 als Zoom.
- Rejected `coach-2` (Teil): kein eigener Code-Klick auf Folie 7; der Code steht schon auf Folie 3, und Folie 7 zeigt die Outbox-Zeile.
