# unterricht-web

Interaktive Unterrichtsmaterialien für Informatik am bayerischen Gymnasium.

Das Projekt soll zusammenhängende Unterrichtseinheiten mit Erklärungen, Aufgaben und interaktiven Lernwerkzeugen im Browser bereitstellen. Persönliche Antworten sollen gespeichert, exportiert und zusammen mit den Aufgaben gedruckt werden können.

## Aktueller Stand

Git und das Go-Modul sind eingerichtet. Die Website besteht aus einer Startseite mit sieben Jahrgangsstufen und elf direkt erreichbaren Kursübersichten sowie einer ersten Unterrichtseinheit zum Einstieg in Datenbanken. Alle Seiten verwenden dieselbe Gestaltung. Die vollständige Jahrgangsauswahl ist eine Vorschau der späteren Navigation: Außer Informatik 9 enthalten die Kurse bisher nur die Lernbereiche und den passenden Lehrplanlink, noch keine Unterrichtseinheiten.

Die Startseite gruppiert die Kurse nach Jahrgangsstufe. In 6 und 7 ist der Schwerpunkt Informatik aus Natur und Technik für alle Zweige gemeinsam, in 9 und 10 gibt es Informatik am NTG. Jahrgangsstufe 11 zeigt NTG und spät beginnende Informatik, Jahrgangsstufe 12 die Varianten grundlegend, Leistungsfach und spät beginnend. In 13 ist das grundlegende Niveau wieder gemeinsam; das Leistungsfach bleibt separat. Wirtschaftsinformatik ist nicht Teil dieser Vorschau. Die Seitenleiste der Startseite bietet Sprunglinks zu den Jahrgangsstufen. Innerhalb eines Kurses zeigt sie den aktuellen Kurs und dessen Lernbereiche; „Jahrgang wechseln“ führt zur passenden Stelle der Startseite zurück.

Die Übersicht für Informatik 9 (NTG) enthält die vier offiziellen Lernbereiche. Die Datenbankeinheit gehört zu Lernbereich 2. Die übrigen Bereiche haben noch keine Unterrichtseinheiten. Innerhalb der Kurse stehen die Lernbereichstitel ohne zusätzliche Kurzbeschreibungen; die Themenvorschau bleibt auf der Startseite.

Die Datenbankeinheit enthält eine Beispieltabelle, Grundbegriffe, eine Textaufgabe und eine statische SQL-Beispielabfrage. JavaScript übernimmt die eingegebene Antwort in eine Sicherungsansicht; eine dauerhafte Speicherung ist noch nicht vorhanden. Die Übersichtsseiten benötigen kein JavaScript.

Der Nutzer hat in `cmd/preview/main.go` einen lokalen HTTP-Server mit der Go-Standardbibliothek implementiert. Das zweite Go-Kommando `cmd/build` erzeugt die Unterrichtseinheiten aus Markdown und einer gemeinsamen HTML-Vorlage. Der Vorschau-Server liefert die fertigen Dateien unter `web/` aus. Nach Änderungen an Inhalten oder Vorlage wird der Generator erneut ausgeführt und die Browserseite neu geladen.

## Website erzeugen

Beide Kommandos werden vom Projektverzeichnis aus gestartet:

```sh
go run ./cmd/build
go run ./cmd/preview
```

`build` liest alle `.md`-Dateien unter `content/`, einschließlich der Unterordner, und beendet sich nach dem Schreiben. `preview` läuft weiter und stellt die Website unter `http://127.0.0.1:8080/` bereit. Läuft der Vorschau-Server schon, genügt es, `go run ./cmd/build` in einem zweiten Terminal auszuführen und die Seite neu zu laden. Einen automatischen Dateiwächter gibt es noch nicht.

Die Unterrichtsseiten unter `web/` sind jetzt erzeugte Dateien: Änderungen gehören in `content/` oder `templates/`, sonst überschreibt der nächste Build sie. Die erzeugten Seiten bleiben zunächst mit im Git-Repository, damit `web/` eine vollständige, direkt auslieferbare Website enthält. Startseite, Kursübersichten, CSS und JavaScript werden weiterhin direkt unter `web/` gepflegt.

