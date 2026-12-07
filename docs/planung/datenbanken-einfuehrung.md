# Einführung in Datenbanken – Planungsentwurf

Stand: 7. Dezember 2026. Lernweg und Sicherungsinhalte sind abgestimmt; der ausgearbeitete Theorieteil mit seinen interaktiven Darstellungen ist vom Nutzer bestätigt. Er wird aus `content/informatik/09/theorie/datenbanken.html` vom Generator erzeugt. Die gemeinsamen Tabellendaten stehen in `data/bibliothek.json`. Präsentation, Erarbeitungsaufgaben und Sicherung werden als nächster fachlicher Schritt darauf abgestimmt. Die vorhandenen Unterrichts- und Sicherungsseiten sind weiterhin ältere Funktionsentwürfe; sie sind inzwischen ebenfalls in den Generator übernommen.

## Grundlage und Umfang

Ausgangspunkt sind die ersten beiden PULT-Stunden „Einführung in Datenbanken“ unter `/Users/lukaspodobnik/Pult/sequences/9/informatik-ntg/grundlagen-der-datenmodellierung-und-relationaler-datenbanksysteme/stunden/`:

- `stunde-01`: Grundbegriffe, Tabellenbegriffe und einfache Abfragen mit `SELECT`, `FROM` und `WHERE`.
- `stunde-02`: Abfragen als Funktionen von einer Ausgangstabelle zu einer Ergebnistabelle, Bedingungen mit `AND`, `OR` und `NOT`, Ergebnistabellen bestimmen.

Die vorhandenen Lernziele bleiben die fachliche Grundlage. Keine separate Lernzielliste pro Aufgabe. Die PULT-Dateien bleiben unverändert.

**Lernziele auf Grundlage der beiden PULT-Stunden:**

1. Die Schüler können Datenbank, Datenbankmanagementsystem und relationales Datenbanksystem voneinander unterscheiden.
2. Die Schüler können Tabellenzeilen, Tabellenspalten und einzelne Tabellenwerte den Begriffen Datensatz, Attribut und Attributwert zuordnen.
3. Die Schüler können zu einer einfachen Informationsfrage eine SQL-Abfrage mit `SELECT`, `FROM` und `WHERE` formulieren.
4. Die Schüler können eine Abfrage als Funktion mit einer Ausgangstabelle als Eingabe und einer Ergebnistabelle als Ausgabe erklären.
5. Die Schüler können SQL-Abfragen mit durch `AND`, `OR` und `NOT` verknüpften Bedingungen formulieren.
6. Die Schüler können die Ergebnistabelle einer gegebenen SQL-Abfrage für einen überschaubaren Tabellenausschnitt bestimmen.

Ungefähr drei Lernziele pro 45 Minuten sind eine Richtlinie. Die Website-Einheit ist nicht auf drei Lernziele beschränkt und muss nicht allein wegen ihrer Dauer auf mehrere Seiten aufgeteilt werden.

**Vorwissen:** Die logischen Verknüpfungen `AND`, `OR` und `NOT` sind aus der Tabellenkalkulation bekannt. Ihre Bedeutung wird bei Bedarf kurz reaktiviert; neu ist ihre Verwendung innerhalb einer SQL-Abfrage. Keine erneute ausführliche Einführung der logischen Verknüpfungen einplanen.

Planungsrahmen ist zunächst eine Doppelstunde von etwa 90 Minuten. Erarbeitung und Übung gehören zusammen; Zeitverteilung und tatsächlicher Umfang werden nach der Abstimmung der Beispiele geprüft. Die Rückkehr zur Ausgangsfrage ungefähr zur Mitte ist eine Absicht, noch keine belastbare Zeitplanung.

## Vorläufige Ausgangsfrage

> Welche verfügbaren Bücher aus den Kategorien Abenteuer oder Fantasy sind nicht auf Englisch verfasst? Gib Titel und Autor an.

