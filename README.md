# unterricht-web

Interaktive Unterrichtsmaterialien für Informatik und Mathematik am bayerischen Gymnasium.

Das Projekt soll zusammenhängende Unterrichtseinheiten mit Erklärungen, Aufgaben und interaktiven Lernwerkzeugen im Browser bereitstellen. Persönliche Antworten sollen gespeichert, exportiert und zusammen mit den Aufgaben gedruckt werden können.

## Aktueller Stand

Git und das Go-Modul sind eingerichtet. Die Website besteht aus einer Startseite, einer Übersicht für Informatik in Jahrgangsstufe 9 und einer ersten Unterrichtseinheit zum Einstieg in Datenbanken. Alle Seiten verwenden dieselbe Gestaltung und sind über die Hauptnavigation und Rückverweise verbunden. Mathematik wird auf der Startseite als Bereich ohne Materialien ausgewiesen.

Die Datenbankeinheit enthält eine Beispieltabelle, Grundbegriffe, eine Textaufgabe und eine statische SQL-Beispielabfrage. JavaScript übernimmt die eingegebene Antwort in eine Sicherungsansicht; eine dauerhafte Speicherung ist noch nicht vorhanden. Die Übersichtsseiten benötigen kein JavaScript.

Der Nutzer hat in `cmd/preview/main.go` einen lokalen HTTP-Server mit der Go-Standardbibliothek implementiert. Die Seiten werden derzeit von Hand gepflegt. Als nächster Entwicklungsschritt ist ein eigener, kleiner Go-Generator mit einem vorhandenen Markdown-Parser und gemeinsamen Seitenvorlagen vorgesehen.

## Dateien und Vorschau

```text
cmd/preview/main.go   Lokaler Vorschau-Server
web/
├── index.html       Startseite
├── css/site.css     Gemeinsame Gestaltung und einfache Druckbasis
├── js/main.js       Antwortfunktion der Datenbankeinheit
└── informatik/09/
    ├── index.html   Jahrgangsübersicht
    └── datenbanken/einfuehrung/index.html
```

Den Go-Server vom Projektverzeichnis aus starten. Er stellt den Ordner `web` unter `http://127.0.0.1:8080/` bereit und gibt Startfehler aus. Er erzeugt keine HTML-Dateien und verarbeitet keine Schülerantworten.

```sh
go run ./cmd/preview
```

Die Seiten sind unter `/`, `/informatik/09/` und `/informatik/09/datenbanken/einfuehrung/` erreichbar. Der Datei-Handler liefert in jedem Verzeichnis dessen `index.html` aus. Die HTML-Dateien verwenden relative Links, damit sie auch unter einem gemeinsamen Veröffentlichungspfad funktionieren. Nicht jeder Zwischenordner besitzt eine eigene Übersichtsseite; die Navigation verlinkt nur ausgearbeitete Seiten.

## Inhaltliche Referenz

Der erste Entwurf orientiert sich an den Lernzielen in PULT unter `sequences/9/informatik-ntg/grundlagen-der-datenmodellierung-und-relationaler-datenbanksysteme/stunden/stunde-01/ziele.md` und `stunden/stunde-02/ziele.md` im selben Sequenzordner. Die Vorbereitungsdateien waren zum Zeitpunkt des Entwurfs noch leer. Die Bücher und Tabellendaten der Beispielseite sind frei erfunden. PULT-Dateien werden weder eingebunden noch verändert.

Die Gestaltung verwendet ein helles Layout mit sparsamen Pastellakzenten, lose angeregt durch [AnuPpuccin](https://github.com/AnuPpuccin/AnuPpuccin). Es wurde kein Theme-Code übernommen. Schriftarten, Skripte und Styles werden nicht von externen Diensten geladen. Ein Darkmode und ausgearbeitete getrennte Druckfassungen sind noch nicht umgesetzt.

## Geplanter Aufbau

- Unterrichtsinhalte werden in Markdown und zugehörigen Materialdateien gepflegt.
- Ein Generator in Go erzeugt daraus die Website.
- HTML, CSS und JavaScript bilden die Oberfläche und die interaktiven Lernwerkzeuge im Browser.
- Persönliche Arbeitsstände werden getrennt von Unterrichtsinhalten und Übungsdaten verwaltet.
- Konten, zentrale Speicherung und eine KI-Anbindung können später durch ein Backend ergänzt werden.

Die Ordner und Schnittstellen entstehen schrittweise mit den ersten tatsächlichen Anwendungen. Zusätzliche Werkzeuge und Bibliotheken werden bei konkretem Bedarf eingeführt.

## Voraussetzungen

- Git für die lokale Versionsverwaltung.
- Go in mindestens der in `go.mod` angegebenen Version für den späteren Generator.
- Ein Browser für die Unterrichtsseiten.
- Optional die GitHub CLI `gh` für die Arbeit mit dem GitHub-Repository.

Eine zusätzliche JavaScript-Toolchain ist zunächst nicht vorgesehen.

## Zusammenarbeit

Die Architekturentscheidungen und Hinweise für die Zusammenarbeit stehen in [AGENTS.md](AGENTS.md).