Bei einem Fehler in Inhalt, Metadaten oder Vorlage schreibt der Generator keine Seiten und nennt die betroffene Datei. Anschließend ersetzt er jede fertige Seite einzeln über eine temporäre Datei. Ein Schreibfehler, etwa durch eine volle Festplatte, kann den Vorgang nach einigen bereits ersetzten Seiten abbrechen; der gesamte Build ist keine Dateisystem-Transaktion. Vorhandene Dateien ohne zugehörige Markdown-Quelle werden nicht gelöscht. Beim Umbenennen oder Entfernen einer Quelle muss deshalb die alte erzeugte Seite vorerst ebenfalls manuell entfernt werden.

## Go-Code lesen

Der Einstieg ist `cmd/build/main.go`; die eigentliche Logik liegt in `internal/generator/`. `cmd/` enthält die ausführbaren Programme, `internal/` projektinterne Pakete, die andere Go-Module nicht importieren können. Vorschau und Generator gehören zum selben Go-Modul und verwenden dieselbe Toolchain.

Eine sinnvolle Lesereihenfolge:

1. `cmd/build/main.go`: Generator aufrufen, Fehler melden, erzeugte Dateien ausgeben.
2. `internal/generator/build.go`: `Build` koordiniert das Einlesen, Prüfen, Rendern und Schreiben.
3. `internal/generator/lesson.go`: YAML-Dateikopf vom Markdown trennen und Metadaten einlesen.
4. `internal/generator/catalog.go`: Kursangaben einlesen und prüfen.
5. `internal/generator/render.go`: Markdown in HTML umwandeln, Navigationslinks berechnen und die Vorlage ausführen.

