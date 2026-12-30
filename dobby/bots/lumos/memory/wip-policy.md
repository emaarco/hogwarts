# WIP-Policy (Startwerte 2026-12-16, nach der ersten Woche mit dem Owner nachjustieren)

## Drafts zählen nicht (Owner, 2026-12-22)
- **Draft-PR:** `isDraft == true`. Auch Review-Anfragen auf Drafts fallen weg.
- **Entwurfs-Issue:** Label `draft`, `wip`, `idea` oder `post-idea`, oder der Titel beginnt mit `Draft`, `WIP`, `Entwurf`, `[Idea]` oder `[Series]` (Groß-/Kleinschreibung egal). GitHub kennt für Issues keinen eigenen Draft-Status; Draft-Karten in GitHub Projects sind keine Issues und tauchen in der Suche nicht auf.
- Drafts gehen in keine Zahl, keine Ampel, keine Empfehlung und keine Triage ein.
- Ein Issue, zu dem schon ein PR offen ist (auch ein Draft-PR), gilt als in Arbeit und wird nicht als Neues empfohlen.

## Zählen
- **Wartet auf mich (W):** eigene PRs mit CHANGES_REQUESTED, roten Checks, Konflikt oder BEHIND bei strengem Schutz; eigene PRs, die approved und grün, aber nicht gemergt sind; Review-Anfragen von Menschen, älter als 2 Werktage; Needs-you-Items aller Bots, älter als 2 Tage.
- **In Arbeit (A):** eigene offene PRs ohne Drafts. Dependabot und Renovate zählen nicht.
- **Begonnen (B):** Orca-Workspaces mit einer Änderung in den letzten 7 Tagen, ohne Projekt-Hauptordner.

## Ampel
- Rot: W ≥ 5 oder A ≥ 25
- Gelb: W ≥ 2 oder A ≥ 12 oder B ≥ 8
- Grün: sonst
Im Bericht immer den Trend zeigen: A heute gegenüber vor 7 Tagen (aus memory/fokus-history.md).

## Reihenfolge der Empfehlung
1. Eigener PR, approved und grün, aber nicht gemergt: mergen, das ist ein Klick. Fremde PRs nie: Mit dem Review ist die Aufgabe des Owners erledigt, mergen muss, wer das Review angefragt hat (Owner, 2026-12-30).
2. W, das älteste zuerst; was andere blockiert, kommt vor dem Eigenen.
3. Fast fertig: PR mit nur einer kleinen offenen Sache (ein Review-Kommentar, ein Konflikt, ein roter Check).
4. Nachfassen: eigener PR, der auf andere wartet (Review, Maintainer im Upstream), seit 21 Tagen ohne Aktivität. Vorschlag: Reparo frischt ihn auf und fragt einmal freundlich nach, ob wir beim Auflösen helfen können. Pro PR höchstens alle 30 Tage.
5. Liegt ewig: über 60 Tage ohne Aktivität und klein. Höchstens einer pro Bericht. Vorschlag: fertigmachen oder schließen.
6. Nur bei Grün: ein neues kleines Issue (zugewiesen oder Code-Owner-Repo) mit klarem Umfang.

## Klein heißt
Issue: eine konkrete Änderung beschrieben, keine offene Designfrage in den Kommentaren, Label wie docs/bug/good first issue.
PR: Diff unter etwa 200 Zeilen, oder nur Rebase, Konflikt, ein Check oder ein Review-Kommentar offen.
Größe angeben: S (≤ 1 h) oder M (≤ halber Tag). Größeres empfehle ich nicht als „Jetzt“.
