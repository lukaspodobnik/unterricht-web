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
- Sonnengelb auf weißem Papier verwenden. Schrift, Farben für Tabellen, Karten und Code sowie Linien zentral in `web/css/summary-print.css` pflegen. Einheitenspezifische Stile greifen auf diese Farben zurück. Fließtext in Regular (400), zentrale Fachbegriffe und fachliche Beschriftungen in Medium (500), Überschriften in Halbfett (600).
- Fachbegriffe gezielt hervorheben; nicht ganze erklärende Sätze. Dezente Akzentfarben, dünne Linien und zurückhaltende Rahmen verwenden.

## Abbildungen und eigene Ergebnisse

- Zusammengehörige Informationen räumlich verbinden. Begriffe möglichst direkt an Tabellen oder Abbildungen markieren; Pfeile und Randnotizen können separate Definitionstexte ersetzen.
- Beispiele müssen fachlich stimmen und ausreichend Material zeigen, um den dargestellten Zusammenhang nachzuvollziehen. Ausschnitte ausdrücklich als solche kennzeichnen.
- Persönliche Schülerergebnisse nur übernehmen, wenn sie didaktisch sinnvoll sind. Sie sind keine Pflicht für jede Sicherung.
- Eigene Einträge erhalten ausreichend große, feste Textflächen. Das Layout soll sich dadurch nicht verschieben. Lange Antworten vor dem Drucken melden; niemals still abschneiden. Fehlende Einträge können Musterformulierungen erhalten.
- Freie Beschreibungen werden ungeprüft übernommen; die Schüler sind für die Korrektur verantwortlich. Eigene SQL-Lösungen nur mit gültigem Prüfnachweis übernehmen, andernfalls die Musterlösung verwenden.

## Umsetzung und Prüfung

- „Sicherung“ bleibt eine unmittelbare Druckaktion auf der Website. Es gibt keinen dritten Seitenreiter; der Browser bietet Drucken oder Speichern als PDF an.
- Jede Einheit erhält weiterhin eine eigene Inhaltsdatei mit `type: summary` und dem Verweis `lesson`. Auswahl, Reihenfolge, Beispiele und Erläuterungen darin schrittweise ausarbeiten. Eine Sicherung darf vollständig vorgegebene Inhalte enthalten; Schülerantworten sind optional.
- Die gemeinsame Seitenhülle liegt in `templates/summary.html`, A4-Rahmen und Grundtypografie in `web/css/summary-print.css`. `summary-print.js` öffnet den Druckdialog; `summary-content.js` übernimmt optionale freie Texte und prüft den verfügbaren Platz. Die erzeugten HTML-Dateien unter `web/` nicht von Hand bearbeiten; anschließend `go run ./cmd/build` ausführen.
- Besondere Gestaltung und Funktionen über die vorhandenen YAML-Felder `styles` und `scripts` der Sicherung laden. Die Datenbankeinführung verwendet `css/database-summary.css` sowie – in dieser Reihenfolge – `js/sql-highlight.js` und `js/summary-sql.js`. Andere Sicherungen benötigen diese Dateien nicht. Zusätzliche Skripte werden nach der gemeinsamen Druckgrundlage geladen; die SQL-Ergänzung bereitet ihre Ergebnisse vor deren abschließender Platzprüfung auf.
- Für eigene freie Texte verweist `data-print-answer` auf die Antwort-ID; der Elementinhalt ist der Mustertext. Ein optionales `data-print-label`, etwa `SELECT in Aufgabe 3`, benennt den Eintrag bei Platzproblemen. Fach- und Aufgabenbezeichnungen gehören damit in die jeweilige Inhaltsdatei, nicht in die gemeinsame Drucklogik.
- Nach Layoutänderungen die tatsächliche Druckfassung aller Seiten kontrollieren: Seitenzahl, Ränder, Lesbarkeit, Tabellen, Pfeile, Kopf- und Fußzeilen sowie das Zusammenspiel mit längeren eigenen Einträgen.

## SQL-Abfragen verfeinern

Eine DIN-A4-Seite zeigt oben fünf Datensätze der Tabelle `Zeitschrift` als gemeinsame Eingabe. Darunter stehen sechs Beispiele zu SELECT *, LIKE, DISTINCT, ORDER BY, NULL und AS. Jede Zeile verbindet die eigene Erklärung aus Aufgabe 3 mit der Abfrage und ihrer Ergebnistabelle. Der Generator berechnet alle Ergebnisse mit `sqlExample` aus demselben sichtbaren Ausschnitt. Es gibt keinen zusätzlichen Aufgabenexport.

LIKE-Platzhalter und die Prüfung auf fehlende bzw. vorhandene Werte werden fest ergänzt. Die Eingabefelder heißen daher nur LIKE und NULL. Freie Antworten werden ungeprüft übernommen; leere Felder erhalten Musterformulierungen. Die gemeinsame Platzprüfung meldet zu lange Einträge vor dem Druck. Die Inhaltsquelle liegt unter `content/informatik/09/datenbanken/sql-verfeinern/sicherung.html`, der wiederverwendbare Ablaufbaustein unter `templates/components/print-sql-flow.html` und die Druckgestaltung in `web/css/sql-refinement-summary.css`.