Für die Formatparser verwenden wir [Goldmark](https://github.com/yuin/goldmark) und [go-yaml](https://github.com/yaml/go-yaml). `html/template`, Dateizugriffe und der Vorschau-Server stammen aus der Go-Standardbibliothek. Die Versionen der Bibliotheken stehen in `go.mod`, ihre Prüfsummen in `go.sum`. Go lädt sie beim ersten Aufruf selbst herunter; dafür wird Internetzugang benötigt.

Die Tests prüfen den vollständigen Build der Beispielseite, eine zweite Kursvariante, relative Links, HTML-Maskierung, eingebettete Formulare und Fehlerfälle. Ausführen mit:

```sh
go test ./...
go vet ./...
```

## Inhalt und HTML-Vorlage

`content/informatik/09/datenbanken/einfuehrung.md` enthält die Datenbankeinheit. Der Kopf zwischen den beiden `---`-Zeilen ist YAML-Frontmatter: Er beschreibt die Einheit und gehört nicht zum sichtbaren Unterrichtstext.

| Angabe | Zweck |
| --- | --- |
| `id` | Stabile Kennung der Einheit; bleibt bei Umbenennungen erhalten. |
| `title`, `description` | Seitentitel und Beschreibung für den HTML-Kopf. |
| `course`, `area` | Zuordnung zum Kurs und dessen Lernbereich. |
| `scripts` | Benötigte Skripte, relativ zum Ordner `web/`. |
| `navigation` | Abschnitts-IDs mit kurzen Beschriftungen für die Seitenleiste. |

Die Kennungen `db-einfuehrung` und `db-tabellenbegriffe` bleiben erhalten. Fließtext, Hervorhebungen und Inline-Code verwenden Markdown. Die HTML-Abschnitte bewahren vorerst die vorhandenen Überschriften-IDs, Abschnittsstruktur, Tabellenbeschriftungen, Formularfelder und die gestaltete SQL-Abfrage. Leerzeilen zwischen HTML-Blöcken und Markdown-Absätzen sind absichtlich gesetzt, damit ein CommonMark-Parser den normalen Text als Markdown erkennt. Das Inhaltsformat ist zunächst CommonMark mit eingebettetem HTML, ohne eigene Kurzbefehle oder besondere Markdown-Erweiterungen.

`templates/lesson.html` enthält die gemeinsame Seitenhülle für Unterrichtseinheiten: HTML-Kopf, CSS- und Skripteinbindung, Seitenleiste, Hauptüberschrift und Rückverweis zur Kursübersicht. Die Vorlage verwendet die Syntax von Gos Standardpaket [`html/template`](https://pkg.go.dev/html/template). Sie enthält keine fest eingetragenen Unterrichtstitel oder Jahrgangsstufen.

Der Generator übergibt der Vorlage folgende Daten:

- `ID`, `Title`, `Description`, `Scripts` und `Navigation` aus den Metadaten; Navigationseinträge besitzen die Go-Felder `ID` und `Label`.
- `Content`: das bereits aus Markdown umgewandelte HTML des Unterrichtstextes.
- `RootPath`: den relativen Weg vom Ausgabeordner zur Website-Wurzel, für die erste Einheit also `../../../../`.
- `Course.Title`, `Course.Variant`, `Course.URL` und `Course.YearURL`: die Kursbezeichnung und die relativ zur Ausgabeseite berechneten Navigationsziele. Für die erste Einheit sind dies `Informatik 9`, `NTG`, `../../` und `../../../../#jahrgang-9`. Die Kursangaben stammen aus `content/courses.yaml`.
- `OverviewURL`: den Rückverweis zum Lernbereich, hier `../../#datenbanken`.

Der Ablauf ist `Markdown samt Metadaten → Markdown-Parser → HTML-Inhalt → html/template → fertige HTML-Datei`. Aus `content/informatik/09/datenbanken/einfuehrung.md` entsteht `web/informatik/09/datenbanken/einfuehrung/index.html`. Kurs- und Startseiten werden in dieser Etappe noch nicht auf Vorlagen umgestellt.

`html/template` maskiert gewöhnliche Textwerte automatisch. Nur das vom Generator aus den lokalen, selbst verfassten Inhalten erzeugte `Content` wird als `template.HTML` eingesetzt. Goldmark erhält das eingebettete HTML dieser Autoreninhalte durch seine Option `WithUnsafe`. Dieser Verarbeitungspfad ist ausschließlich für vertrauenswürdige Autoreninhalte gedacht. Schülerantworten bleiben davon getrennt und werden weiterhin im Browser als Text behandelt.

## Weitere Einheiten hinzufügen

1. Eine `.md`-Datei unter `content/<Kurspfad>/<Lernbereich>/<Einheit>.md` anlegen. Für den bestehenden Kurs etwa `content/informatik/09/datenbanken/tabellenschema.md`.
2. Einen YAML-Dateikopf wie im vorhandenen Beispiel ergänzen. `id`, `title`, `description`, `course` und `area` sind Pflichtfelder. Jede Einheit braucht eine eigene stabile ID; `scripts` und `navigation` sind optional.
3. Bei einem neuen Kurs dessen Angaben in `content/courses.yaml` ergänzen. `path` bezeichnet seinen Ordner relativ zu `web/`, `year` den Jahrgang auf der Startseite und `areas` die Abschnitts-IDs seiner Kursübersicht. Zunächst ist nur Informatik 9 eingetragen, weil nur dafür Markdown-Inhalte vorhanden sind.
4. `go run ./cmd/build` ausführen. Die neue Seite ist danach unter dem entsprechenden Pfad erreichbar. Den Link in der Kursübersicht vorerst von Hand ergänzen.

Datei- und Ordnernamen der Inhalte sowie IDs verwenden Kleinbuchstaben, Ziffern und Bindestriche. Die Einheit muss unter dem angegebenen Kurs und Lernbereich liegen. Einträge in `navigation` verweisen auf selbst gesetzte HTML-IDs im Unterrichtstext; deren Existenz wird noch nicht automatisch geprüft. `scripts` nennt vorhandene lokale `.js`-Dateien relativ zu `web/`.

Die Kursübersicht muss bereits existieren; sie wird durch den Katalog noch nicht erzeugt. Andere Dateien unter `content/`, etwa Bilder oder PDFs, werden derzeit nicht kopiert. Solche Materialien können vorerst direkt in `web/` liegen. Links im Unterrichtstext bleiben unverändert und beziehen sich auf den Ordner der **fertigen HTML-Seite**: Aus `datenbanken/einfuehrung.md` wird der Seitenordner `datenbanken/einfuehrung/`.

## Dateien und Vorschau

```text
cmd/build/main.go     Einstiegspunkt des Generators
cmd/preview/main.go   Lokaler Vorschau-Server
internal/generator/  Generatorlogik und Tests
content/courses.yaml Kursangaben für die vorhandenen Markdown-Einheiten
content/informatik/09/datenbanken/einfuehrung.md
                     Quelle der ersten Einheit
templates/lesson.html
                     Gemeinsame HTML-Vorlage für Unterrichtseinheiten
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
- Go in mindestens der in `go.mod` angegebenen Version für Generator und Vorschau-Server.
- Ein Browser für die Unterrichtsseiten.
- Optional die GitHub CLI `gh` für die Arbeit mit dem GitHub-Repository.

Eine zusätzliche JavaScript-Toolchain ist zunächst nicht vorgesehen.

## Zusammenarbeit

Die Architekturentscheidungen und Hinweise für die Zusammenarbeit stehen in [AGENTS.md](AGENTS.md).
