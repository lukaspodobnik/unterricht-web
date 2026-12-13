# Veröffentlichung auf GitHub Pages

Die Website liegt unter <https://lukaspodobnik.github.io/unterricht-web/>. GitHub liefert die erzeugten Dateien aus; Go wird nur beim Build ausgeführt. Die Lernwerkzeuge einschließlich SQLite laufen im Browser.

## Ablauf

Der Workflow [pages.yml](../.github/workflows/pages.yml) startet bei einem Push nach `main`, bei Pull Requests nach `main` und bei einem manuellen Aufruf über GitHub Actions. Er führt aus:

```sh
go test ./...
go vet ./...
go run ./cmd/build
node --test tests/*.test.cjs
```

Go wird in der Version aus `go.mod` eingerichtet. Node.js 26 wird nur für die JavaScript-Tests benötigt. Bei einem erfolgreichen Lauf auf `main` wird ausschließlich der Inhalt von `web/` als Pages-Artefakt veröffentlicht. Pull Requests und manuell ausgewählte andere Branches veröffentlichen keine Website. Ein fehlgeschlagener Build lässt die bisherige Veröffentlichung bestehen.

In den Repository-Einstellungen steht unter **Settings → Pages → Build and deployment → Source** die Auswahl **GitHub Actions**. Der Workflow verwendet die Umgebung `github-pages` und den von GitHub bereitgestellten kurzlebigen Token; eigene Zugangsdaten im Repository sind nicht erforderlich.

## Parallele Materialarbeit

Eigene Worktrees und Branches können unabhängig weiterbearbeitet werden. Erst fertige Änderungen nach `main` übernehmen und hochladen. Der Workflow baut den hochgeladenen Commit; ungespeicherte oder uncommittete Änderungen anderer Worktrees werden nicht übernommen.

Vor dem Zusammenführen den aktuellen Stand von `main` berücksichtigen. Neue Unterrichtsdateien und ihre generierten Ausgaben gehören weiterhin zusammen. Nach Inhaltsänderungen lokal `go run ./cmd/build` ausführen und die normale Navigation prüfen. Der Generator entfernt veraltete Ausgabedateien nicht automatisch; beim Entfernen oder Verschieben von Inhalten auch die nicht mehr benötigten Ausgabedateien gezielt entfernen.

## Kontrolle und erneute Veröffentlichung

Beim Packen für Pages erzeugt der Workflow zu jeder Datei eine geprüfte gzip-Kopie. Diese Kopien liegen nur im Veröffentlichungsartefakt.

Nach dem Deployment vergleicht der Workflow die ausgelieferten Dateien mit dem eingecheckten Stand unter `web/`. Er ruft sie sowohl ohne Komprimierung als auch mit `Accept-Encoding: gzip` ab und vergleicht den entpackten Inhalt. Dadurch fallen auch leere Antworten mit HTTP-Status 200 auf. Derselbe Test lässt sich im Projektverzeichnis mit `python3 scripts/check-pages.py https://lukaspodobnik.github.io/unterricht-web/` ausführen.

Den Lauf unter **Actions → Website prüfen und veröffentlichen** verfolgen. Bei Erfolg die öffentliche Website prüfen: Einstieg über die Startseite, Kurs und Einheit, SQL-Ausführung, Theorie, Präsentation und Drucksicherung. Links und Materialien müssen unter dem Unterpfad `/unterricht-web/` funktionieren. Für den Unterricht zusätzlich im Schulnetz und auf einem Schülergerät testen.

Eine erneute Veröffentlichung desselben Standes ist dort über **Run workflow** mit dem Branch `main` möglich. Für eine inhaltliche Rücknahme die betreffende Änderung auf `main` mit einem neuen Commit rückgängig machen; dessen Push veröffentlicht den korrigierten Stand.

## Speicherung

Die vorhandene lokale Speicherung bleibt bestehen. Zentrale Speicherung, Konten und Gerätewechsel sind vorerst zurückgestellt; sie werden beim Wechsel auf einen eigenen Server oder bei konkretem Bedarf erneut aufgegriffen.
