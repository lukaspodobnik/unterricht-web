# unterricht-web

Interaktive Unterrichtsmaterialien für Informatik am bayerischen Gymnasium.

Die Website ist der Arbeitsort für die Schüler. **Unterricht** enthält Einstieg, Erarbeitung und Übungen. **Theorie** dient als eigenständige Referenz mit Erklärungen und bedienbaren Darstellungen. Die **Sicherung** soll ausgewählte Arbeitsergebnisse in einer kompakten, vorbereiteten Struktur zusammenführen. Exporte dienen der Mitnahme; Papierausdrucke oder das Austeilen digitaler Arbeitsblätter sind kein notwendiger Teil des Ablaufs.

## Starten

Im Projektverzeichnis ausführen:

```sh
go run ./cmd/build
go run ./cmd/preview
```

Der erste Befehl erzeugt die Website. Der zweite startet den vom Nutzer geschriebenen lokalen Dateiserver unter `http://127.0.0.1:8080/`. Nach Inhalts- oder Vorlagenänderungen erneut bauen und die Browserseite neu laden. Der Vorschau-Server kann dabei weiterlaufen.

**Alle HTML-Seiten unter `web/` sind jetzt generierte Ausgabe.** Die frühere Ausnahme für die Designvorschau ist aufgehoben; ein Build erhält den bestätigten Theorieteil und die Unterrichts- und Sicherungsvorschau. Inhalte unter `content/` ändern, gemeinsame Seitenhüllen unter `templates/`.

## Aktueller Stand

Der Generator erzeugt 16 Seiten: eine Startseite, elf Kursübersichten, eine Theorieübersicht, eine Unterrichtsseite, ein Theoriekapitel und eine Sicherung. Die sieben Jahrgangsstufen mit ihren Kursvarianten sind bereits sichtbar; außer Informatik 9 enthalten die Kurse bislang nur Lernbereiche und Lehrplanlinks. Kursübersichten zeigen die offiziellen Lernbereichstitel ohne zusätzliche Beschreibungen; die Themenvorschau steht auf der Startseite.

Informatik 9: `http://127.0.0.1:8080/informatik/09/`.

- **Theorie:** Der bestätigte Theorieteil zur Datenbankeinführung beginnt mit einer Bibliotheksfrage. Er enthält 240 erfundene Bücher und sechs unabhängige Zeitschriften, hervorhebbare Tabellenbegriffe und sieben feste SQL-Beispiele. Ausgangstabelle, Abfrage und Ergebnis bleiben bei allen Beispielen auf breiten Bildschirmen nebeneinander; breite Tabellen scrollen innerhalb ihres Bereichs. „Nächster Schritt“ führt über FROM zur zeilenweisen WHERE-Prüfung und spaltenweisen SELECT-Prüfung; ein weiterer Klick zeigt das Ergebnis. SELECT * ist enthalten. Die Beispiele veranschaulichen die Bedeutung der Abfrage, keine technischen Verarbeitungsschritte eines konkreten DBMS.
- **Unterricht und Sicherung:** Die bisherigen Funktionsentwürfe bleiben erhalten. Sie enthalten Auswahl- und Zuordnungsaufgaben mit Rückmeldung, Zusatzaufgaben mit frei aufklappbaren Lösungen und die Übernahme einer eigenen Notiz in die Sicherung. Ihre fachliche Ausarbeitung passend zum bestätigten Lernweg folgt zusammen mit der HTML-Präsentation.
- **Arbeitsstände:** `web/js/lesson-preview.js` speichert Eingaben als versionierten Arbeitsstand lokal im Browser unter `unterricht-web:db-einfuehrung:v1`. Bei gesperrtem Speicher erscheint ein Hinweis. Geräteübergreifende Speicherung und ein vollständiger Import/Export fehlen. Eigene Notizen sind ausdrücklich ungeprüfte Schülertexte.
- **SQL und Medien:** `web/js/database-theory.js` führt die festen Demonstrationen aus. Es gibt noch keinen SQL-Interpreter für eigene Abfragen, keine erzeugten Präsentationen und keine eingebundenen Manim-Animationen. Die bestehenden Skripte sind noch auf die Datenbankeinführung zugeschnitten.

