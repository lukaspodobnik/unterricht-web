# unterricht-web

Interaktive Unterrichtsmaterialien für Informatik am bayerischen Gymnasium.

Die Website ist der Arbeitsort für die Schüler. **Unterricht** enthält Einstieg, Erarbeitung und die Aufgaben mit Präsentationsbezug. **Übung** bietet selbstständiges Festigen in den Stufen I bis III. Die Navigation gruppiert Unterricht und Übung neben der getrennten Theorie. **Theorie** dient als eigenständige Referenz mit Erklärungen und bedienbaren Darstellungen. Die **Sicherung** soll ausgewählte Arbeitsergebnisse in einer kompakten, vorbereiteten Struktur zusammenführen. Exporte dienen der Mitnahme; Papierausdrucke oder das Austeilen digitaler Arbeitsblätter sind kein notwendiger Teil des Ablaufs.

## Starten

Im Projektverzeichnis ausführen:

```sh
go run ./cmd/build
go run ./cmd/preview
```

Der erste Befehl erzeugt die Website. Der zweite startet den vom Nutzer geschriebenen lokalen Dateiserver unter `http://127.0.0.1:8080/`. Nach Inhalts- oder Vorlagenänderungen erneut bauen und die Browserseite neu laden. Der Vorschau-Server kann dabei weiterlaufen.

Für parallele Worktrees jeden Server im jeweiligen Arbeitsverzeichnis mit einem eigenen Port starten, beispielsweise `go run ./cmd/preview -port 8081`. Er zeigt dann die Dateien dieses Worktrees unter `http://127.0.0.1:8081/`. Der Standardport bleibt `8080`.

**Alle HTML-Seiten unter `web/` sind jetzt generierte Ausgabe.** Die frühere Ausnahme für die Designvorschau ist aufgehoben; ein Build erhält den bestätigten Theorieteil und die Unterrichts- und Sicherungsvorschau. Inhalte unter `content/` ändern, gemeinsame Seitenhüllen unter `templates/`.

## Zehnfingertrainer

Unter **Übungen → Zehnfingertrainer** öffnet sich die Browseranwendung. Die 18 Lernstufen gelten gemeinsam für Grifftraining, fallende Buchstaben und Abschreibtest. Der Arbeitsstand gilt für die geöffnete Seite.

Die Lernstufen stehen in `trainer/src/curriculum.rs`, längere Abschreibvorlagen in `trainer/material/abschriften.txt`. Beim Zeitschreiben (1, 3, 5 oder 10 Minuten) wird nur bis zur erreichten Stelle gewertet. Die Fallzeiten und Zeichenabstände der vier Spieltempi stehen in `trainer/src/rain.rs`. Die Module `drill.rs`, `rain.rs` und `exam.rs` enthalten die jeweiligen Trainings- und Messregeln. Die HTML-Vorlage liegt unter `templates/zehnfingertrainer.html`, die Gestaltung in `web/css/zehnfingertrainer.css`. Die Browsermodule unter `web/js/zehnfingertrainer/` verbinden den Rust-Kern mit der Oberfläche.

Die gebauten WebAssembly-Dateien liegen im Projekt. Für Änderungen am Rust-Kern werden Rust, das Ziel `wasm32-unknown-unknown` und `wasm-pack` benötigt. Im Projektverzeichnis ausführen:

```sh
cargo test --manifest-path trainer/Cargo.toml --locked
wasm-pack build trainer --target web --release --no-gitignore --no-pack --no-typescript --out-dir ../web/js/zehnfingertrainer/wasm --locked
go run ./cmd/build
```

## Veröffentlichung

GitHub Pages veröffentlicht die Website unter <https://lukaspodobnik.github.io/unterricht-web/>. Jeder Push nach `main` startet die automatischen Prüfungen und den Build; nur bei Erfolg wird die neue Website veröffentlicht. Pull Requests werden geprüft, aber nicht veröffentlicht. Der Workflow lädt ausschließlich `web/` als Website hoch.

Materialien können parallel in eigenen Worktrees entstehen. Sie gehen erst nach dem Zusammenführen in `main` und einem Push online. Einrichtung, Prüfungen und erneute Veröffentlichung sind unter [Veröffentlichung auf GitHub Pages](docs/veroeffentlichung.md) beschrieben.

