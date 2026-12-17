# Unterricht und Übung

Stand: 10. Dezember 2026.

Die Ansichten erscheinen als **Theorie | Unterricht · Übung**. Eine kurze senkrechte Linie trennt Theorie von den benachbarten Links für Unterricht und Übung. Die aktuelle Ansicht ist unterstrichen. Unterricht enthält den geführten Lernweg einschließlich der Aufgaben mit Präsentationsbezug. Übung bietet mehr Aufgaben zur selbstständigen Bearbeitung, als jeder Schüler vollständig lösen muss.

Am Ende jeder Unterrichtsseite mit zugehöriger Übungsseite steht einheitlich **Zur Übung**. Der Link wird über `components/practice-link` mit `ID` für den Seitenanker und `URL` für das durch `pageURL` ermittelte Ziel eingebunden. Die Beschriftung wird ausschließlich in dieser gemeinsamen Vorlage gepflegt; bestehende Seitenanker bleiben erhalten.

Übergeordnet stehen der Rückweg zur Kursübersicht und „Alle Jahrgänge“. Eine gesonderte Theorieübersicht entfällt. Neben dem Seitentitel führen Pfeile zur vorherigen und nächsten Unterrichtseinheit desselben Lernbereichs, jeweils auf deren Unterrichtsseite. Die Reihenfolge stammt aus der Kursübersicht, nicht aus Dateinamen oder Titeln. Auf Übungsseiten gelten dieselben Nachbarn wie im Unterricht; bei Theorie nur dann, wenn genau eine Einheit zugeordnet ist. Am Anfang und Ende fehlt der jeweils nicht verfügbare Pfeil. Die Abschnittsnavigation bleibt davon unabhängig.

Die Abschnittsnavigation der Übungsseite führt zu **Stufe I**, **Stufe II** und **Stufe III**. Die Stufen dienen der Orientierung, nicht als Zugangssperre. Lösungen sind unmittelbar aufklappbar. Die Übungsaufgaben beginnen je Einheit bei 1 und zählen über alle drei Stufen fort. Ihre IDs bleiben von der Nummerierung unabhängig. Hinweise auf Unterrichtsaufgaben benennen die Ansicht ausdrücklich.

Unterrichtsaufgaben erhalten keine abrufbaren Musterlösungen auf der Schülerseite. Ihre Lösungen werden gemeinsam besprochen, bei Bedarf schrittweise in der Präsentation. Separate ausgearbeitete Beispiele zu anderen Aufgaben und automatische Rückmeldungen sind davon nicht betroffen.

## Eine Übungsseite anlegen

Die Quelle liegt unter `<Einheit>/uebung.html` oder `uebung.md`. Ein minimaler Dateikopf:

```yaml
id: beispiel-uebung
type: practice
title: Titel der Einheit
description: Aufgaben zum selbstständigen Festigen und Vertiefen.
course: informatik-09-ntg
area: datenbanken
lesson: beispiel
context: Übung
navigation:
  - {id: basis}
  - {id: standard}
  - {id: vertiefung}
```

Kurs und Lernbereich müssen zur referenzierten Einheit passen. Pro Einheit ist eine Übungsseite vorgesehen. Sie erhält kein `order`, keinen eigenen Eintrag in der Kursübersicht und keine eigene `theory`-Referenz. Der Generator erzeugt die Verknüpfungen zur Einheit, zu deren Theorie und gegebenenfalls Sicherung. Bei einem gemeinsamen Theoriekapitel erhält jede Einheit ihre eigene Gruppe aus Unterricht und Übung.

Benötigte Werkzeuge werden wie bisher über `scripts` und `styles` geladen. Einfache Antwortfelder und Java-Aufgaben verwenden die gemeinsamen Vorlagen `components/practice-response` und `components/practice-program`; ihre Gestaltung liegt in `web/css/practice.css`. Die drei Abschnitte tragen die IDs `basis`, `standard` und `vertiefung`. Der Generator setzt ihre Navigationsbeschriftungen. Für eine Überschrift im HTML-Inhalt liefert etwa `{{ practiceLevelLabel "basis" }}` dieselbe Bezeichnung.

## Aufgaben mit eigenem Material

In HTML-Übungsseiten vergibt `practiceTask` die Nummer in der Reihenfolge der Aufrufe über alle drei Stufen hinweg. Die ID ist dauerhaft. Der zugehörige Baustein `task/<ID>` enthält den Auftrag und kann Antwortfelder, Modelle, Programmvorlagen oder die SQL-Werkstatt einbinden.

```html
{{ template "components/practice-task" (practiceTask "buch-schluessel" "Einen Schlüssel wählen") }}
{{ define "task/buch-schluessel" -}}
<p>Die Bibliothek hat zwei Exemplare desselben Buchs. Warum eignet sich der Titel nicht als Primärschlüssel?</p>
{{ template "components/practice-response" (dict "ID" .ID "Solution" "Beide Exemplare haben denselben Titel.") }}
{{- end }}
```

