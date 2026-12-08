# Gestaltung der Sicherungsblätter

Diese Regeln gelten für neue und überarbeitete Sicherungen. Die Datenbankeinführung ist das erste ausgearbeitete Beispiel; ihr konkreter Inhalt steht in [der Einheitenplanung](planung/datenbanken-einfuehrung.md).

## Umfang und Gliederung

- Die wesentliche Theorie mit einschlägigen Beispielen möglichst auf einer DIN-A4-Seite sichern. Bei begründetem Bedarf sind zwei Seiten erlaubt, mehr als zwei nicht. Eine Übungsrückseite zählt mit.
- Die Reihenfolge nach fachlichen Zusammenhängen wählen; sie muss nicht dem Unterrichtsverlauf entsprechen. Einstiegsfragen, Bedienhinweise und ausführliche Herleitungen gehören nur dann auf das Blatt, wenn sie für die Sicherung nötig sind.
- Den verfügbaren Platz ruhig und gut lesbar nutzen. Inhalte auswählen, statt das Blatt durch kleinere Schrift oder engere Abstände vollzustopfen.

## Seitenrahmen und Typografie

- DIN A4 im Hochformat, 17 mm Seitenrand.
- Technisch entsteht der Rand durch Innenabstände jeder Blattfläche. Der äußere Druckrand (`@page`) bleibt null, damit der Browser dort keine automatischen Kopf- oder Fußzeilen mit Datum, URL oder Seitenzahlen ergänzt. Unsere eigenen Kopf- und Fußzeilen gehören zum Blattinhalt. Browser können abweichende Druckeinstellungen erzwingen; falls trotzdem Zusätze erscheinen, im Druckdialog „Kopf- und Fußzeilen“ ausschalten.
- Auf jeder Seite eine kleine, rechtsbündige Kopfzeile: `Fach Jahrgangsstufe · Lernbereich`, beispielsweise `Informatik 9 · Datenbanken`.
- Der Lernbereich stammt aus dem Lehrplan und darf sinnvoll gekürzt werden. Im Kurskatalog `content/courses.yaml` stehen der volle Titel und eine Kurzform (`navigation_label`). Die Kopfzeile wiederholt nicht den Titel der Unterrichtseinheit.
- Darunter steht der eigentliche Blatttitel. Der Haupttitel stimmt mit dem Titel der Website-Einheit überein; eine Übungsrückseite darf einen passenden eigenen Titel tragen.
- In der Fußzeile steht links `L. Podobnik`. Eine feine Linie trennt sie vom Inhalt. Keine Seitenzahlen und keine Wiederholung von Kopfzeile oder Blatttitel.
- Die Schriftfamilie der Website beibehalten. Fließtext in Regular (400), zentrale Fachbegriffe und fachliche Beschriftungen in Medium (500), Überschriften in Halbfett (600).
- Fachbegriffe gezielt hervorheben; nicht ganze erklärende Sätze. Dezente Akzentfarben, dünne Linien und zurückhaltende Rahmen verwenden.

## Abbildungen und eigene Ergebnisse

- Zusammengehörige Informationen räumlich verbinden. Begriffe möglichst direkt an Tabellen oder Abbildungen markieren; Pfeile und Randnotizen können separate Definitionstexte ersetzen.
- Beispiele müssen fachlich stimmen und ausreichend Material zeigen, um den dargestellten Zusammenhang nachzuvollziehen. Ausschnitte ausdrücklich als solche kennzeichnen.
- Persönliche Schülerergebnisse nur übernehmen, wenn sie didaktisch sinnvoll sind. Sie sind keine Pflicht für jede Sicherung.
- Eigene Einträge erhalten ausreichend große, feste Textflächen. Das Layout soll sich dadurch nicht verschieben. Lange Antworten vor dem Drucken melden; niemals still abschneiden. Fehlende Einträge können Musterformulierungen erhalten.
- Freie Beschreibungen werden ungeprüft übernommen; die Schüler sind für die Korrektur verantwortlich. Eigene SQL-Lösungen nur mit gültigem Prüfnachweis übernehmen, andernfalls die Musterlösung verwenden.

## Umsetzung und Prüfung

- „Sicherung“ bleibt eine unmittelbare Druckaktion auf der Website. Es gibt keinen dritten Seitenreiter; der Browser bietet Drucken oder Speichern als PDF an.
- Inhalte in `content/`, gemeinsame Vorlagen in `templates/`, Druckgestaltung in `web/css/summary-print.css` pflegen. Die erzeugten HTML-Dateien unter `web/` nicht von Hand bearbeiten.
- Nach Layoutänderungen die tatsächliche Druckfassung aller Seiten kontrollieren: Seitenzahl, Ränder, Lesbarkeit, Tabellen, Pfeile, Kopf- und Fußzeilen sowie das Zusammenspiel mit längeren eigenen Einträgen.