## Aktueller Stand

Der Generator erzeugt Startseite, Kursübersichten sowie Unterrichts-, Übungs-, Theorie-, Sicherungs- und Präsentationsseiten. Bisherige Theorieübersichten leiten zur Kursübersicht weiter. In Informatik 9 ist die Datenbankeinführung ausgearbeitet; vier weitere Datenbankeinheiten haben ausgearbeitete Theorieentwürfe. Für „SQL-Abfragen verfeinern“ und „Daten mit SQL auswerten“ sind außerdem Unterrichtsentwürfe mit Erarbeitungsaufgaben und je 18 ausführbaren SQL-Übungen vorhanden; Modellieren und Umsetzen bieten nun ebenfalls vollständige Unterrichtsentwürfe, einschließlich bearbeitbarer Modelle und einer veränderbaren SQL-Werkstatt. Für Block 2–5 liegen Präsentationsentwürfe vor. Freigaben und offene Durchsichten stehen im [Prüfstand](docs/planung/datenbanken-09-pruefstand.md). In Informatik 10 liegen Unterricht, Theorie, Übung und Sicherung zur Programmierwiederholung sowie zu Klassen und Objekten vor; zur Programmierwiederholung gibt es außerdem eine Präsentation. Die sieben Jahrgangsstufen mit ihren Kursvarianten sind bereits sichtbar; die übrigen Kurse enthalten bislang nur Lernbereiche. Kursübersichten zeigen die offiziellen Lernbereichstitel ohne zusätzliche Beschreibungen; die Themenvorschau steht auf der Startseite. Lehrplanlinks bleiben als interne Referenz im Kurskatalog. Startseite, Übersichten und Inhaltsseiten verwenden dieselbe Inhaltsbreite; die Kurs- und Einheitenauswahl ist kompakt gestaltet.

Informatik 9: `http://127.0.0.1:8080/informatik/09/`.