Die Sicherung lässt sich über den Browser als PDF speichern. Ein vollständiger Aufgabenexport mit eigenen Antworten ist noch nicht umgesetzt; Zusatzaufgaben sind in der Druckdarstellung ausgeblendet. Die vorhandene Sicherung setzt das vereinbarte neue Konzept ausgewählter Erarbeitungsergebnisse noch nicht vollständig um.

## Aufgaben des Generators

`cmd/build/main.go` ruft `generator.Build` aus `internal/generator/` auf:

1. `readCatalog` liest Kurse, Varianten, Lernbereiche, Reihenfolgen und Lehrplanlinks aus `content/courses.yaml`.
2. `collectDocuments` findet Markdown- und HTML-Inhaltsdateien. Es liest ihre Metadaten, lädt benötigte Beispieldaten und prüft IDs, Ablageorte, Reihenfolgen, Seitentypen, Referenzen und angegebene CSS-/JavaScript-Dateien.
3. `organizeSite` ordnet die Inhalte nach Jahrgang, Kurs, Lernbereich und Seitentyp. Unterrichtseinheiten und Theoriekapitel haben voneinander unabhängige Reihenfolgen; Sicherungen gehören zu ihrer Einheit.
4. `renderSite` erzeugt Startseite, Kurs- und Theorieübersichten und die Inhaltsseiten. Markdown wird mit Goldmark in HTML umgewandelt; HTML-Fragmente können mit Go-Vorlagen Daten und gemeinsame Bausteine einsetzen. Die Seitenhülle ergänzt Navigation, Titel, Stylesheets und die benötigten Skripte. Die Theorieübersicht entsteht aus Kapitelmetadaten und deren Abschnittsnavigation.
5. Relative Links verbinden Kurs, Theorie, Unterricht und Sicherung. Die Zuordnung erfolgt über stabile IDs und funktioniert auch bei mehreren Einheiten zu einem Kapitel. Die Ausgabe kann unter einem gemeinsamen Unterpfad gehostet werden.
6. Erst nachdem alle Quellen und Vorlagen verarbeitet und doppelte Ausgabepfade ausgeschlossen sind, schreibt `Build` die fertigen HTML-Dateien. Jede Datei wird atomar ersetzt. Fehler beim Lesen, Prüfen oder Rendern lassen die bisherige Ausgabe unverändert. Ein Schreibfehler kann dagegen einen teilweise aktualisierten Gesamtstand hinterlassen; der gesamte Build ist keine Transaktion.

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
| `type` | `lesson`, `theory` oder `summary`. Ohne Angabe gilt `lesson`. |
| `title`, `description` | Seitentitel und Beschreibung im HTML-Kopf. |
| `course`, `area` | Vorhandene Kurs-ID und Lernbereichs-ID aus dem Katalog. |
| `order` | Positive Position innerhalb desselben Seitentyps, Kurses und Lernbereichs. Nur für Unterricht und Theorie. |
| `summary` | Optionaler kurzer Text unter dem Seitentitel in einer Übersicht. |
| `context` | Optionaler kurzer Kontext über der Seitenüberschrift. |
| `theory` | Bei Unterricht: ID des zugehörigen Theoriekapitels. |
| `lesson` | Bei Sicherungen: erforderliche ID der Unterrichtseinheit. |
| `navigation` | Optionale Abschnittsliste mit `id` und `label`, zugleich Inhaltsverzeichnis eines Theoriekapitels. |
| `scripts`, `styles` | Optionale Listen benötigter `.js`-/`.css`-Dateien relativ zu `web/`, ohne URL-Parameter. |
| `data` | Optionaler Pfad einer JSON-Tabellendatei relativ zu `data/`. |

Titel, Beschreibung, Kurs und Lernbereich sind für alle Seitentypen erforderlich. IDs, Datei- und Ordnernamen der Inhalte verwenden Kleinbuchstaben, Ziffern und Bindestriche. Unbekannte YAML-Felder werden abgewiesen, damit Tippfehler nicht stillschweigend übergangen werden. Pro Einheit ist höchstens eine Sicherung vorgesehen. Theorie und zugeordnete Einheiten gehören zum selben Kurs und Lernbereich.

