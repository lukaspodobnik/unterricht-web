# Informatik 9 (NTG): Datenbanken – Gesamtplanung

Stand 17. Dezember 2026. Die fünf Einheiten und ihre fachliche Reihenfolge sind bestätigt. Alle Einheiten besitzen ausgearbeitete Unterrichtsseiten, Theorie und Präsentationen. Neu angelegte und überarbeitete Teile bleiben bis zur Rückmeldung Entwürfe. Der verbindliche [Prüfstand](datenbanken-09-pruefstand.md) unterscheidet Freigaben, offene Durchsichten und noch fehlende Sicherungen.

## Grundlage und Umfang

Ausgangspunkt ist die beschlossene PULT-Sequenz unter `/Users/lukaspodobnik/Pult/sequences/9/informatik-ntg/grundlagen-der-datenmodellierung-und-relationaler-datenbanksysteme/`. Ihre zehn Stunden werden zunächst zu fünf Website-Einheiten zusammengefasst. Titel und Lernziele dienen als Grundlage; begründete Anpassungen bei der konkreten Vorbereitung bleiben möglich. Die PULT-Dateien bleiben unverändert.

Die starke Gewichtung von SQL in den ersten drei Einheiten ist gewünscht. Eine Doppelstunde pro Einheit ist ein Planungsrahmen, keine feste Dauer. Es bleibt bei Abfragen über genau eine Tabelle in `FROM`; Beziehungen und Verbundabfragen werden nicht vorweggenommen.