Der Aufgabenbaustein erhält `.ID` und `.Number`. Werkzeuge übernehmen daraus ihren Speicherschlüssel bzw. die Nummer für die Beschriftung ihrer Eingabe. Die Java-Editoren erhalten ihre eigene dauerhafte Workspace-ID. Für einen Editor mit zunächst eingeklappter Programmvorlage lautet der Aufruf beispielsweise

```html
{{ template "components/java-editor" (dict "ID" "mein-java-beispiel-v1" "Starter" (javaSource "oop-ko/maximum-start") "Folded" true) }}
```

`Starter` akzeptiert auch direkt Java-Text. `components/practice-program` kombiniert denselben Editor mit einer aufklappbaren Musterlösung.

Für Unterricht und Übung bindet das optionale Feld `Tests` eine schreibgeschützte `Tests.java` ein. Die Testklasse mit `javaSource` übergeben. Schüler starten sie im [Testrunner](https://www.learnj.de/doku.php?id=api:documentation:junit:start). Die Vorlage muss mit den Tests bereits beim Öffnen kompilieren. Fehlt die zu definierende Methode noch ganz, den Test weglassen.

## Aufgabenauswahl für andere Lernwerkzeuge

Für die OOP-Wiederholung gibt es eine optionale Aufgabenauswahl mit demselben Bedienablauf wie in der SQL-Werkstatt: eine Aufgabe je Stufe, Auswahlmenü und Vor-/Zurück-Pfeile. Dazu `data-practice-picker` an die Stufenabschnitte setzen und `css/practice-picker.css` sowie `js/practice-picker.js` laden. Die Aufgaben bleiben direkte Kinder des jeweiligen Abschnitts und werden wie bisher mit `components/practice-task` erzeugt.

Der Baustein übernimmt IDs, Nummern und Titel aus den vorhandenen Aufgaben; es gibt keine zweite Aufgabenliste. Er blendet nur die nicht ausgewählten Artikel aus, damit Eingaben und geöffnete Editoren beim Wechsel erhalten bleiben. Direkte Aufgabenlinks werden berücksichtigt. Ohne JavaScript und beim Drucken bleiben alle Aufgaben sichtbar. Die Auswahl ist keine Bewertung und zeigt deshalb keine Erledigt- oder Korrekt-Markierungen. Sie verändert weder den Generator noch die SQL-Werkstatt.

## SQL-Aufgaben

Die Unterrichtsdatei bleibt die gemeinsame Quelle für `data` und `sql_exercises`. Die Übungsseite übernimmt diese Angaben. Aufgaben stehen weiterhin in derselben YAML-Datei; jede Übungsgruppe besitzt `difficulty: basis`, `standard` oder `vertiefung`. Ohne Angabe gilt `standard`. Der Baustein `components/sql-exercises` erzeugt daraus die drei Abschnitte mit jeweils eigener Aufgabenauswahl. Geführte Aufgaben werden weiterhin gesondert in Unterricht und Präsentation verwendet.

Der Generator passt die Ladepfade an den tieferen Ausgabeordner an. Die Schlüssel für gespeicherte SQL-Prüfmarkierungen bleiben diejenigen der Unterrichtsseite. So bleiben vorhandene geprüfte Lösungen auch nach dem Verschieben für die Sicherung verwendbar. Aufgaben, Prüfdaten und Datenbank werden nicht dupliziert.

## Arbeitsstände und Export

Unterricht und Übung verwenden dieselbe stabile Einheiten-ID und dasselbe versionierte Arbeitsstandsformat. Der Arbeitsstand umfasst die vom jeweiligen Lernwerkzeug angebundenen Eingaben beider Ansichten. Java-Quelltexte werden weiterhin von der Online-IDE selbst gespeichert und exportiert; sie sind nicht Teil dieser JSON-Datei. Vor dem Speichern einzelner Eingaben wird der letzte gespeicherte Stand eingelesen, damit zwei offene Ansichten nicht gegenseitig die Antworten der jeweils anderen überschreiben. Gleichzeitiges Bearbeiten desselben Felds verwendet weiterhin den zuletzt gespeicherten Wert.

Die veränderbare SQL-Werkstatt der Übungsseite „Datenbanken umsetzen“ verwendet innerhalb desselben Arbeitsstands den separaten Schlüssel `sql-lab:practice`. Änderungen und Zurücksetzen dieser Datenbank betreffen deshalb nicht die Datenbank des Unterrichts. Die Sicherung und ihr ausgewählter Aufgabenumfang bleiben unverändert.

## Aktueller Inhalt und Prüfung

Alle sieben vorhandenen Einheiten besitzen eine Übungsseite. Die ursprüngliche Ausbaustufe umfasste 48 SQL-Aufgaben und 36 Aufgaben in Modellierung, Datenbankumsetzung und OOP. Die konkrete Aufgabenfolge wird in den Einheitenplanungen fortgeführt; die erste OOP-Wiederholung enthält nach der Erweiterung vom 10. Dezember 2026 insgesamt 14 Aufgaben. Die zusätzlichen Aufgaben und ihre Schwierigkeitszuordnung sind didaktische Entwürfe. Technische Tests ersetzen die Durchsicht durch den Lehrer nicht. Der Datenbank-Prüfstand bleibt in `docs/planung/datenbanken-09-pruefstand.md` dokumentiert.
