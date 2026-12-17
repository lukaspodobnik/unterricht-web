# unterricht-web

Interaktive Unterrichtsmaterialien für Informatik am bayerischen Gymnasium.

Schüler bearbeiten Aufgaben im Unterricht, üben in drei Stufen und lesen die Theorie selbstständig nach. Die Sicherung lässt sich drucken oder als PDF speichern.

## Starten

```sh
go run ./cmd/build
go run ./cmd/preview
```

[Vorschau öffnen](http://127.0.0.1:8080/). Inhalte in `content/`, Vorlagen in `templates/` ändern. Danach neu bauen und die Seite neu laden. Alle HTML-Dateien in `web/` werden generiert.

Pro Worktree einen eigenen Port verwenden, etwa `go run ./cmd/preview -port 8081`.

## Zehnfingertrainer

Unter **Trainer & Spiele → Zehnfingertrainer** öffnet sich die Browseranwendung. Die 18 Lernstufen gelten gemeinsam für Grifftraining, fallende Buchstaben und Abschreibtest. Der Arbeitsstand gilt für die geöffnete Seite.

Die Lernstufen stehen in `trainer/src/curriculum.rs`, längere Abschreibvorlagen in `trainer/material/abschriften.txt`. Beim Zeitschreiben (1, 3, 5 oder 10 Minuten) wird nur bis zur erreichten Stelle gewertet. Die Fallzeiten und Zeichenabstände der vier Spieltempi stehen in `trainer/src/rain.rs`. Die Module `drill.rs`, `rain.rs` und `exam.rs` enthalten die jeweiligen Trainings- und Messregeln. Die HTML-Vorlage liegt unter `templates/zehnfingertrainer.html`, die Gestaltung in `web/css/zehnfingertrainer.css`. Die Browsermodule unter `web/js/zehnfingertrainer/` verbinden den Rust-Kern mit der Oberfläche.

Die gebauten WebAssembly-Dateien liegen im Projekt. Für Änderungen am Rust-Kern werden Rust, das Ziel `wasm32-unknown-unknown` und `wasm-pack` benötigt. Im Projektverzeichnis ausführen:

```sh
cargo test --manifest-path trainer/Cargo.toml --locked
wasm-pack build trainer --target web --release --no-gitignore --no-pack --no-typescript --out-dir ../web/js/zehnfingertrainer/wasm --locked
go run ./cmd/build
```

## Veröffentlichung

Ein Push auf `main` veröffentlicht nach erfolgreichen Tests den Inhalt von `web/` auf [GitHub Pages](https://lukaspodobnik.github.io/unterricht-web/). Pull Requests werden nur geprüft. [Ablauf und Kontrolle](docs/veroeffentlichung.md)

## Aktueller Stand

[Einheiten und nächste Schritte](docs/unterricht-vorbereiten.md#aktuelle-planung) · [Datenbanken 9](docs/planung/datenbanken-09-pruefstand.md) · [OOP 10](docs/planung/oop-10-ntg.md) · [Notizen](docs/planung/notizen.md)

- **Arbeitsstände** speichert `web/js/work-state.js` im Browser je Einheit und Rolle unter `unterricht-web:<Einheiten-ID>:<student|teacher>:v2`. Lehrer- und Schülerantworten bleiben getrennt. Wo „Arbeitsstand mitnehmen“ angeboten wird, ist ein Gerätewechsel per Datei möglich.
- **[Datenbankeinführung](docs/planung/datenbanken-einfuehrung.md)** verwendet denselben Bibliothekskatalog in Theorie, Unterricht und Präsentation. Der Katalog filtert in JavaScript. Eigene SQL-Abfragen laufen mit SQLite über sql.js in einem Web Worker.
- **[Präsentationen](docs/unterricht-vorbereiten.md#arbeitsphasen-auf-folien)** sind über den Fuß der Unterrichtsseite öffentlich erreichbar. Pfeile und Pfeiltasten steuern Folien und Einblendungen in beide Richtungen.
- **[Drucksicherung](docs/sicherungsblaetter.md)** lädt `templates/summary.html` in einem unsichtbaren Frame. `summary-print.js` übergibt auch ungespeicherte Eingaben. `summary-content.js` prüft den Platz, `summary-sql.js` die Übernahme eigener SQL-Lösungen.

## Aufgaben des Generators

`cmd/build/main.go` ruft `generator.Build` aus `internal/generator/` auf:

1. `readCatalog` liest Kurse, Varianten, Lernbereiche, Reihenfolgen und Lehrplanlinks aus `content/courses.yaml`.
2. `collectDocuments` findet Markdown- und HTML-Inhaltsdateien. Es liest ihre Metadaten, lädt benötigte Beispieldaten und prüft IDs, Ablageorte, Reihenfolgen, Seitentypen, Referenzen und angegebene CSS-/JavaScript-Dateien.
3. `prepareSQL` liest bei Bedarf SQL-Aufgaben aus YAML, erzeugt aus den gemeinsamen JSON-Tabellen eine SQLite-Datei und führt die Musterabfragen aus. Ihre Ergebnistabellen werden als JSON zur Prüfung bereitgestellt. Aufgabenmetadaten und Datenvorschauen stehen anschließend der HTML-Vorlage zur Verfügung.
4. `organizeSite` ordnet die Inhalte nach Jahrgang, Kurs, Lernbereich und Seitentyp. Unterrichtseinheiten und Theoriekapitel haben voneinander unabhängige Reihenfolgen; Sicherungen und Präsentationen gehören zu ihrer Einheit.
5. `renderSite` erzeugt Startseite, Kursübersichten, Inhaltsseiten und Weiterleitungen bisheriger Theorieübersichten. Markdown wird mit Goldmark in HTML umgewandelt; HTML-Fragmente können mit Go-Vorlagen Daten und gemeinsame Bausteine einsetzen. Die Seitenhülle ergänzt Navigation, Titel, Stylesheets und die benötigten Skripte.
6. CSS- und JavaScript-Links erhalten eine Versionskennung aus dem Dateiinhalt; Änderungen werden dadurch auch bei vorhandenen Browsercaches geladen. Relative Links verbinden Kurs, Theorie, Unterricht, Sicherung und Präsentation. Die Zuordnung erfolgt über stabile IDs und funktioniert auch bei mehreren Einheiten zu einem Kapitel. Die Ausgabe kann unter einem gemeinsamen Unterpfad gehostet werden.
7. Erst nachdem alle Quellen und Vorlagen verarbeitet und doppelte Ausgabepfade ausgeschlossen sind, schreibt `Build` die fertigen HTML- und Übungsdatendateien. Jede Datei wird atomar ersetzt. Fehler beim Lesen, Prüfen oder Rendern lassen die bisherige Ausgabe unverändert. Ein Schreibfehler kann dagegen einen teilweise aktualisierten Gesamtstand hinterlassen; der gesamte Build ist keine Transaktion.

Der Generator läuft **vor** dem Aufruf der Website. Er beantwortet keine Browseranfragen und verarbeitet keine Schülerantworten. Der Vorschau-Server liefert die fertigen Dateien aus; JavaScript übernimmt anschließend Interaktion, Rückmeldung und lokale Speicherung im Browser.

## Inhalte und Metadaten

Eine Quelle enthält einen YAML-Dateikopf zwischen zwei `---`-Zeilen und anschließend ihren Inhalt. Beispiel für eine einfache Unterrichtseinheit:

```markdown
---
id: sql-uebung
type: lesson
title: SQL üben
description: Weitere Abfragen über eine Tabelle.
course: informatik-09-ntg
area: datenbanken
order: 20
theory: db-grundlagen
---

## Aufgabe 1

Formuliere eine Abfrage, die …
```

| Feld | Bedeutung |
| --- | --- |
| `id` | Stabile, websiteweit eindeutige Seiten-ID; unabhängig vom Titel. |
| `type` | `lesson`, `practice`, `theory`, `summary` oder `presentation`. Ohne Angabe gilt `lesson`. |
| `title`, `description` | Seitentitel und Beschreibung im HTML-Kopf. |
| `course`, `area` | Vorhandene Kurs-ID und Lernbereichs-ID aus dem Katalog. |
| `order` | Positive Position innerhalb desselben Seitentyps, Kurses und Lernbereichs. Nur für Unterricht und Theorie. |
| `summary` | Kurztext für die Auswahlkarte. Ohne Angabe verwendet die Karte `description`. |
| `context` | Optionaler kurzer Kontext über der Seitenüberschrift. |
| `theory` | Bei Unterricht: ID des zugehörigen Theoriekapitels. |
| `lesson` | Bei Übungen, Sicherungen und Präsentationen: erforderliche ID der Unterrichtseinheit. |
| `navigation` | Optionale Abschnittsliste mit `id` und `label`, zugleich Inhaltsverzeichnis eines Theoriekapitels. |
| `scripts`, `styles` | Optionale Listen benötigter `.js`-/`.css`-Dateien relativ zu `web/`, ohne URL-Parameter. |
| `data` | Optionaler Pfad einer JSON-Tabellendatei relativ zu `data/`. |
| `sql_exercises` | Bei Unterricht: optionale YAML-Datei mit SQL-Aufgaben, relativ zu `data/`; benötigt `data`. |

Titel, Beschreibung, Kurs und Lernbereich sind für alle Seitentypen erforderlich. IDs, Datei- und Ordnernamen der Inhalte verwenden Kleinbuchstaben, Ziffern und Bindestriche. Unbekannte YAML-Felder werden abgewiesen, damit Tippfehler nicht stillschweigend übergangen werden. Pro Einheit sind höchstens eine Übungsansicht, eine Sicherung und eine Präsentation vorgesehen. Theorie und zugeordnete Einheiten gehören zum selben Kurs und Lernbereich.

Ablage und Ausgabe:

| Quelle, wahlweise `.md` oder `.html` | Erzeugte Seite |
| --- | --- |
| `content/<Kurspfad>/<Lernbereich>/<Einheit>.md` | `web/<Kurspfad>/<Lernbereich>/<Einheit>/index.html` |
| `content/<Kurspfad>/theorie/<Kapitel>.html` | `web/<Kurspfad>/theorie/<Kapitel>/index.html` |
| `content/<Kurspfad>/<Lernbereich>/<Einheit>/uebung.html` | `web/<Kurspfad>/<Lernbereich>/<Einheit>/uebung/index.html` |
| `content/<Kurspfad>/<Lernbereich>/<Einheit>/sicherung.html` | `web/<Kurspfad>/<Lernbereich>/<Einheit>/sicherung/index.html` |
| `content/<Kurspfad>/<Lernbereich>/<Einheit>/praesentation.html` | `web/<Kurspfad>/<Lernbereich>/<Einheit>/praesentation/index.html` |

Die übergeordnete Navigation bietet den Rückweg zur Kursübersicht und „Alle Jahrgänge“. Eine separate Theorieübersicht entfällt; bisherige Adressen unter `<Kurs>/theorie/` leiten zur Kursübersicht weiter. Eigenständige Theoriekapitel bleiben direkt im Lernbereich verlinkt. Pfeile am Seitentitel führen innerhalb des Lernbereichs zur vorherigen bzw. nächsten Unterrichtseinheit in der Kursreihenfolge, jeweils auf deren Unterrichtsseite. Auf Übungsseiten gelten dieselben Nachbarn; bei Theorie nur bei eindeutiger Zuordnung zu einer Einheit. Die Kursübersicht enthält keine Reiter für Unterricht und Theorie; innerhalb einer Einheit gibt es „Theorie | Unterricht · Übung“ sowie den Druckbutton für die Sicherung. Unterricht und Übung bilden eine gemeinsame Gruppe. Ein Kapitel kann auch ohne Unterrichtseinheit existieren. Präsentationen erscheinen nur als Fußlink ihrer Einheit, nicht als eigener Kurs- oder Theorieeintrag. Nicht vorhandene Ansichten werden nicht verlinkt.

Die [Übungsansicht](docs/uebungsansicht.md) beschreibt Zuordnung, Schwierigkeitsstufen und gemeinsame Arbeitsstände. Alle sieben vorhandenen Einheiten haben eine Übungsseite. Die bisherigen SQL-Übungen und OOP-Zusatzaufgaben sind dorthin verschoben; ergänzende Aufgaben sind didaktische Entwürfe.

## HTML-Bausteine und Beispieldaten

Klassen- und Objektkarten verwenden die [gemeinsamen Modellkarten](docs/modellkarten.md):
getrennte Vorlagen für Datenbank- und OOP-Notation mit zentraler Gestaltung.

Die aufwendig gestalteten Beispielseiten verwenden `.html`-Quellen mit YAML-Dateikopf. Sie enthalten **nur den eigentlichen Inhalt**, nicht `<html>`, Seitenkopf, Seitenleiste oder Fußzeile. Diese stehen gemeinsam in `templates/document.html`, der Nachfolgerin von `lesson.html`. Präsentationen verwenden stattdessen `templates/presentation.html` ohne Seitenleiste; ihre einzelnen Folien sind Abschnitte mit `class="slide"` und stabiler HTML-ID. Für einfache Texte bleibt Markdown verfügbar; HTML kann auch darin eingebettet sein. Go-Vorlagenbefehle werden ausschließlich in `.html`-Quellen ausgeführt.

Für die weitere Inhaltserstellung bleibt das Ziel: Texte und Arbeitsaufträge in Markdown schreiben und interaktive Bausteine darin auswählen und konfigurieren. Diese Einbindung ist noch nicht umgesetzt. Die aktuellen HTML-Inhaltsdateien sind die Übernahme der bestätigten Vorschau, keine Festlegung darauf, künftige Unterrichtstexte grundsätzlich in HTML zu verfassen.

`data/bibliothek.json` enthält benannte Tabellen mit einer geordneten Liste `columns` und einer Liste von Datensätzen `rows`. Die JSON-Werte sind Strings. Das optionale Objekt `types` legt SQL-Datentypen pro Spalte fest, beispielsweise `"types": {"Sitzplaetze": "INTEGER"}`. Ohne Angabe gilt TEXT; INTEGER-Werte werden beim Datenbankbau als ganze Zahlen geprüft und gespeichert. Der Generator prüft eindeutige Spalten und vollständig passende Zeilen. Ganze Tabellen und Ausschnitte werden beim Build daraus erzeugt; eine laufende SQL-Datenbank ist dafür nicht nötig.

Ein HTML-Inhalt mit `data: bibliothek.json` kann beispielsweise schreiben:

```html
<table>
  {{ template "components/table-content" (table .Data.Buch "Titel,Kategorie" 3) }}
</table>
<a href="{{ pageURL "db-grundlagen" }}#sql">SQL nachlesen</a>
```

Der Tabellenbaustein zeigt die ersten drei Bücher mit den beiden genannten Spalten. Eine leere Spaltenliste bedeutet alle Spalten, eine Zeilenzahl von `0` alle Zeilen. `pageURL` löst eine Seiten-ID zu einem relativen Link auf. Ein umbenannter oder verschobener Kapitelpfad wird dadurch auch in diesen Inhaltslinks berücksichtigt. Weitere gemeinsame HTML-Bausteine können unter `templates/components/` mit einem Namen beginnend mit `components/` definiert werden.

Für weiterführende Theoriebeispiele stehen `sqlExample .Data.Buch "Buch" SQL` und der Baustein `components/sql-example` zur Verfügung. Sie zeigen Ausgangstabelle, Abfrage und das beim Build mit SQLite berechnete Ergebnis. `sqlSequence "Spiel" SQL...` führt eine abgeschlossene Folge in einer eigenen temporären Datenbank aus und stellt die Zustände für eine Schrittanzeige bereit. `insertSQL .Data.Spiel "Spiel"` erzeugt die lesbare INSERT-Anweisung aus den gemeinsamen Beispieldaten. Diese Funktionen verarbeiten ausschließlich vertrauenswürdige Autoreninhalte. `SQLForTeaching` blendet bei den vorbereiteten CREATE-TABLE-Beispielen den abschließenden STRICT-Zusatz aus; die tatsächlich ausgeführte Autorenanweisung behält ihn. Die automatische Ergänzung bei Schülereingaben übernimmt unabhängig davon die SQL-Werkstatt (siehe unten).

Tabellenquellen können neben Zeichenketten auch echtes JSON-`null` enthalten. Es bleibt beim Einfügen in SQLite, beim Auswerten und bei der HTML-Ausgabe von `0` und leerem Text unterscheidbar. Die neuen Theoriebeispiele liegen in `data/datenbanken-theorie.json`; der Browser schaltet nur zwischen vorberechneten Ergebnissen um. Die veränderbare Schülerdatenbank in Block 5 ist davon getrennt.


Normale Links im Inhalt bleiben unverändert und beziehen sich auf den Ordner der **fertigen HTML-Seite**. `navigation` verweist auf selbst gesetzte HTML-IDs; deren Existenz wird vom Generator noch nicht automatisch geprüft. Materialien unter `content/` werden nicht kopiert. Bilder, CSS, JavaScript und weitere Materialien liegen weiterhin direkt unter `web/`.

`html/template` maskiert Textwerte automatisch. Nur das aus vertrauenswürdigen lokalen Autorenquellen erzeugte HTML wird als `template.HTML` in die Seitenhülle eingesetzt. Goldmark erhält eingebettetes HTML mit `WithUnsafe`. Dieser Verarbeitungspfad ist nicht für Schülerantworten vorgesehen.

## SQL-Aufgaben

`data/datenbanken-sql.yaml` enthält Aufgabengruppen und stabile Aufgaben-IDs, Titel, Tabellennamen, vollständige Aufträge sowie Musterabfragen. Die Übungsaufgaben beginnen pro Einheit bei 1 und zählen über alle drei Stufen fort. Unter `guided` stehen eigenständige Erarbeitungsaufgaben mit expliziter `number`; sie erscheinen außerhalb des Übungspickers. `preview_rows` legt bei Bedarf die Zahl der Vorschauzeilen fest (Standard: drei). Unterricht und Präsentation können dieselbe Aufgabe über `.SQL.Task "aufgaben-id"` auswählen; `components/sql-answer` liefert den gemeinsamen Editor mit Prüfung, Tabellenvorschau und Lösung. Für eine Aufgabe ohne sichtbare Musterlösung wird `components/sql-task-editor` mit `Task` und `Solution: false` verwendet. `note` ergänzt bei Bedarf einen knappen Hinweis. `requires` kann ausdrücklich verlangte Bestandteile wie NOT, SELECT * oder Klammern prüfen; ohne solche Vorgaben zählt das Ergebnis.

Die Unterrichtsquelle bindet `{{ template "components/sql-exercises" . }}` ein und lädt `work-state.js`, `sql-highlight.js`, `sql-result.js`, `sql-workbench.js` und `css/sql-workbench.css`. Die SQLite-Datei und die Prüfergebnisse unter `web/data/` werden bei jedem Build neu erzeugt und erhalten Inhaltsversionen in ihren URLs. Die Musterabfragen werden als aufklappbare Lösungen in die Website eingesetzt. Die Prüfdaten sind auf der statischen Website ebenfalls öffentlich abrufbar.

Beim ersten Ausführen lädt ein Web Worker die mitgelieferte sql.js-Engine, die WASM-Datei, die SQLite-Datei und die Prüfergebnisse. Es gibt keinen Datenbankserver und keinen externen CDN-Aufruf. Die Datenbankkopie im Browser ist schreibgeschützt. Pro Ausführung ist eine SELECT-Abfrage vorgesehen. Nach vier Sekunden wird der Worker abgebrochen; beim nächsten Versuch startet er neu. Auch ein manueller Abbruch ist möglich. Ergebnisse sind auf 1.000 Zeilen und 32 Spalten begrenzt.

Die Prüfung vergleicht Spalten und die vollständige Multimenge der Ergebniszeilen. Die Spaltenreihenfolge ist unerheblich, doppelte Zeilen bleiben relevant. Ohne Sortierauftrag ist auch die Zeilenreihenfolge frei. Bei Aufgaben mit `ordered: true` muss sie der Musterlösung entsprechen; solche Aufträge legen bei Gleichständen weitere Sortierkriterien fest. Anders formulierte Abfragen mit gleichem Ergebnis werden akzeptiert. Das prüft das Ergebnis auf diesem Datenbestand, nicht die logische Gleichwertigkeit für jede denkbare Datenbank. Die Beispieldaten enthalten Gegenbeispiele für typische AND/OR-, Grenzwert- und Klammerfehler.

SQL-Eingaben verwenden denselben lokalen v2-Arbeitsstand wie die anderen Schülerantworten. Beim Aufgabenwechsel bleiben vorhandene Ergebnisse sichtbar, sobald die Aufgabe erneut gewählt wird; nach dem Neuladen wird die Eingabe wiederhergestellt und kann erneut ausgeführt werden. Korrekt geprüfte Aufgaben werden im Auswahlmenü mit „✓ … · korrekt“ markiert. Der lokale Arbeitsstand speichert dafür die geprüfte Eingabe und eine Kennung der Übungsdaten und Anforderungen. Nach dem Neuladen bleibt der Haken erhalten; nach einer Änderung der Eingabe oder der Prüfdaten ist eine erneute Prüfung nötig. Eine richtige Rückmeldung wird nach einer Änderung der Abfrage entfernt. Die Datenbankdatei selbst enthält keine Schülerantworten.

Die Syntaxhervorhebung in `sql-highlight.js` verwendet eine farbige Textebene hinter einem normalen Textfeld. Cursor, Textauswahl, Zwischenablage und Rückgängig bleiben native Browserfunktionen. Der kleine Lexer färbt Schlüsselwörter, Texte, Zahlen und Kommentare; er bewertet nicht die Gültigkeit einer Abfrage. Dafür ist weiterhin SQLite zuständig. Es wird keine zusätzliche Editor-Bibliothek oder JavaScript-Toolchain benötigt.

## Modellierungsaufgaben und SQL-Werkstatt

Block 4 nutzt `model-work.js` und `components/model-editor`: Klassenname und Attribute erzeugen eine Vorschau mit den gemeinsamen Modellkarten. Der ausgewählte Primärschlüssel wird im Schema unterstrichen. Freie Entwürfe werden anhand aufklappbarer Lösungen und im Partnergespräch geprüft.

Block 5 nutzt `components/sql-lab-task` sowie `sql-lab.js`, `sql-lab-worker.js` und `sql-lab-core.js`. Alle SQL-Felder einer Einheit arbeiten mit derselben zunächst leeren Datenbank. Unterstützt sind einzelne CREATE-TABLE-, INSERT-, UPDATE- und SELECT-Befehle. CREATE TABLE akzeptiert TEXT und INTEGER sowie PRIMARY KEY und NOT NULL; der Parser ergänzt intern STRICT. Schreibbefehle laufen in Transaktionen. Bei Fehlern, Abbruch oder Zeitüberschreitung bleibt der letzte gespeicherte Stand erhalten. Der letzte erfolgreiche Änderungsbefehl kann zurückgenommen werden; ein vollständiges Zurücksetzen erhält die geschriebenen Befehle.

„Stand prüfen“ führt keinen Schreibbefehl erneut aus, sondern prüft Schema und Datensätze gegen die konfigurierten Aufgabenanforderungen. Bei der SELECT-Aufgabe muss die aktuelle Eingabe zuvor ausgeführt worden sein. Weitere Datenänderungen verwerfen alte Ergebnisanzeigen. Die Prüfung umfasst diesen Beispieldatenbestand, nicht beliebige Datenbanken. Eigene Datenbankstände werden als SQLite-Datei in Base64 im versionierten lokalen Arbeitsstand gespeichert. Es gibt noch keine zentrale Speicherung.

`sql-runtime.js` teilt SQL-Ausführung, Ergebnisvergleich und Fehlermeldungen mit der bisherigen schreibgeschützten Übungsumgebung; `sql-result.js` erzeugt die gemeinsame Ergebnisdarstellung. Das veränderbare Werkzeug ist getrennt, damit SQL-Übungen ihren Schreibschutz behalten.

„Arbeitsstand mitnehmen“ unter den neuen Einheiten speichert oder lädt eine JSON-Datei mit Eingaben, Modellen und gegebenenfalls Arbeitsdatenbank. Der Import prüft Formatversion, Einheit und Schüler-/Lehrerrolle, bevor er den vorhandenen Stand ersetzt. Die Übertragung ist manuell. Auf gemeinsam genutzten Rechnern muss weiterhin organisatorisch geklärt werden, wie persönliche Browserstände getrennt und entfernt werden.

## Dateien und Prüfung

```text
cmd/build/                 Einstiegspunkt des Generators
cmd/preview/               Lokaler Dateiserver
internal/generator/        Einlesen, Prüfen, Ordnen, Rendern, Schreiben und Tests
content/courses.yaml       Kurskatalog einschließlich Lernbereichen und Lehrplanlinks
content/informatik/09/
├── datenbanken/einfuehrung.html
├── datenbanken/einfuehrung/sicherung.html
├── datenbanken/einfuehrung/praesentation.html
└── theorie/datenbanken.html
data/bibliothek.json       Gemeinsamer Beispieldatenbestand
data/datenbanken-sql.yaml  SQL-Aufträge und Musterabfragen
templates/
├── home.html              Startseite
├── course.html            Kursübersicht
├── theory-index.html      Weiterleitung alter Theorieübersichten
├── document.html          Hülle für Unterricht, Übung und Theorie
├── summary.html           Eigenständige Druckvorlage ohne Seitennavigation
├── presentation.html      Hülle der HTML-Präsentationen
└── components/            Wiederverwendbare HTML-Bausteine
web/                       Generierte Seiten und Übungsdaten; CSS, JavaScript und Materialien
web/vendor/sql.js-1.17.0/  Mitgelieferte SQLite-Engine und Lizenz
tests/sql-worker.test.cjs  Ausführung und Ergebnisprüfung mit der echten WASM-Engine
```

```sh
go test ./...
go vet ./...
# Zusätzlich, wenn Node.js installiert ist:
node --test tests/*.test.cjs
```

Die Tests bauen in temporären Verzeichnissen. Sie prüfen unter anderem Navigation und Reihenfolge, verschobene Kapitel und Präsentationen, getrennte Foliennavigation, gemeinsame Theorie mehrerer Einheiten, Markdown, HTML-Bausteine, maskierte Tabellendaten, deterministische Builds und unveränderte Ausgaben bei fehlerhaften Quellen, SQL-Musterabfragen, numerische Datentypen und Gegenbeispiele für typische SQL-Fehler. Die JavaScript-Tests verwenden die echte WASM-Engine und prüfen Ergebnisvergleich, Duplikate, Schreibschutz, Syntaxfehler und Ergebnisgrenzen sowie die Hervorhebung von Strings, Kommentaren und unvollständigen Eingaben. Node.js wird nur für diese Tests benötigt, nicht zum Bauen oder Betreiben der Website.

Der Generator löscht keine alten Ausgabedateien automatisch. Nach dem Entfernen oder Verschieben einer Quelle aktualisieren sich die Übersichten; die veraltete HTML-Datei muss gezielt entfernt werden. Andere Dateien unter `web/` bleiben erhalten. Es gibt noch keinen Watch-Modus.

## Kurskatalog und Unterrichtsplanung

Der Katalogschlüssel ist die Kurs-ID. Kurse enthalten `title`, `variant`, `subtitle`, `description`, `year`, `order`, `path`, `home_label`, `topics`, `curriculum_url`, `curriculum_label` und `areas`. Variante und Unterzeile sind optional. Lernbereiche bestehen aus `id`, `number`, `title` und `navigation_label`; ihre Listenreihenfolge bleibt erhalten. Nummern sind Strings, damit etwa `"2.1"` möglich ist. Jahrgänge werden numerisch und Kursvarianten nach `order` sortiert. Werte wie 10, 20 und 30 lassen Platz für Einschübe.

Der [Vorbereitungsablauf](docs/unterricht-vorbereiten.md) beschreibt den Weg von Ideen und Lernzielen über Lernweg, Sicherung und Theorie zu Präsentation und Aufgaben. Die [Gesamtplanung für Datenbanken in Informatik 9](docs/planung/datenbanken-09-ntg.md) hält die fünf Einheiten und ihre Sicherungen fest. Die [Planung der Datenbankeinführung](docs/planung/datenbanken-einfuehrung.md) enthält den bestätigten Lernweg und die ausgewählten Sicherungsinhalte. Ungefähr drei Lernziele pro 45 Minuten sind eine Richtlinie, keine Obergrenze pro Website-Einheit.

Die [Ausbauideen](docs/planung/ausbauideen.md) sammeln mögliche weitere Fachbereiche, gemeinsame Spiele, eine Aktivität zum Lernenlernen, eine Antwortenwand sowie Tastatur- und Maustrainer. Die Sammlung hält ausgewählte Ideen und offene Fragen fest; sie ist noch kein Umsetzungsplan.

Die Kursvarianten orientieren sich am [Fachprofil Informatik im LehrplanPLUS](https://www.lehrplanplus.bayern.de/fachprofil/gymnasium/informatik), die Lernbereiche an den dort verlinkten Fachlehrplänen. Natur und Technik wird auf seinen Schwerpunkt Informatik begrenzt. Der bereitgestellte Lehrplanauszug für Informatik 9 wurde mit dem [offiziellen Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/informatik) abgeglichen; persönliche PDFs werden nicht veröffentlicht. Die persönlichen PULT-Materialien dienen nur als Referenz und bleiben eigenständig.

Die Gestaltung ist hell und zurückhaltend, lose angeregt durch [AnuPpuccin](https://github.com/AnuPpuccin/AnuPpuccin), ohne dessen Theme-Code zu übernehmen. Schriften und Skripte werden nicht von externen Diensten geladen. Zusätzliche Toolchains, Konten, zentrale Speicherung und KI-Anbindungen folgen erst bei konkretem Bedarf. Voraussetzungen sind Git, die in `go.mod` angegebene Go-Version und ein Browser. Weitere Leitlinien stehen in [AGENTS.md](AGENTS.md).