Dieser Wortlaut ist im bestätigten Theorieteil umgesetzt. Die Frage wird durch eine Ergebnistabelle beantwortet und benötigt weder eine Aggregatfunktion noch eine zusätzliche Zählfunktion. Sie bietet einen Anlass für Spaltenauswahl und verknüpfte Bedingungen.

Zu Beginn steht eine größere Büchertabelle auf der Website. Ihr Umfang macht das händische Heraussuchen aufwendig. Eine vollständige manuelle Suche ist nicht vorgesehen; das Problem wird kurz erkundet und besprochen. Während der Erarbeitung werden kleine Ausschnitte beziehungsweise überschaubare Tabellen im selben Kontext verwendet.

## Vereinbarter grober Lernweg

| Phase | Unterrichtsgeschehen | Tätigkeit auf der Website |
| --- | --- | --- |
| 1. Ausgangsproblem und Funktionsbezug | Leitfrage stellen, große Tabelle untersuchen und die Grenzen des händischen Heraussuchens besprechen. An Funktionen aus der Tabellenkalkulation anknüpfen: Ausgangstabelle → Abfrage → Ergebnistabelle. Die vollständige SQL-Lösung bleibt zunächst offen. | Frage und Tabelle öffnen; das Vorgehen kurz erkunden. |
| 2. Erstes Beispiel nachvollziehen | Eine minimale Abfrage an einer kleinen Tabelle gemeinsam erklären. Zunächst etwa nur bestimmte Spalten auswählen. Tabellenbegriffe an den jeweils betrachteten Stellen einführen, ohne einen umfangreichen Begriffsblock vorzuschalten. | Datensatz, Attribut und Attributwert einer markierten Zeile, Spalte beziehungsweise einem einzelnen Wert zuordnen; Drag-and-drop mit alternativer Auswahlbedienung vorsehen. Bei einer ähnlichen Abfrage selbst die Ergebnisspalten auswählen. |
| 3. Bedingungen schrittweise untersuchen | `WHERE` einführen und bekannte logische Verknüpfungen auf SQL übertragen. Ausgearbeitete Beispiele, kurze eigene Vorhersagen, Gespräch und passende Animationen abwechseln. Bei gemischtem `AND` und `OR` die beabsichtigte Gruppierung durch Klammern sichtbar machen. | Zu gegebenen Abfragen Zeilen und Spalten auswählen; eine tatsächliche Ergebnistabelle sehen, Rückmeldung erhalten und die Auswahl korrigieren. |
| 4. Vom Lesen zum Schreiben übergehen | Eine kurze Abfrage zunächst ergänzen und anschließend eine überschaubare Informationsfrage selbst in SQL ausdrücken lassen, bevor die komplexe Ausgangsfrage gelöst wird. | Eine SQL-Abfrage eingeben, ausführen und überprüfen. |
| 5. Zur Ausgangsfrage zurückkehren | Die Ausgangsfrage nun mithilfe der erarbeiteten Bausteine beantworten. Die Abfrage auf die große Tabelle anwenden und die Bedeutung der Ergebnisspalten und Bedingungen besprechen. | Lösung formulieren und die ausgegebene Ergebnistabelle prüfen. |
| 6. Datenbanksystem begrifflich einordnen | An das bereits benutzte Werkzeug anknüpfen: Welche Software verarbeitet die Anfrage, wo liegen die Daten? Tabellenkalkulationsprogramm als Analogie für ausführende Software nutzen; DBMS, Datenbank und Datenbanksystem unterscheiden. | Drei vorgegebene Begriffe den Beschriftungsplätzen einer Skizze zuordnen. Zwei innere Kästen für DBMS und Datenbank liegen in einem gemeinsamen Außenrahmen für das Datenbanksystem. Freies Zeichnen ist nicht erforderlich. |
| 7. Üben und vertiefen | Selbstständige Anwendung mit gezielter Unterstützung. Beispiele: SQL zu Informationsfragen formulieren, zu SQL eine passende Informationsfrage angeben oder eine fehlerhafte Abfrage verbessern. Multiple Choice nur verwenden, wenn es einen konkreten fachlichen Nutzen hat. | Reguläre Übungen bearbeiten; danach zusätzliche Übungen und anspruchsvollere Varianten mit frei zugänglichen Lösungen. |

