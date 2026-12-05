# unterricht-web

Interaktive Unterrichtsmaterialien für Informatik am bayerischen Gymnasium.

Das Projekt soll zusammenhängende Unterrichtseinheiten mit Erklärungen, Aufgaben und interaktiven Lernwerkzeugen im Browser bereitstellen. Persönliche Antworten sollen gespeichert, exportiert und zusammen mit den Aufgaben gedruckt werden können.

## Aktueller Stand

Git und das Go-Modul sind eingerichtet. Die Website besteht aus einer Startseite mit sieben Jahrgangsstufen und elf direkt erreichbaren Kursübersichten sowie einer ersten Unterrichtseinheit zum Einstieg in Datenbanken. Alle Seiten verwenden dieselbe Gestaltung. Die vollständige Jahrgangsauswahl ist eine Vorschau der späteren Navigation: Außer Informatik 9 enthalten die Kurse bisher nur die Lernbereiche und den passenden Lehrplanlink, noch keine Unterrichtseinheiten.

Die Startseite gruppiert die Kurse nach Jahrgangsstufe. In 6 und 7 ist der Schwerpunkt Informatik aus Natur und Technik für alle Zweige gemeinsam, in 9 und 10 gibt es Informatik am NTG. Jahrgangsstufe 11 zeigt NTG und spät beginnende Informatik, Jahrgangsstufe 12 die Varianten grundlegend, Leistungsfach und spät beginnend. In 13 ist das grundlegende Niveau wieder gemeinsam; das Leistungsfach bleibt separat. Wirtschaftsinformatik ist nicht Teil dieser Vorschau. Die Seitenleiste der Startseite bietet Sprunglinks zu den Jahrgangsstufen. Innerhalb eines Kurses zeigt sie den aktuellen Kurs und dessen Lernbereiche; „Jahrgang wechseln“ führt zur passenden Stelle der Startseite zurück.

Die Übersicht für Informatik 9 (NTG) enthält die vier offiziellen Lernbereiche. Die Datenbankeinheit gehört zu Lernbereich 2. Die übrigen Bereiche haben noch keine Unterrichtseinheiten. Innerhalb der Kurse stehen die Lernbereichstitel ohne zusätzliche Kurzbeschreibungen; die Themenvorschau bleibt auf der Startseite.

Die Datenbankeinheit enthält eine Beispieltabelle, Grundbegriffe, eine Textaufgabe und eine statische SQL-Beispielabfrage. JavaScript übernimmt die eingegebene Antwort in eine Sicherungsansicht; eine dauerhafte Speicherung ist noch nicht vorhanden. Die Übersichtsseiten benötigen kein JavaScript.

Der Nutzer hat in `cmd/preview/main.go` einen lokalen HTTP-Server mit der Go-Standardbibliothek implementiert. Die Seiten werden derzeit von Hand gepflegt. Als nächster Entwicklungsschritt ist ein eigener, kleiner Go-Generator mit einem vorhandenen Markdown-Parser und gemeinsamen Seitenvorlagen vorgesehen.

## Dateien und Vorschau

```text
cmd/preview/main.go   Lokaler Vorschau-Server
web/
├── index.html       Startseite
├── css/site.css     Gemeinsame Gestaltung und einfache Druckbasis
├── js/main.js       Antwortfunktion der Datenbankeinheit
└── informatik/
    ├── 06/index.html                  Natur und Technik · Informatik
    ├── 07/index.html                  Natur und Technik · Informatik
    ├── 09/index.html                  NTG
    ├── 09/datenbanken/einfuehrung/index.html
    ├── 10/index.html                  NTG
    ├── 11/ntg/index.html
    ├── 11/spaet-beginnend/index.html
    ├── 12/grundlegend/index.html
    ├── 12/leistungsfach/index.html
    ├── 12/spaet-beginnend/index.html
    ├── 13/grundlegend/index.html
    └── 13/leistungsfach/index.html
```

Den Go-Server vom Projektverzeichnis aus starten. Er stellt den Ordner `web` unter `http://127.0.0.1:8080/` bereit und gibt Startfehler aus. Er erzeugt keine HTML-Dateien und verarbeitet keine Schülerantworten.

```sh
go run ./cmd/preview
```

Die Seiten sind beispielsweise unter `/`, `/informatik/09/`, `/informatik/12/leistungsfach/` und `/informatik/09/datenbanken/einfuehrung/` erreichbar. Der Datei-Handler liefert in jedem Kursverzeichnis dessen `index.html` aus. Die HTML-Dateien verwenden relative Links, damit sie auch unter einem gemeinsamen Veröffentlichungspfad funktionieren. Nicht jeder Zwischenordner besitzt eine eigene Übersichtsseite; die Navigation verlinkt direkt auf vorhandene Seiten.

## Inhaltliche Referenz

Die Zuordnung der Kursvarianten folgt dem [Fachprofil Informatik im LehrplanPLUS](https://www.lehrplanplus.bayern.de/fachprofil/gymnasium/informatik). Die neuen Kursübersichten übernehmen die Lernbereichstitel aus den jeweils dort verlinkten offiziellen Fachlehrplänen; die Themenzeilen auf der Startseite sind kurze Zusammenfassungen. Natur und Technik wird auf seinen Schwerpunkt Informatik begrenzt. Es werden keine Unterrichtseinheiten oder Materialien vorgetäuscht.

Die Lernbereiche für Informatik 9 (NTG) stammen aus dem bereitgestellten Lehrplanauszug `INF09-NTG_LPP.pdf` vom 29.01.2026 und wurden mit dem [offiziellen Fachlehrplan im LehrplanPLUS](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/informatik) abgeglichen. Die offiziellen Bereichstitel bleiben unverändert. Die Website verlinkt den Lehrplan in der Jahrgangsübersicht; das persönliche PDF wird nicht mitveröffentlicht.

Der erste Entwurf orientiert sich an den Lernzielen in PULT unter `sequences/9/informatik-ntg/grundlagen-der-datenmodellierung-und-relationaler-datenbanksysteme/stunden/stunde-01/ziele.md` und `stunden/stunde-02/ziele.md` im selben Sequenzordner. Die Vorbereitungsdateien waren zum Zeitpunkt des Entwurfs noch leer. Die Bücher und Tabellendaten der Beispielseite sind frei erfunden. PULT-Dateien werden weder eingebunden noch verändert.

Die Gestaltung verwendet ein helles Layout mit sparsamen Pastellakzenten, lose angeregt durch [AnuPpuccin](https://github.com/AnuPpuccin/AnuPpuccin). Es wurde kein Theme-Code übernommen. Schriftarten, Skripte und Styles werden nicht von externen Diensten geladen. Ein Darkmode und ausgearbeitete getrennte Druckfassungen sind noch nicht umgesetzt.

Die Oberfläche verwendet sachliche Überschriften und kurze Einleitungen. Die Startseite enthält einen Einführungstext und eine konkrete Themenvorschau pro Kursvariante. Auf großen Bildschirmen steht die Jahrgangsstufe links neben ihren Kurseinträgen, auf schmalen Bildschirmen darüber. Die Seitenleiste hat auf großen Bildschirmen eine feste Breite; auf schmalen Bildschirmen steht die Navigation über dem Inhalt. Ein eigener Bereich für jahrgangsübergreifende Übungen ist eine mögliche spätere Erweiterung.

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