Ablage und Ausgabe:

| Quelle, wahlweise `.md` oder `.html` | Erzeugte Seite |
| --- | --- |
| `content/<Kurspfad>/<Lernbereich>/<Einheit>.md` | `web/<Kurspfad>/<Lernbereich>/<Einheit>/index.html` |
| `content/<Kurspfad>/theorie/<Kapitel>.html` | `web/<Kurspfad>/theorie/<Kapitel>/index.html` |
| `content/<Kurspfad>/<Lernbereich>/<Einheit>/sicherung.html` | `web/<Kurspfad>/<Lernbereich>/<Einheit>/sicherung/index.html` |

Ein Kurs erhält den Theorie-Link und seine Theorieübersicht, sobald mindestens ein Theoriekapitel vorhanden ist. Ein Kapitel kann auch ohne Unterrichtseinheit existieren. Nicht vorhandene Ansichten werden nicht verlinkt.

## HTML-Bausteine und Beispieldaten

Die aufwendig gestalteten Beispielseiten verwenden `.html`-Quellen mit YAML-Dateikopf. Sie enthalten **nur den eigentlichen Inhalt**, nicht `<html>`, Seitenkopf, Seitenleiste oder Fußzeile. Diese stehen gemeinsam in `templates/document.html`, der Nachfolgerin von `lesson.html`. Für einfache Texte bleibt Markdown verfügbar; HTML kann auch darin eingebettet sein. Go-Vorlagenbefehle werden ausschließlich in `.html`-Quellen ausgeführt.

Für die weitere Inhaltserstellung bleibt das Ziel: Texte und Arbeitsaufträge in Markdown schreiben und interaktive Bausteine darin auswählen und konfigurieren. Diese Einbindung ist noch nicht umgesetzt. Die aktuellen HTML-Inhaltsdateien sind die Übernahme der bestätigten Vorschau, keine Festlegung darauf, künftige Unterrichtstexte grundsätzlich in HTML zu verfassen.

`data/bibliothek.json` enthält benannte Tabellen mit einer geordneten Liste `columns` und einer Liste von Datensätzen `rows`. Die Werte sind Strings. Der Generator prüft eindeutige Spalten und vollständig passende Zeilen. Ganze Tabellen, Ausschnitte und das vollständige Ergebnis der festen Ausgangsfrage werden beim Build daraus erzeugt; eine laufende SQL-Datenbank ist dafür nicht nötig.

Ein HTML-Inhalt mit `data: bibliothek.json` kann beispielsweise schreiben:

```html
<table>
  {{ template "components/table-content" (table .Data.Buch "Titel,Kategorie" 3) }}
</table>
<a href="{{ pageURL "db-grundlagen" }}#sql">SQL nachlesen</a>
```

Der Tabellenbaustein zeigt die ersten drei Bücher mit den beiden genannten Spalten. Eine leere Spaltenliste bedeutet alle Spalten, eine Zeilenzahl von `0` alle Zeilen. `pageURL` löst eine Seiten-ID zu einem relativen Link auf. Ein umbenannter oder verschobener Kapitelpfad wird dadurch auch in diesen Inhaltslinks berücksichtigt. Weitere gemeinsame HTML-Bausteine können unter `templates/components/` mit einem Namen beginnend mit `components/` definiert werden.

Normale Links im Inhalt bleiben unverändert und beziehen sich auf den Ordner der **fertigen HTML-Seite**. `navigation` verweist auf selbst gesetzte HTML-IDs; deren Existenz wird vom Generator noch nicht automatisch geprüft. Materialien unter `content/` werden nicht kopiert. Bilder, CSS, JavaScript und weitere Materialien liegen weiterhin direkt unter `web/`.

`html/template` maskiert Textwerte automatisch. Nur das aus vertrauenswürdigen lokalen Autorenquellen erzeugte HTML wird als `template.HTML` in die Seitenhülle eingesetzt. Goldmark erhält eingebettetes HTML mit `WithUnsafe`. Dieser Verarbeitungspfad ist nicht für Schülerantworten vorgesehen.