Die Schüler bleiben während der Bearbeitung im Bereich „Unterricht“. Theorie enthält die zusammenhängenden Erklärungen und passenden Demonstrationen als frei zugängliche Referenz. Präsentation und Unterricht verweisen eindeutig auf dieselben Beispiele und Aufgaben. Die Tabelle oben legt noch keine Anzahl einzelner Folien oder Aufgaben fest.

### Gemeinsame Beschriftungsaufgabe

Im Erarbeitungsabschnitt steht der Baustein „Bedeutung von SELECT, FROM und WHERE“ mit je einem kurzen Textfeld:

- `SELECT`: eigene Erklärung
- `FROM`: eigene Erklärung
- `WHERE`: eigene Erklärung

Die Präsentation zeigt denselben Aufbau. Der Lehrer trägt dort live Vorschläge beziehungsweise die gemeinsam abgestimmte Formulierung ein. Die Schüler vergleichen und korrigieren ihre Einträge oder lassen fachlich passende eigene Formulierungen stehen. Ihre abgeglichenen Einträge werden in die Sicherung übernommen. Eine automatische Prüfung freier Formulierungen auf Wortgleichheit ist nicht vorgesehen; die Einträge sind keine automatisch geprüften Musterlösungen.

Die Eingaben in Präsentation und Schüleransicht sind getrennt. Der Baustein erfordert weder eine Synchronisation zwischen Geräten noch ein automatisches Überschreiben der Schülerantworten. Den Arbeitsauftrag, die Bearbeitungszeit und die gemeinsame Besprechung zeitlich klar strukturieren.

## Sicherung: festgelegte Kerninhalte

Ausgewählte, nach Möglichkeit geprüfte beziehungsweise nach Besprechung korrigierte Ergebnisse werden mit vorgegebenen Überschriften, kurzen Einleitungen und Erläuterungen zu einer kompakten Sicherung verbunden. Die Auswahl und Gestaltung erfolgt bei der Vorbereitung, ohne zusätzliches Abschreiben durch die Schüler. Die Sicherung darf anders angeordnet sein als die Erarbeitung.

Vom Nutzer vorgesehene Inhalte:

1. **Abbildung zum Datenbanksystem:** vorgegebene Skizze mit drei zuzuordnenden Begriffen. DBMS und Datenbank sind die beiden Bestandteile innerhalb des Datenbanksystems; der dritte Beschriftungsplatz gehört deshalb zum gemeinsamen Außenrahmen und nicht zu einem dritten gleichrangigen Bestandteil. Drag-and-drop ist eine mögliche Bedienung; auf PC und Tablet soll alternativ eine einfache Auswahl und Zuordnung möglich sein.
2. **Tabellarische Speicherung und Tabellenbegriffe:** Daten werden in relationalen Datenbanken in Tabellen gespeichert. In der kleinen Beispieltabelle werden eine Zeile, eine Spalte und ein einzelner Wert mit Datensatz, Attribut und Attributwert beschriftet. Die Schüler ordnen diese Begriffe per Drag-and-drop oder alternativer Auswahlbedienung zu; das geprüfte Ergebnis fließt in die Sicherung ein. Ein eigener ausführlicher Begriffsabschnitt ist nicht erforderlich.
3. **SQL-Abfragen als Funktionen:** für die hier untersuchten Abfragen über eine Tabelle die Darstellung „Ausgangstabelle → SQL-Abfrage → Ergebnistabelle“ verwenden. Die gewählte Abfrage bestimmt, welche Ergebnistabelle entsteht.
4. **Bedeutung von SELECT, FROM und WHERE:** ein knappes Beispiel mit den im Gespräch abgeglichenen eigenen Erläuterungen aus dem oben beschriebenen Eingabebaustein. Eine kleine Ausgangstabelle und die von den Schülern bestimmte Ergebnistabelle können die Verarbeitung sichtbar machen.
5. **Minimaler Verweis auf logische Verknüpfungen:** `AND`, `OR` und `NOT` sind Vorwissen. In der Beispielabfrage genügt ein kurzer Hinweis, beispielsweise ein Pfeil auf `AND` mit der Beschriftung „logische Verknüpfung“. Keine zusätzlichen Definitionen, Wahrheitstabellen oder separaten Logikabschnitte in die Sicherung aufnehmen. Der genaue Hinweis wird am ausgewählten Beispiel gestaltet.