| Einheit | PULT-Stunden | Fachlicher Schwerpunkt |
| --- | --- | --- |
| 1. Grundlagen von Datenbanken | 01–02 | Tabellenbegriffe, Datenbank und DBMS, Abfragen als Funktionen, `SELECT`, `FROM`, `WHERE`, `AND`, `OR`, `NOT` und Klammern. |
| 2. SQL-Abfragen verfeinern | 03–04 | `SELECT *`, `LIKE` mit `%` und `_`, `DISTINCT`, `ORDER BY`, `NULL`, `IS NULL`, `IS NOT NULL` und `AS`. |
| 3. Daten mit SQL auswerten | 05–06 | `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, `COUNT(*)` gegenüber `COUNT(Spalte)`, Abfragen erklären und Fehler korrigieren. |
| 4. Datenbanken modellieren | 07–08 | Relevante Attribute, Objekte und Klassen, Klassendiagramm mit einer Klasse, Tabellenschema und Primärschlüssel. |
| 5. Datenbanken umsetzen | 09–10 | Datentypen, Tabellen und Primärschlüssel in SQLite, `CREATE TABLE`, `INSERT INTO`, `UPDATE` sowie Abfragen und Partnerprüfung. |

`SELECT *` gehört ab jetzt ausschließlich in die zweite Einheit. In der Grundlageneinheit entfällt das entsprechende Theoriebeispiel. Aufgabe 6 wählt stattdessen ausdrücklich `Titel` und `Thema` aus der Tabelle `Zeitschrift`; dieselbe Änderung gilt für die Übungsrückseite. Bestehende Seiten- und Aufgaben-IDs bleiben erhalten.

LibreOffice Base wird nicht eingesetzt. Auch das Anlegen und Ändern von Tabellen erfolgt im Browser, mit einer eigenen SQLite-Arbeitsdatenbank je Schüler und Browser. `DELETE` ist eine mögliche Ergänzung, kein festgelegter Pflichtinhalt.

## Lernziele und Lernweg

### 1. Grundlagen von Datenbanken

Lernziele, Unterrichtsverlauf und Sicherung stehen in der [Einzelplanung](datenbanken-einfuehrung.md). Der Bibliotheksfilter bleibt der Anwendungskontext. Die erste Einheit vermittelt die Tabellenbegriffe, den funktionalen Blick auf Abfragen sowie das Lesen und Schreiben einfacher SQL-Abfragen, bevor die Erweiterungen folgen.

### 2. SQL-Abfragen verfeinern

Auf Grundlage von PULT 03–04, ergänzt um das verschobene `SELECT *`:

- Alle Spalten mit `SELECT *` auswählen und die Schreibweise von einer ausdrücklichen Spaltenliste unterscheiden.
- Mustersuchen mit `LIKE`, `%` und `_` formulieren.
- Die Sortierung der Ergebnistabelle mit `ORDER BY` festlegen.
- Mit `DISTINCT` identische Ergebniszeilen zusammenfassen.
- Fehlende Werte (`NULL`) von 0 und einer leeren Zeichenkette unterscheiden.
- Fehlende beziehungsweise vorhandene Werte mit `IS NULL` beziehungsweise `IS NOT NULL` auswählen.
- Mit `AS` Spaltenüberschriften der Ergebnistabelle festlegen.

Die vorhandene Bibliothek bietet einen Anschluss an die erste Einheit. Zunächst einzelne Erweiterungen an überschaubaren Beispielen untersuchen; anschließend bekannte Bedingungen und neue Bestandteile in einer abgestuften Übungsreihe verbinden. Die Theorie beschreibt weitere Filterfunktionen; Unterricht und Präsentation beginnen mit einer Gesprächsfrage dazu. Kleine Beispiele zeigen Mustersuche und Ausgabevarianten; fehlende Ausleihfristen führen echte NULL-Werte ein. Die zugehörigen Aufgaben sind als Entwurf ausgearbeitet.

### 3. Daten mit SQL auswerten

Auf Grundlage von PULT 05–06:

- Informationsfragen mit `COUNT`, `SUM`, `AVG`, `MIN` und `MAX` in SQL-Abfragen übersetzen.
- Den Unterschied zwischen `COUNT(*)` und `COUNT(Spalte)` bei fehlenden Werten erklären.
- In Worten beschreiben, welche Informationen eine gegebene SQL-Abfrage liefert.
- Fehler in Tabellen- und Spaltennamen, Bedingungen und beabsichtigtem Ergebnis erkennen und korrigieren.

Die Verdichtung mehrerer Datensätze zu einem Ergebnis muss sichtbar werden. Neben eigenen Abfragen sind passende Informationsfragen zu vorgegebenem SQL und das begründete Korrigieren fehlerhafter Abfragen vorgesehen. `GROUP BY` und `HAVING` gehören nicht zu dieser Planung.

### 4. Datenbanken modellieren

Auf Grundlage von PULT 07–08:

- Für eine Informationsaufgabe relevante Attribute auswählen.
- Aus gemeinsamen Attributen mehrerer Objekte ein Klassendiagramm mit einer Klasse entwickeln.
- Dieses Klassendiagramm in ein vorläufiges Tabellenschema überführen.
- Die Notwendigkeit eines Primärschlüssels zur eindeutigen Identifikation erklären.
- Vorgeschlagene Primärschlüssel auf eindeutige und nicht fehlende Werte prüfen.
- Das Tabellenschema um einen geeigneten Primärschlüssel ergänzen.

Der bestätigte neue Kontext ist der Spielebestand einer Schul-AG. Jedes Exemplar wird als Objekt der Klasse Spiel modelliert; zwei Schachspiele machen die Inventarnummer als Primärschlüssel notwendig. Dasselbe Modell wird in Einheit 5 umgesetzt. Die Unterrichtsseite bietet eine bearbeitbare Klassenkarte mit Schema-Vorschau und auswählbarem Primärschlüssel. Freie Modelle werden anhand von Vergleichslösungen und im Partnergespräch beurteilt. Die bereits verwendeten Tabellen-ID-Spalten können einen Rückbezug bieten; der Begriff Primärschlüssel wird hier erarbeitet.

### 5. Datenbanken umsetzen

PULT 09 wird für die Browserumsetzung angepasst. PULT 10 enthält bislang keine Lernziele; die folgenden Ziele konkretisieren die beschlossene Umsetzung:

- Den Zweck eines Datentyps als Festlegung zulässiger Werte erläutern und passende Datentypen wählen.
- Das Tabellenschema aus Einheit 4 einschließlich Datentypen und Primärschlüssel mit `CREATE TABLE` umsetzen.
- Mit `INSERT INTO` geeignete Beispieldatensätze einfügen.
- Vorhandene Datensätze mit `UPDATE` und einer passenden Bedingung gezielt ändern.
- Die Umsetzung mit SQL-Abfragen prüfen und im Partnervergleich beurteilen.

Die Besonderheiten der SQLite-Typisierung bei der fachlichen Ausarbeitung berücksichtigen; eine Typangabe allein erzwingt dort nicht in jedem Fall den erwarteten Wertebereich. Die SQL-Werkstatt beginnt mit einer leeren Datenbank. Die aufeinander aufbauenden Aufgaben teilen diesen Zustand. Änderungen werden im Browser gespeichert; der letzte Änderungsbefehl lässt sich zurücknehmen. Eine Dateiübertragung nimmt Eingaben und Datenbank gemeinsam mit.

## Sicherungen

Grundsätzlich ist eine DIN-A4-Seite Theorie mit einer Aufgabenrückseite vorgesehen, insgesamt höchstens zwei Seiten. Einheit 2 verwendet eine Seite als SQL-Referenz mit einer gemeinsamen Eingabe und sechs Ergebnistabellen; ein zusätzlicher Aufgabenexport entfällt. Maßgeblich sind die [Darstellungsregeln](../sicherungsblaetter.md). Die Anordnung folgt den fachlichen Zusammenhängen und muss den Unterrichtsverlauf nicht nachbilden.

| Einheit | Theorie-Vorderseite | Aufgabenrückseite |
| --- | --- | --- |
| Grundlagen | Bestehendes Datenbanksystem, Tabellenbegriffe und Ablauf Eingabetabelle → Abfrage → Ergebnistabelle. | Bestehende Auswahl bearbeiteter Abfragen; Aufgabe 6 ohne `SELECT *`. |
| Verfeinern | Gemeinsame Eingabetabelle und sechs Beispiele zu SELECT *, LIKE, DISTINCT, ORDER BY, NULL und AS mit Erklärungen aus Aufgabe 3 und Ergebnistabellen. | Entfällt. |
| Auswerten | Kompakte Übersicht der Aggregatfunktionen; zusätzlich ein Beispiel zur Verdichtung und zum Unterschied beim Zählen. Die genaue Darstellung wird später beurteilt. | Ausgewählte Abfragen und gegebenenfalls erklärte oder korrigierte Beispiele. |
| Modellieren | Zusammenhang zwischen Objekten, Klasse und Tabellenschema sowie die Rolle des Primärschlüssels. | Ausgewählte bearbeitete Modellierungsaufgaben. |
| Umsetzen | Zusammenhang von Schema, Datentypen und SQL-Befehlen anhand eines kleinen Beispiels. | Ausgewählte Schritte der Tabellenanlage, Datenänderung und Prüfung. |

Bei SQL-Aufgaben nur aktuell erfolgreich geprüfte eigene Lösungen übernehmen, andernfalls Musterlösungen. Freie Beiträge können ungeprüft übernommen werden, wenn das fachlich sinnvoll ist und im festen Layout funktioniert. Die genaue Auswahl wird mit den Aufgaben ausgearbeitet. Die Präsentationen aller fünf Einheiten sind über den Seitenfuß erreichbar. Für Block 2 ist der Inhalt der einseitigen Sicherung freigegeben. Die neue Farbgebung steht zur Durchsicht. Die Sicherungen für Block 3–5 fehlen noch und werden bis zur Ausarbeitung nicht verlinkt.

## Seitenstruktur und nächste Schritte

Die Kursübersicht führt zu allen fünf Einheiten. Jede neue Einheit verweist über ihre stabile ID auf ein eigenes Theoriekapitel. Unterricht und Theorie sind gegenseitig verlinkt; die Theorieübersicht zeigt die Kapitel mit ihren Abschnitten.

| Einheit | Unterrichtsquelle | Theoriequelle |
| --- | --- | --- |
| Grundlagen | `content/informatik/09/datenbanken/einfuehrung.html` | `content/informatik/09/theorie/datenbanken.html` |
| Verfeinern | `content/informatik/09/datenbanken/sql-verfeinern.html` | `content/informatik/09/theorie/sql-verfeinern.html` |
| Auswerten | `content/informatik/09/datenbanken/sql-auswerten.html` | `content/informatik/09/theorie/sql-auswerten.html` |
| Modellieren | `content/informatik/09/datenbanken/modellieren.html` | `content/informatik/09/theorie/modellieren.html` |
| Umsetzen | `content/informatik/09/datenbanken/umsetzen.html` | `content/informatik/09/theorie/umsetzen.html` |

Für Ausgangstabellen im Unterricht `components/sql-source-table` verwenden. Theorie und Übung teilen sich mit dem Unterricht die Hervorhebung über `components/sql-table-name`. Die zugehörigen Präsentationen liegen jeweils unter `content/informatik/09/datenbanken/<Einheit>/praesentation.html`. Die Daten stehen in `data/`: `datenbanken-theorie.json` liefert die kleinen Theorie- und Folienbeispiele einschließlich Spiel und Leihgeraet; die umfangreicheren SQL-Übungen verwenden ihre eigenen Bestände. Theorie- und Folienergebnisse werden beim Build mit SQLite berechnet. Die SQL-Werkstatt in Block 5 führt dagegen die Befehle der Schüler im Browser aus; ihre persönlichen Daten sind vom Autorenbestand getrennt.

## Bestätigte Ausrichtung der Theorie

- Block 2 und 3 knapp halten: kurze Erläuterungen direkt an Beispielen; keine erzwungene Motivation für jeden SQL-Bestandteil.
- Block 2: weitere Funktionen des Bibliotheksfilters als Einstieg; Mustersuche, Ausgabevarianten und fehlende Werte.
- Block 3: Räume mit Beamer für einen Projekttag auswerten. Der Projekttag motiviert Anzahl, Gesamtzahl der Plätze, größte Platzzahl und Durchschnitt. Den Begriff Aggregatfunktion ausdrücklich einführen. Ein fehlender Wert verdeutlicht Zählen, Zusammenfassen und die Grenzen der Aussage. Kein zusätzlicher Theorieabschnitt „Abfragen verstehen“; das Erklären und Korrigieren von Abfragen bleibt für Übungen vorgesehen. Kein GROUP BY oder HAVING.
- Block 4: Spielebestand modellieren; Zusammenhang Objekt → Datensatz, Attribut → Spalte und Attributwert → Zelle sichtbar machen. Objekte, Attribute und Attributwerte von Grund auf wiederholen, unterstützt durch auswählbare Spieleexemplare und untersuchbare Objektkarten. Drei Objektkarten → Klassenkarte → Tabellenschema → Tabellenspalten → Datensätze in einer umkehrbaren Schrittfolge aufbauen. Beim Übergang zur Klasse bewegen sich die Objektkarten langsam zusammen; konkrete Werte werden ausgeblendet und die gemeinsamen Attribute bleiben. Bei reduzierter Bewegung erfolgt der Zustandswechsel ohne Bewegung. Schema und Primärschlüssel gehören weiterhin zu dieser Einheit und werden ausdrücklich erklärt. Pro Exemplar ein Datensatz, auch bei gleichem Spieltitel. Klassenkarten rechteckig, Objektkarten abgerundet darstellen. Den Primärschlüssel durch eigene Überschrift und hervorgehobene Definition mit den Anforderungen „eindeutig“ und „nicht fehlend“ betonen. Das dritte Spieleexemplar ist Kniffel; Spielerzahl (2–8) und ursprüngliche Dauer (20 Minuten) orientieren sich an [Schmidt Spiele](https://www.schmidtspiele.de/details/produkt/Kniffel.html). Die spätere Änderung auf 25 Minuten ist eine Planungsentscheidung der Spiele-AG im Beispiel.
- Block 5: dasselbe Modell umsetzen, Spiele einfügen, eine Angabe gezielt ändern und die Ausgangsfrage mit SELECT prüfen. SQLite ist die interne Ausführungsumgebung und kein eigener Lerninhalt. STRICT gehört nicht in Schülererklärungen oder angezeigte Beispiele. Die Theoriebeispiele werden intern weiter mit STRICT ausgeführt; nur in der Anzeige entfällt der Zusatz. In der veränderbaren Übungsdatenbank ergänzt der Ausführungsschritt die unterstützte CREATE-TABLE-Syntax automatisch um STRICT. Ein kleiner Parser prüft die unterstützten Spaltendefinitionen; Kommentare, Literale und zitierte Namen werden getrennt verarbeitet.

## Unterrichtsentwürfe für die SQL-Erweiterungen

Die Unterrichtsseiten für Einheit 2 und 3 sind als prüfbare Entwürfe ausgearbeitet:

- **Verfeinern:** Gespräch über weitere Möglichkeiten der Büchersuche aus Benutzersicht. Direkt nach dem Einstieg folgen einzelne Gesprächsfolien zu SELECT *, DISTINCT, ORDER BY und AS. Bei DISTINCT werden zunächst gleiche Klassen, dann gleiche Kombinationen aus Klasse und Titel markiert und überzählige Ergebniszeilen gestrichen. Aufgabe 1 enthält zwei Auswahlaufgaben zu LIKE: '_a%' mit einer Ergebnisspalte und '%ee_' mit zwei Ergebnisspalten. Die Anzahl der DISTINCT-Ergebniszeilen wird mündlich besprochen. Aufgabe 2 enthält zwei Auswahlaufgaben zu IS NULL und IS NOT NULL; auch die Frist 0 ist ein vorhandener Wert. Einzelne Beschreibungsfragen und die bisherige AS-Aufgabe entfallen. Aufgabe 3 bündelt kurze Erklärungen aller neuen SQL-Bestandteile in sechs Feldern; derselbe Baustein steht für die gemeinsame Besprechung auf einer Folie. Lehrer- und Schülerantworten werden getrennt gespeichert. Die sechs Einträge werden ungeprüft in die einseitige Sicherung übernommen; bei leeren Feldern erscheinen Musterformulierungen. LIKE und NULL stehen ohne weitere Bestandteile auf den Eingabefeldern. Erklärungen zu %, _, IS NULL und IS NOT NULL werden auf der Sicherung fest ergänzt. Zu lange Einträge werden vor dem Drucken gemeldet und nicht abgeschnitten. Danach 18 ausführbare SQL-Aufgaben auf der Übungsseite (1–18), von einzelnen Erweiterungen bis zu Kombinationen. Keine aufklappbaren Aufgabenlösungen im Unterricht.
- **Auswerten:** Raumplanung für einen Projekttag; vier Erarbeitungsaufgaben mit einem ausgearbeiteten SUM-Beispiel, Ergebnisvorhersagen, COUNT(*) gegenüber COUNT(Spalte), Erklären und Korrigieren von Abfragen. Danach 18 ausführbare SQL-Aufgaben (1–18) zu den fünf Aggregatfunktionen, WHERE, fehlenden Werten und Kombinationen. COUNT(DISTINCT Spalte) ist eine erklärte Vertiefung am Ende der Reihe, kein neuer vorausgesetzter Theorieblock.
- Aufklappbare Aufgabenlösungen gehören nur auf die Übungsseite. In Einheit 2 sind sie aus dem Unterricht entfernt; ältere Unterrichtsentwürfe der übrigen Einheiten sind bei ihrer Durchsicht entsprechend anzupassen. Automatische Rückmeldungen bleiben erhalten; freie Erklärungen und Korrekturen werden gemeinsam besprochen. Eigene ausführbare Übungsabfragen stehen im gemeinsamen Aufgabenpicker mit Syntaxhervorhebung und gespeicherten Prüfhaken.
- `data/datenbanken-sql-erweiterungen.json` enthält 16 Bücher, 8 Zeitschriften, 12 Räume und 18 AGs. Die ersten Datensätze von Buch, Raum und Zeitschrift stimmen mit den kleinen Theoriebeispielen überein. Erarbeitung verwendet ausdrücklich Ausschnitte; die SQL-Übungen den vollständigen Bestand. Die Datenbank der Einführung bleibt unverändert.
- Aufgaben und Musterabfragen stehen in `data/datenbanken-sql-verfeinern.yaml` und `data/datenbanken-sql-auswerten.yaml`. `ordered: true` verlangt dieselbe Zeilenreihenfolge wie die Musterlösung. Sortieraufträge legen bei Gleichständen ein zweites Kriterium fest. Ohne Sortierauftrag bleibt die Reihenfolge unerheblich. Die Prüfkennung umfasst diese Anforderung über die versionierte Prüfdatei.

## Unterrichtsentwürfe für Modellierung und Umsetzung

Die folgenden konkreten Aufgabenfolgen sind neue Entwürfe zur Durchsicht; die fachliche Gesamtplanung bleibt bestätigt.

- **Modellieren:** Sechs Aufgaben führen von der zweckbezogenen Attributauswahl über drei Objektkarten zur eigenen Klassenkarte und zum Tabellenschema. Zwei gleichartige Schachspiele motivieren einen Primärschlüssel; vier Schlüsselvorschläge werden geprüft. Anschließend übertragen die Schüler das Modellieren auf Leihgeräte und korrigieren fehlerhafte Modellvorschläge. Freie Namen und Attribute erscheinen unmittelbar in der Karten- und Schemavorschau. Lösungen bleiben aufklappbar; freie Entwürfe werden nicht als automatisch geprüft dargestellt.
- **Umsetzen:** Acht Aufgaben umfassen Datentypen, CREATE TABLE, INSERT INTO, gezieltes UPDATE, eine prüfende SELECT-Abfrage, drei Fehlerfälle, den selbstständigeren Transfer auf Leihgeraete und die Partnerprüfung. Die ersten Befehle sind teilweise vorbereitet, spätere Eingaben bleiben leer. Aufgaben mit „Stand prüfen“ vergleichen Schema oder gespeicherte Tabelleninhalte; bei SELECT zusätzlich das ausgeführte Ergebnis. Fehlerhafte Schreibbefehle werden zurückgerollt. Aufgabe 8 wird im Partnervergleich und anhand der Lösung geprüft.
- Die Typisierung bleibt fachlich auf TEXT und INTEGER beschränkt. Technisch ergänzt die Werkstatt STRICT, ohne es in den Schülerbeispielen zu verlangen. DELETE und allgemeine Verwaltungsbefehle sind weiterhin nicht vorgesehen.
- `work-state.js` speichert freie Antworten, Modelle und die Arbeitsdatenbank in einem gemeinsamen versionierten Arbeitsstand. „Arbeitsstand mitnehmen“ ermöglicht Speichern und Laden einer Datei. Das ist eine manuelle Übertragung, keine zentrale Speicherung oder automatische Synchronisation.

## Präsentationsentwürfe und nächste Durchsicht

Block 2 enthält vierzehn, Block 3 zehn, Block 4 zehn und Block 5 zwölf Folien. Alle beginnen mit einer Titelfolie. Aufgabennummern und Links verweisen auf die zugehörigen Unterrichtsabschnitte. Ergebnisanzeigen und Lösungen werden manuell eingeblendet. Block 2 bündelt die Begriffsbesprechung auf einer Folie mit den gleichen Eingabefeldern wie Aufgabe 3 und verwendet die gemeinsamen Arbeitsphasenhinweise sowie den gemeinsamen Abschluss zur Übung. In Block 4 steuern die Folienpfeile zusätzlich die gemeinsame Animation von Objekten über Klasse und Schema zur Tabelle; Zurück nimmt denselben Schritt zurück. Theorie- und Unterrichtsdaten werden wiederverwendet.

„SQL-Abfragen verfeinern“ wurde am 15. Dezember 2026 freigegeben. Die neue Darstellung der Tabellennamen und die Hinweise zur Sicherung sind noch durchzusehen. Für Block 3 und 5 ist die Theorie bestätigt, für Block 4 steht die letzte Fassung zur Durchsicht. Als Nächstes in Block 3 Unterricht und Präsentation durchsehen. Die einzelnen Freigaben stehen im [Prüfstand](datenbanken-09-pruefstand.md).