## Dateien und Prüfung

```text
cmd/build/                 Einstiegspunkt des Generators
cmd/preview/               Lokaler Dateiserver
internal/generator/        Einlesen, Prüfen, Ordnen, Rendern, Schreiben und Tests
content/courses.yaml       Kurskatalog einschließlich Lernbereichen und Lehrplanlinks
content/informatik/09/
├── datenbanken/einfuehrung.html
├── datenbanken/einfuehrung/sicherung.html
└── theorie/datenbanken.html
data/bibliothek.json       Gemeinsamer Beispieldatenbestand
templates/
├── home.html              Startseite
├── course.html            Kursübersicht
├── theory-index.html      Theorieübersicht
├── document.html          Gemeinsame Hülle der drei Inhaltsarten
└── components/            Wiederverwendbare HTML-Bausteine
web/                       Generierte HTML-Seiten sowie CSS, JavaScript und Materialien
```

```sh
go test ./...
go vet ./...
```

Die Tests bauen in temporären Verzeichnissen. Sie prüfen unter anderem Navigation und Reihenfolge, verschobene Kapitel, gemeinsame Theorie mehrerer Einheiten, Markdown, HTML-Bausteine, maskierte Tabellendaten, deterministische Builds und unveränderte Ausgaben bei fehlerhaften Quellen.

Der Generator löscht keine alten Ausgabedateien automatisch. Nach dem Entfernen oder Verschieben einer Quelle aktualisieren sich die Übersichten; die veraltete HTML-Datei muss gezielt entfernt werden. Andere Dateien unter `web/` bleiben erhalten. Es gibt noch keinen Watch-Modus.

## Kurskatalog und Unterrichtsplanung

Der Katalogschlüssel ist die Kurs-ID. Kurse enthalten `title`, `variant`, `subtitle`, `description`, `year`, `order`, `path`, `home_label`, `topics`, `curriculum_url`, `curriculum_label` und `areas`. Variante und Unterzeile sind optional. Lernbereiche bestehen aus `id`, `number`, `title` und `navigation_label`; ihre Listenreihenfolge bleibt erhalten. Nummern sind Strings, damit etwa `"2.1"` möglich ist. Jahrgänge werden numerisch und Kursvarianten nach `order` sortiert. Werte wie 10, 20 und 30 lassen Platz für Einschübe.

Der [Vorbereitungsablauf](docs/unterricht-vorbereiten.md) beschreibt den Weg von Ideen und Lernzielen über Lernweg, Sicherung und Theorie zu Präsentation und Aufgaben. Die [Planung der Datenbankeinführung](docs/planung/datenbanken-einfuehrung.md) enthält den bestätigten Lernweg und die ausgewählten Sicherungsinhalte. Ungefähr drei Lernziele pro 45 Minuten sind eine Richtlinie, keine Obergrenze pro Website-Einheit.

Die Kursvarianten orientieren sich am [Fachprofil Informatik im LehrplanPLUS](https://www.lehrplanplus.bayern.de/fachprofil/gymnasium/informatik), die Lernbereiche an den dort verlinkten Fachlehrplänen. Natur und Technik wird auf seinen Schwerpunkt Informatik begrenzt. Der bereitgestellte Lehrplanauszug für Informatik 9 wurde mit dem [offiziellen Fachlehrplan](https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/informatik) abgeglichen; persönliche PDFs werden nicht veröffentlicht. Die persönlichen PULT-Materialien dienen nur als Referenz und bleiben eigenständig.

Die Gestaltung ist hell und zurückhaltend, lose angeregt durch [AnuPpuccin](https://github.com/AnuPpuccin/AnuPpuccin), ohne dessen Theme-Code zu übernehmen. Schriften und Skripte werden nicht von externen Diensten geladen. Zusätzliche Toolchains, Konten, zentrale Speicherung und KI-Anbindungen folgen erst bei konkretem Bedarf. Voraussetzungen sind Git, die in `go.mod` angegebene Go-Version und ein Browser. Weitere Leitlinien stehen in [AGENTS.md](AGENTS.md).