### Vorschlag zur Anordnung

Die Sicherung beginnt mit „Datenbanksystem“, anschließend folgt „Daten in Tabellen“ und danach „SQL-Abfragen“. Die Auswahlaufgabe zur Skizze findet im Unterricht später statt; ihr Ergebnis kann trotzdem am Anfang der Sicherung stehen. Tabellen-, Abfrage- und Ergebnisbeispiel nach Möglichkeit gemeinsam nutzen, damit keine unnötigen Wiederholungen entstehen.

## Stand des Theorieentwurfs

Der Text beginnt mit dem Bibliotheksproblem und dem Wunsch nach einer besseren Suche. Es folgen relationale Datenbanken mit direktem Bezug zu `Buch` und `Zeitschrift` sowie die Tabellenbegriffe. Erst im Abschnitt „Daten gezielt auswählen“ werden Abfrage und Ergebnistabelle über den Funktionsbezug eingeführt. Danach folgen SQL und die Beispiele. Datenbank, DBMS und Datenbanksystem werden am Ende unterschieden. Die Theorie ist ohne Vortrag lesbar und enthält keine zu speichernden Schülerantworten.

Der Einstieg zeigt die Tabelle `Buch` mit 240 erfundenen Datensätzen in einem begrenzten Scrollbereich. Die zweite Tabelle `Zeitschrift` enthält sechs Datensätze und hat keine Verknüpfung zu `Buch`. Beide Tabellen gehören zur Beispieldatenbank; alle Abfragen wählen mit `FROM` genau eine davon. Verbundabfragen werden nicht vorweggenommen.

Die ersten sechs Bücher entsprechen dem bisherigen Theorieentwurf. Die Tabellenbegriffe werden an den ersten drei Büchern erklärt. Die Abfragen verwenden kleine Tabellenausschnitte; beim Beispiel zur Ausgangsfrage lässt sich zusätzlich das Ergebnis für den vollständigen Bücherbestand aufklappen. Die Daten werden aus `data/bibliothek.json` in die HTML-Ausgabe eingesetzt. Sie sind noch nicht Teil einer laufenden SQL-Datenbank. Auch die Ausschnitte und das vollständige Ergebnis der Ausgangsfrage entstehen aus dieser gemeinsamen Quelle.

Bedienbare Darstellungen:

- Zwischen `Buch` und `Zeitschrift` wechseln und durch die Bestände scrollen.
- Tabellenbegriffe hervorheben: eine Zeile, die Kategoriespalte oder ein einzelner Attributwert.
- Sieben vorgegebene Abfragen betrachten: alle Buchtitel, Abenteuerbücher, Zeitschriftentitel, alle Spalten der Zeitschriften mit `SELECT *`, Autor und Titel nicht verfügbarer Bücher, Thema und Ausgabe von Novemberheften sowie die Ausgangsfrage. Ein eigener Abschnitt „Zurück zur Ausgangsfrage“ entfällt.
- Ausgangstabelle, SQL-Abfrage und Ergebnis stehen bei allen Beispielen auf breiten Bildschirmen nebeneinander; auf schmalen untereinander. Ein Beispielwechsel verändert diese Anordnung nicht. Breite Ausgangs- und Ergebnistabellen sind innerhalb ihres jeweiligen Bereichs horizontal scrollbar, auch per Tastatur. Bei der SELECT-Prüfung scrollt die Ausgangstabelle automatisch zur aktuell geprüften Spalte.
- Jeder Beispielwechsel beginnt in einer neutralen Übersicht vor `FROM`. Der gemeinsame Button „Nächster Schritt“ neben der Schrittauswahl führt über `FROM` durch die einzelnen Zeilen bei `WHERE` und die einzelnen Ausgangsspalten bei `SELECT`. Erst ein weiterer Klick nach der letzten Spalte zeigt die Ergebnistabelle; danach lässt sich der Ablauf zurücksetzen. Beide Tabellennamen und die Prüfspalte bleiben sichtbar, damit beim Übergang zu `WHERE` keine Tabellenzeile zu verschwinden scheint. Bei `WHERE` steht jeweils genau eine Zeile im Fokus; nur die geprüften Werte werden farbig hervorgehoben. Bereits geprüfte Zeilen tragen ein Prüfergebnis. Die Steuerung erfolgt ausschließlich manuell. Die zusätzliche Überschrift über den Tabellennamen und die Zeilenhinweise unter der Ausgangstabelle entfallen, damit der Tabellenrahmen über alle Schritte gleich groß bleibt. Bei `SELECT` steht jeweils eine Ausgangsspalte im Fokus. Geprüfte Spalten erhalten ein Häkchen oder Kreuz im Spaltenkopf; ausgewählte Spalten bleiben farbig markiert. Der dafür nötige Platz ist von Anfang an reserviert. Die Spalten werden von links nach rechts geprüft; ihre Reihenfolge in der abschließenden Ergebnistabelle folgt der SELECT-Liste. Das vollständige Ergebnis zur Ausgangsfrage ist ebenfalls erst nach Abschluss der Spaltenauswahl aufklappbar. Die jeweilige SQL-Klausel bleibt als Bezug sichtbar, ohne mehrere großflächige Hervorhebungen. Erneutes Anklicken eines gewählten Schritts hebt die Auswahl auf; dasselbe gilt für die Tabellenbegriffe. Die Darstellung zeigt die Bedeutung der Abfrage, keine technischen Verarbeitungsschritte eines konkreten DBMS.

Die Begriffsdefinitionen sind kurz; Wiederholungen und Nebenhinweise wurden entfernt. Die Bedeutung von `SELECT`, `FROM` und `WHERE` steht in einem eigenen hervorgehobenen Baustein; ein kurzer Zusatz erklärt `SELECT *` als Auswahl aller Spalten. Schreibreihenfolge und logische Abarbeitung (`FROM` → `WHERE` → `SELECT`) werden ausdrücklich unterschieden. Ein dauerhaft sichtbarer Hinweis unter der Beispielauswahl macht deutlich, dass die Darstellung Tabellenausschnitte verwendet. Logische Verknüpfungen erscheinen nur als kurze Erinnerung beim ausgewählten Beispiel zur Ausgangsfrage. Text, Tabellen und Abbildungen nutzen dieselbe äußere Inhaltsbreite.

Diese Darstellungen sind als Ausgangspunkt für die weitere Vorbereitung bestätigt. Die SQL-Beispiele sind fest definiert; ein Interpreter für eigene Abfragen folgt mit der Unterrichtsseite. Fertige Manim-Animationen und Präsentationsfolien sind noch nicht enthalten.

### Bei der weiteren Ausarbeitung konkretisieren

- Den vorhandenen Bestand für die Unterrichtsseite übernehmen und passende Erarbeitungs- und Übungsaufgaben entwickeln.
- Die kompakte Beispielabfrage der Sicherung mit einem knappen Hinweis auf eine verwendete logische Verknüpfung.

Weitere Animationen zunächst als Ablauf beschreiben und erst nach Abstimmung mit Präsentation und Erarbeitungsaufgaben fertig produzieren.

Die große Ausgangstabelle und eine vollständige Sammlung aller bearbeiteten Abfragen sind für die kompakte Sicherung nicht erforderlich; dies ist eine Gestaltungsempfehlung. Die bestehende Sicherungsseite der Designvorschau legt das neue Konzept nicht fest.