- **Theorie:** Der bestätigte Theorieteil zur Datenbankeinführung beginnt mit einem bedienbaren Bibliothekskatalog und einem Übergang zur Speicherung und gezielten Auswahl der Daten. Am Ende erklärt ein Schaubild die Übersetzung der Filter in SQL sowie Abfrage und Antwort zwischen Bibliotheksprogramm und DBMS. Er enthält 240 erfundene Bücher und sechs unabhängige Zeitschriften, hervorhebbare Tabellenbegriffe und sechs feste SQL-Beispiele. Ausgangstabelle, Abfrage und Ergebnis bleiben bei allen Beispielen auf breiten Bildschirmen nebeneinander; breite Tabellen scrollen innerhalb ihres Bereichs. „Nächster Schritt“ führt über FROM zur zeilenweisen WHERE-Prüfung und spaltenweisen SELECT-Prüfung; ein weiterer Klick zeigt das Ergebnis. `SELECT *` folgt erst in der zweiten Einheit „SQL-Abfragen verfeinern“. Die Beispiele veranschaulichen die Bedeutung der Abfrage, keine technischen Verarbeitungsschritte eines konkreten DBMS.
- **Unterricht:** Ein erster zusammenhängender Entwurf enthält eine Bibliothekssituation mit einem bedienbaren Katalog, vier Erarbeitungsaufgaben. Die zwölf SQL-Übungen mit frei zugänglichen Lösungen stehen in der Ansicht Übung. Schüler wählen Ergebnisspalten und -zeilen, schreiben in Aufgabe 2 selbst eine SQL-Abfrage mit AND und NOT und formulieren die Bedeutung von SELECT, FROM und WHERE. Anschließend ordnen sie fünf Aussagen zum Weg von den Filtereinstellungen bis zur Ergebnisanzeige. Auswahlaufgaben zeigen die eigene Ergebnistabelle und prüfen sie gegen die fest vorgegebene Auswahl. Freie Texte werden nicht automatisch bewertet. Die SQL-Übungen (Aufgaben 1–12) wechseln über eine kompakte Auswahl und Pfeilbuttons zwischen zwei einfachen Abfragen, sechs Aufgaben mit logischen Verknüpfungen und vier Aufgaben mit Klammern. Jede Aufgabe enthält einen einheitlich formulierten Auftrag, eine zunächst geöffnete Vorschau mit drei Datensätzen und einen SQL-Editor mit Syntaxhervorhebung. Tabellenschemata werden nicht angezeigt, weil sie erst später eingeführt werden. „Ausführen“ zeigt das Ergebnis, „Prüfen“ führt die Abfrage zusätzlich gegen die erwartete Ergebnistabelle aus. Die zweite SQL-Aufgabe wählt Titel und Thema der Zeitschriften ausdrücklich aus. Die früheren drei Zusatzaufgaben entfallen. Stattdessen hat jede SQL-Übung direkt unter den Bedienelementen eine aufklappbare, ebenfalls farbig hervorgehobene Musterlösung.
- **SQL-Erweiterungen:** Einheit 2 bietet sechs Erarbeitungsaufgaben und die SQL-Aufgaben 1–18; Einheit 3 vier Erarbeitungsaufgaben und die SQL-Aufgaben 1–18. Beide verwenden `data/datenbanken-sql-erweiterungen.json` mit 16 Büchern, acht Zeitschriften, zwölf Räumen und 18 AGs; die kleinen Ausschnitte zur Erarbeitung passen zur Theorie. `answer-check.js` prüft kurze Ergebnisvorhersagen, während freie Erklärungen und schriftliche Fehlerkorrekturen mit aufklappbaren Lösungen abgeglichen werden. Aufgabenpicker, Ergebnisprüfung, Speicherung und Syntaxhervorhebung verwenden dieselben Bausteine wie die Einführung. Präsentationsentwürfe sind vorhanden; die Drucksicherungen folgen nach der Durchsicht.
- **Präsentation:** Neun HTML-Folien unter `informatik/09/datenbanken/einfuehrung/praesentation/`; der Link steht im Fuß der Unterrichtsseite. Folie 2 zeigt Bibliothekssituation und Leitfrage. Folie 4 verbindet das allgemeine Funktionsmodell und ein SQL-Beispiel mit AND NOT in einem vertikalen Ablauf: Eingabe → Funktion → Ausgabe. Passende Zeilen werden schrittweise übernommen, nicht ausgewählte Spalten anschließend entfernt. Danach erscheint der gemeinsame Aufgabenhinweis für Aufgabe 1 und 2. Die nächste Folie zeigt beide Lösungen; ein weiterer Klick blendet den Hinweis auf Aufgabe 3 ein. Es folgen die zentrierten Eingabefelder für SELECT, FROM und WHERE. Die Unterrichtsseite enthält die vollständigen Arbeitsaufträge, aber keine abrufbaren Aufgabenlösungen und keinen zusätzlichen Beispielblock bei Aufgabe 2. Die zwölf SQL-Übungen behalten ihre aufklappbaren Lösungen. Von „Datenbank und DBMS“ wandern die beiden Kästen ins Schaubild. Dort erscheint zunächst der Hinweis auf Aufgabe 4; nach dessen Ausblendung entsteht der Filterablauf in sechs Schritten. Die Abschlussfolie verweist auf die Übung. Folienpfeile und Pfeiltasten steuern Einblendungen und Folienwechsel gemeinsam und umkehrbar. Ruhige Überblendungen respektieren reduzierte Bewegung; Eingaben bleiben beim Weiterschalten erhalten. Die Folien sind öffentlich erreichbar; die unauffällige Verlinkung ist kein Zugriffsschutz.
- **Bibliothekskatalog:** Derselbe Baustein steht in Unterricht, Theorie und Präsentation. Kategorien (Mehrfachauswahl), Sprache, Verfügbarkeit und jede angezeigte Spalte lassen sich unabhängig einstellen. Die Leitfrage lautet: Wie funktioniert dieser Filter? `library-catalog.js` filtert zurzeit die gemeinsamen Beispieldaten im Browser, ohne SQL-Engine. Filterwerte werden in Unterricht und Präsentation wie andere Eingaben getrennt für Lehrer und Schüler gespeichert; in der Theorie bleiben sie ungespeichert.
- **Arbeitsstände:** `web/js/work-state.js` speichert Eingaben lokal unter `unterricht-web:<Einheiten-ID>:<student|teacher>:v2`. Die Rollen bleiben auch im selben Browser getrennt; es gibt keine Übertragung vom Lehrer zu den Schülern. Die Drucksicherung liest denselben Schülerarbeitsstand. Beim Druck direkt aus dem Unterricht werden auch noch im Arbeitsspeicher vorhandene Antworten übergeben, falls der Browserspeicher gesperrt ist. Alte v1-Daten bleiben unverändert; eine Migration, Gerätewechsel und ein vollständiger Import/Export stehen noch aus.
- **SQL und Medien:** `web/js/database-theory.js` führt die festen Demonstrationen aus. Eigene Abfragen laufen mit sql.js 1.17.0 (SQLite als WebAssembly) in einem Web Worker. `sql-workbench.js` übernimmt die Aufgabenbedienung; `sql-worker.js` führt die Abfragen aus und prüft Ergebnisse. Manim-Animationen sind noch nicht eingebunden. `lesson-work.js` übernimmt die Auswahlaufgaben und festen Folienbeispiele; `order-task.js` übernimmt Reihenfolgeaufgaben mit Ziehen, Anklicken oder Pfeiltasten, Rückmeldung und lokaler Speicherung; `presentation.js` steuert Foliennavigation und schrittweise Einblendungen. Die Tabellen in allen drei Ansichten und in der SQL-Datenbank stammen aus derselben JSON-Quelle. Zusätzlich zu Buch und Zeitschrift enthalten die SQL-Übungen 24 Räume, 18 AGs und 32 Geräte. Alle Aufgaben arbeiten mit genau einer Tabelle in FROM; Verknüpfungen zwischen Tabellen werden nicht eingeführt.

**Drucksicherung:** Der Button „Sicherung“ öffnet aus Unterricht, Übung und Theorie unmittelbar den Druckdialog. Die eigene Vorlage `templates/summary.html` wird dafür in einem unsichtbaren Frame geladen; die Sicherung bleibt eine Druckaktion ohne eigenen Seitenreiter. Die Vorderseite enthält das Datenbanksystem, Tabellenbegriffe und ein SQL-Beispiel mit Ausgangs- und Ergebnistabelle. Eigene Erklärungen zu SELECT, FROM und WHERE stehen als Randnotizen mit Pfeilen an der Abfrage und werden ohne fachliche Prüfung eingesetzt; leere Felder erhalten Mustertexte. Neue Eingaben sind auf 100 Zeichen je Erklärung begrenzt. Die Rückseite enthält Aufgabe 2 aus dem Unterricht (AND und NOT) sowie die Übungsaufgaben 1, 2, 3, 9 und 10 aus derselben YAML-Quelle wie die Website. Die Überschriften unterscheiden Unterricht und Übung. Aktuell korrekt geprüfte eigene SQL-Abfragen ersetzen die Musterlösungen; der Nachweis umfasst die genaue Eingabe sowie Daten- und Prüfversion und die Aufgabenanforderungen. Beide Seiten sind für A4 gestaltet. Eine Überlaufprüfung verhindert abgeschnittene Texte; zu lange eigene Abfragen müssen gekürzt und neu geprüft werden. `summary-print.js` steuert den Druck; `summary-content.js` übernimmt freie Texte und die allgemeine Platzprüfung. SQL-Auswahl und -Formatierung liegen separat in `summary-sql.js`, die besondere Datenbankgestaltung in `database-summary.css`. Diese Ergänzungen werden über `scripts` und `styles` der jeweiligen Sicherung geladen; eine Sicherung ohne SQL benötigt sie nicht. Jede Einheit behält ihre eigene, unabhängig ausgearbeitete Inhaltsdatei (siehe [Sicherungsblätter](docs/sicherungsblaetter.md)). Der Druckdialog erlaubt auch, nur die Vorderseite zu speichern oder zu drucken. Ein allgemeiner Export aller Aufgaben ist weiterhin nicht vorgesehen.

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
