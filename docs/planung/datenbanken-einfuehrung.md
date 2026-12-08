# Grundlagen von Datenbanken – Planungsentwurf

Stand: 8. Dezember 2026. Theorie, Unterricht mit vier Erarbeitungsaufgaben und zwölf SQL-Übungen sowie elf HTML-Probefolien sind umgesetzt. Die neue Drucksicherung besteht aus einer Theorie-Vorderseite und einer Übungsrückseite. Alle HTML-Ausgaben entstehen durch den Generator; gemeinsame Tabellen liegen in `data/bibliothek.json`.

Die Einordnung in den gesamten Lernbereich steht in der [Gesamtplanung für Informatik 9](datenbanken-09-ntg.md). `SELECT *` wird in der zweiten Einheit behandelt und gehört nicht mehr zu dieser Grundlageneinheit.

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

## Einstieg und Leitfrage

Ein Schüler öffnet am Rechner der Schulbibliothek das Bibliotheksprogramm. Im Katalog kann er nach Büchern suchen und auswählen, welche Angaben angezeigt werden. Die Schüler probieren Kategorien, Sprache, Verfügbarkeit und einzelne Ergebnisspalten aus. Eine bestimmte Suchfrage wird zu Beginn nicht mehr vorgegeben.

Nach der Titelfolie zeigt die Präsentation diese Situation mit dem bedienbaren Katalog. Auf einer eigenen Folie steht anschließend nur die Leitfrage **„Wie funktioniert dieser Filter?“**. Ein kurzes Gespräch sammelt erste Vorstellungen, ohne darauf eine ausführliche Erarbeitung aufzubauen.

Am Ende der Einführung wird die Frage wieder aufgenommen: Das Bibliotheksprogramm übersetzt die Filtereinstellungen einschließlich Spaltenauswahl in SQL und sendet die Abfrage an das DBMS. Dieses führt sie auf den gespeicherten Daten aus und gibt die Ergebnistabelle zurück; das Bibliotheksprogramm zeigt sie an. Im gemeinsamen Schaubild steht die Anwendung außerhalb des Rahmens aus DBMS und Datenbank. SQL-Abfrage und Ergebnistabelle haben getrennte, gerichtete Pfeile. Die Folie blendet Übersetzung, Ausführung und Rückgabe schrittweise ein; zurück nimmt diese Schritte wieder zurück.

Die frühere Suchfrage zu verfügbaren Abenteuer- oder Fantasybüchern, die nicht auf Englisch verfasst sind, bleibt als kombiniertes SQL-Beispiel erhalten. Sie ist nicht mehr die Einstiegsfrage. Während der Erarbeitung werden kleine Ausschnitte beziehungsweise überschaubare Tabellen im selben Kontext verwendet.

## Vereinbarter grober Lernweg

| Phase | Unterrichtsgeschehen | Tätigkeit auf der Website |
| --- | --- | --- |
| 1. Ausgangsproblem und Datenbasis | Die Bibliothekssituation vorstellen und Filter ausprobieren. Erste Vorstellungen zur Leitfrage „Wie funktioniert dieser Filter?“ sammeln. Den Bibliotheksbestand als relationale Datenbank mit den Tabellen Buch und Zeitschrift einordnen; Datensatz, Attribut und Attributwert daran unterscheiden. | Kategorien, Sprache, Verfügbarkeit und angezeigte Spalten einstellen; die Veränderung des Ergebnisses beschreiben. |
| 2. Abfragen und SQL erschließen | An Funktionen aus der Tabellenkalkulation anknüpfen: Ausgangstabelle → Abfrage → Ergebnistabelle. SQL als Sprache zum Formulieren von Abfragen einführen. Das allgemeine Funktionsmodell schrittweise mit Buch und einer Ergebnistabelle konkretisieren. In den Block „Abfrage“ hineinzoomen und `SELECT Titel, Autor FROM Buch;` gemeinsam im Unterrichtsgespräch nachvollziehen. | Für die reine Spaltenauswahl gibt es keine eigene Website-Aufgabe. Die erste selbstständige Auswahlaufgabe kombiniert anschließend Zeilen und Spalten. |
| 3. Bedingungen schrittweise untersuchen | `WHERE` einführen und bekannte logische Verknüpfungen auf SQL übertragen. Ausgearbeitete Beispiele, kurze eigene Vorhersagen, Gespräch und passende Animationen abwechseln. Bei gemischtem `AND` und `OR` die beabsichtigte Gruppierung durch Klammern sichtbar machen. | Zu gegebenen Abfragen Zeilen und Spalten auswählen; eine tatsächliche Ergebnistabelle sehen, Rückmeldung erhalten und die Auswahl korrigieren. |
| 4. Vom Lesen zum Schreiben übergehen | Eine kurze Abfrage zunächst ergänzen und anschließend eine überschaubare Informationsfrage selbst in SQL ausdrücken lassen, bevor mehrere Filter kombiniert werden. | Eine SQL-Abfrage eingeben, ausführen und überprüfen. |
| 5. Filter kombinieren | Eine Abfrage mit mehreren Filterbedingungen auf die große Tabelle anwenden und Ergebnisspalten und Bedingungen besprechen. | Lösung formulieren und die ausgegebene Ergebnistabelle prüfen. |
| 6. Datenbanksystem begrifflich einordnen | Die Leitfrage beantworten: Das Bibliotheksprogramm übersetzt Filter in SQL, das DBMS führt die Abfrage aus und liefert die Ergebnistabelle zurück. Welche Software verarbeitet die Anfrage, wo liegen die Daten? Tabellenkalkulationsprogramm als Analogie für ausführende Software nutzen; DBMS, Datenbank und Datenbanksystem unterscheiden. | Nach einer kurzen Begriffsklärung fünf Aussagen vom Übersetzen der Filtereinstellungen bis zur Anzeige des Ergebnisses in die richtige Reihenfolge bringen. Das Schaubild dient anschließend der gemeinsamen Auflösung; eine zusätzliche Begriffszuordnung entfällt vorerst. |
| 7. Üben und vertiefen | Selbstständige Anwendung mit gezielter Unterstützung. Beispiele: SQL zu Informationsfragen formulieren, zu SQL eine passende Informationsfrage angeben oder eine fehlerhafte Abfrage verbessern. Multiple Choice nur verwenden, wenn es einen konkreten fachlichen Nutzen hat. | Reguläre Übungen bearbeiten; danach zusätzliche Übungen und anspruchsvollere Varianten mit frei zugänglichen Lösungen. |

Die Schüler bleiben während der Bearbeitung im Bereich „Unterricht“. Theorie enthält die zusammenhängenden Erklärungen und passenden Demonstrationen als frei zugängliche Referenz. Präsentation und Unterricht verweisen eindeutig auf dieselben Beispiele und Aufgaben. Die Tabelle oben legt noch keine Anzahl einzelner Folien oder Aufgaben fest.

### Gemeinsame Beschriftungsaufgabe

Im Erarbeitungsabschnitt steht der Baustein „Bedeutung von SELECT, FROM und WHERE“ mit je einem kurzen Textfeld:

- `SELECT`: eigene Erklärung
- `FROM`: eigene Erklärung
- `WHERE`: eigene Erklärung

Die Präsentation zeigt denselben Aufbau. Der Lehrer trägt dort live Vorschläge beziehungsweise die gemeinsam abgestimmte Formulierung ein. Die Schüler vergleichen und korrigieren ihre Einträge oder lassen fachlich passende eigene Formulierungen stehen. Ihre abgeglichenen Einträge werden in die Sicherung übernommen. Eine automatische Prüfung freier Formulierungen auf Wortgleichheit ist nicht vorgesehen; die Einträge sind keine automatisch geprüften Musterlösungen.

Die Eingaben in Präsentation und Schüleransicht sind getrennt. Der Baustein erfordert weder eine Synchronisation zwischen Geräten noch ein automatisches Überschreiben der Schülerantworten. Den Arbeitsauftrag, die Bearbeitungszeit und die gemeinsame Besprechung zeitlich klar strukturieren.

## Sicherung: vereinbarte Druckfassung

„Sicherung“ bleibt an der bisherigen Stelle neben Unterricht und Theorie, öffnet aber unmittelbar den Druckdialog. Es gibt keine eigene Sicherungsansicht in der normalen Navigation. Die Theorie soll möglichst genau eine DIN-A4-Seite umfassen; insgesamt sind höchstens zwei Seiten erlaubt. Persönliche Ergebnisse sind optional und werden bei didaktischem Nutzen ergänzt. Die Reihenfolge folgt den fachlichen Zusammenhängen und darf vom Unterrichtsverlauf abweichen.

Die Vorderseite enthält:

1. Das vollständige Schaubild Bibliotheksprogramm ↔ Datenbanksystem mit allen Pfeilen, ohne Filteroberfläche. Ein Verbindungspfeil zum Tabellenabschnitt entfällt ebenso wie zusätzliche Definitionstexte. Dieses Modell ist vorgegeben; die zuvor bearbeitete Reihenfolgeaufgabe wird nicht als persönliche Lösung exportiert.
2. Einen Satz zur Speicherung in Tabellen und die Begriffe Datensatz, Attribut und Attributwert. Pfeile markieren unmittelbar eine ganze Zeile, eine Spalte und einen einzelnen Wert in der Buch-Tabelle; zusätzliche Begriffsdefinitionen entfallen.
3. Ausgangstabelle → SQL-Abfrage → Ergebnistabelle als durchgehender vertikaler Ablauf. Das Beispiel wählt Titel und Autor verfügbarer Abenteuerbücher, enthält also AND. Der Ausschnitt umfasst fünf unveränderte Datensätze des vorhandenen Bestands (101–104 und 122) und liefert zwei Ergebniszeilen. Sein Ergebnis wird beim Build aus genau diesem Ausschnitt berechnet. Eingabe und Ausgabe erhalten Pfeilbeschriftungen. Der kurze Absatz zu relationalen Datenbanken erklärt SQL-Abfragen als Funktionen mit einer Tabelle als Eingabe und einer Ergebnistabelle als Ausgabe; der Zusatz „(Funktion)“ am Schaubild entfällt.
4. Die eigenen Beschreibungen zu SELECT, FROM und WHERE aus Aufgabe 3 als dezent eingerahmte Randnotizen links neben der Abfrage, mit Pfeilen auf die jeweiligen SQL-Schlüsselwörter und festen Textflächen. Es findet keine fachliche Prüfung dieser Texte statt; die Schüler korrigieren eigenverantwortlich. Fehlende Einträge erhalten Musterformulierungen. Neue Eingaben sind auf 100 Zeichen je Feld begrenzt; alte längere Eingaben werden nicht still abgeschnitten.

Die Hinweise auf Textwerte und Semikolon entfallen. `SELECT *` entfällt hier vollständig und wird erst in Einheit 2 behandelt. Die logische Abarbeitungsreihenfolge bleibt im Unterricht und in der Theorie.

Die Rückseite zeigt sechs bereits bearbeitete SQL-Übungen: Aufgaben 5, 6, 7, 10, 13 und 14. Sie decken die Auswahl einer oder zweier Spalten, AND und Klammern mit OR/AND ab. Aufträge und Musterlösungen stammen aus derselben YAML-Datei wie die Website. Aktuell erfolgreich geprüfte eigene Abfragen werden übernommen; ungeprüfte, falsche oder seit der Prüfung veränderte Abfragen werden durch Musterlösungen ersetzt. Der Prüfnachweis muss auch zur Datenversion und zu den Aufgabenanforderungen passen. Die Herkunft der jeweiligen Lösung ist knapp beschriftet.

Oben stehen verkleinerte, ausdrücklich gekennzeichnete Ausschnitte aus Buch, Zeitschrift und Raum mit jeweils zwei Datensätzen. Zeitschrift und Raum stehen nebeneinander. Die Aufträge und Lösungen beziehen sich auf die vollständigen Tabellen der Website. Es wird keine neue Übungsdatenbank für den Export eingeführt. Die Druckfassung hat 17 mm Seitenrand und einen festen A4-Satz. Auf beiden Seiten steht rechts in der Kopfzeile „Informatik 9 · Datenbanken“. „Datenbanken“ ist die Kurzform des Lehrplan-Lernbereichs „Grundlagen der Datenmodellierung und relationaler Datenbanksysteme“, nicht der Titel der Einheit. Darunter bleibt jeweils der Blatttitel. In der Fußzeile steht nur „L. Podobnik“, ohne Seitenzahlen und mit dezenter Trennlinie. Die gemeinsamen Gestaltungsregeln stehen in [Sicherungsblätter](../sicherungsblaetter.md). Der Titel lautet auf Blatt, Website und Präsentation „Grundlagen von Datenbanken“; IDs und URLs bleiben stabil. Zu lange eigene Inhalte werden vor dem Drucken gemeldet und nicht abgeschnitten. Nur die Vorderseite lässt sich über die Seitenauswahl des Druckdialogs speichern oder drucken.

## Stand des Theorieentwurfs

Der Text beginnt mit dem Bibliotheksprogramm. Ein kurzer Übergang erläutert, dass wir für das Verständnis des Filters zunächst die Speicherung und gezielte Auswahl der Daten betrachten. Es folgen relationale Datenbanken mit direktem Bezug zu `Buch` und `Zeitschrift` sowie die Tabellenbegriffe. Erst im Abschnitt „Daten gezielt auswählen“ werden Abfrage und Ergebnistabelle über den Funktionsbezug eingeführt. Danach folgen SQL und die Beispiele. Datenbank, DBMS und Datenbanksystem werden am Ende unterschieden. Die Theorie ist ohne Vortrag lesbar und enthält keine zu speichernden Schülerantworten.

Der Einstieg zeigt die Tabelle `Buch` mit 240 erfundenen Datensätzen in einem begrenzten Scrollbereich. Die zweite Tabelle `Zeitschrift` enthält sechs Datensätze und hat keine Verknüpfung zu `Buch`. Die Tabelle Zeitschrift lässt sich im Abschnitt zu relationalen Datenbanken aufklappen. Beide Tabellen gehören zur Beispieldatenbank; alle Abfragen wählen mit `FROM` genau eine davon. Verbundabfragen werden nicht vorweggenommen.

Die ersten sechs Bücher entsprechen dem bisherigen Theorieentwurf. Die Tabellenbegriffe werden an den ersten drei Büchern erklärt. Die Abfragen verwenden kleine Tabellenausschnitte. Die Daten werden aus `data/bibliothek.json` in die HTML-Ausgabe eingesetzt. Für die anschließenden SQL-Übungen erzeugt der Generator daraus zusätzlich eine SQLite-Datei; die theoretischen Demonstrationen bleiben fest definierte Beispiele. Auch die Ausschnitte entstehen aus dieser gemeinsamen Quelle.

Bedienbare Darstellungen:

- Den Bücherkatalog filtern und Spalten einzeln auswählen; die unabhängige Tabelle `Zeitschrift` aufklappen.
- Tabellenbegriffe hervorheben: eine Zeile, die Kategoriespalte oder ein einzelner Attributwert.
- Sechs vorgegebene Abfragen betrachten: alle Buchtitel, Abenteuerbücher, Zeitschriftentitel, Autor und Titel nicht verfügbarer Bücher, Thema und Ausgabe von Novemberheften sowie einen kombinierten Filter. Die Rückkehr zur Leitfrage erfolgt beim Datenbanksystem.
- Ausgangstabelle, SQL-Abfrage und Ergebnis stehen bei allen Beispielen auf breiten Bildschirmen nebeneinander; auf schmalen untereinander. Ein Beispielwechsel verändert diese Anordnung nicht. Breite Ausgangs- und Ergebnistabellen sind innerhalb ihres jeweiligen Bereichs horizontal scrollbar, auch per Tastatur. Bei der SELECT-Prüfung scrollt die Ausgangstabelle automatisch zur aktuell geprüften Spalte.
- Jeder Beispielwechsel beginnt in einer neutralen Übersicht vor `FROM`. Der gemeinsame Button „Nächster Schritt“ neben der Schrittauswahl führt über `FROM` durch die einzelnen Zeilen bei `WHERE` und die einzelnen Ausgangsspalten bei `SELECT`. Erst ein weiterer Klick nach der letzten Spalte zeigt die Ergebnistabelle; danach lässt sich der Ablauf zurücksetzen. Beide Tabellennamen und die Prüfspalte bleiben sichtbar, damit beim Übergang zu `WHERE` keine Tabellenzeile zu verschwinden scheint. Bei `WHERE` steht jeweils genau eine Zeile im Fokus; nur die geprüften Werte werden farbig hervorgehoben. Bereits geprüfte Zeilen tragen ein Prüfergebnis. Die Steuerung erfolgt ausschließlich manuell. Die zusätzliche Überschrift über den Tabellennamen und die Zeilenhinweise unter der Ausgangstabelle entfallen, damit der Tabellenrahmen über alle Schritte gleich groß bleibt. Bei `SELECT` steht jeweils eine Ausgangsspalte im Fokus. Geprüfte Spalten erhalten ein Häkchen oder Kreuz im Spaltenkopf; ausgewählte Spalten bleiben farbig markiert. Der dafür nötige Platz ist von Anfang an reserviert. Die Spalten werden von links nach rechts geprüft; ihre Reihenfolge in der abschließenden Ergebnistabelle folgt der SELECT-Liste. Die jeweilige SQL-Klausel bleibt als Bezug sichtbar, ohne mehrere großflächige Hervorhebungen. Erneutes Anklicken eines gewählten Schritts hebt die Auswahl auf; dasselbe gilt für die Tabellenbegriffe. Die Darstellung zeigt die Bedeutung der Abfrage, keine technischen Verarbeitungsschritte eines konkreten DBMS.

Die Begriffsdefinitionen sind kurz; Wiederholungen und Nebenhinweise wurden entfernt. Die Bedeutung von `SELECT`, `FROM` und `WHERE` steht in einem eigenen hervorgehobenen Baustein. Schreibreihenfolge und logische Abarbeitung (`FROM` → `WHERE` → `SELECT`) werden ausdrücklich unterschieden. Ein dauerhaft sichtbarer Hinweis unter der Beispielauswahl macht deutlich, dass die Darstellung Tabellenausschnitte verwendet. Logische Verknüpfungen erscheinen nur als kurze Erinnerung beim ausgewählten kombinierten Filterbeispiel. Text, Tabellen und Abbildungen nutzen dieselbe äußere Inhaltsbreite.

Diese Darstellungen sind als Ausgangspunkt für die weitere Vorbereitung bestätigt. Die SQL-Beispiele sind fest definiert; eigene Abfragen können im anschließenden Übungsteil der Unterrichtsseite mit SQLite ausgeführt werden. Fertige Manim-Animationen sind noch nicht enthalten.

### Bei der weiteren Ausarbeitung konkretisieren

- Den vorhandenen Bestand für die Unterrichtsseite übernehmen und passende Erarbeitungs- und Übungsaufgaben entwickeln.
- Die neue Drucksicherung nach Erprobung gestalterisch abstimmen.

Weitere Animationen zunächst als Ablauf beschreiben und erst nach Abstimmung mit Präsentation und Erarbeitungsaufgaben fertig produzieren.

Die große Ausgangstabelle und eine vollständige Sammlung aller bearbeiteten Abfragen sind für die kompakte Sicherung nicht erforderlich; dies ist eine Gestaltungsempfehlung. Die frühere Sicherungsseite wurde durch die oben beschriebene Druckfassung ersetzt.

## Erprobungsstand: Unterricht und elf Probefolien

Die neue Unterrichtsseite setzt den Einstieg und den ersten Teil der Erarbeitung um:

1. Bibliothekssituation und bedienbarer Katalog. Filter und angezeigte Spalten frei einstellen und die Wirkung mündlich beschreiben. Die Motivation ist die technische Umsetzung eines Filters, keine Suche von Hand.
2. Gemeinsames SQL-Beispiel ausschließlich auf Folie 6: `SELECT Titel, Autor FROM Buch;`. Drei Datensätze mit BuchID, Titel, Autor und Kategorie dienen als Ausgangstabelle. Die Abfrage steht zunächst allein in der Mitte; ein weiterer Klick schiebt sie nach oben und blendet die Tabelle darunter ein. Danach folgen FROM, die spaltenweise Auswahl und die Ergebnistabelle rechts neben der Ausgangstabelle. Die reine Spaltenauswahl wird unmittelbar im Unterrichtsgespräch behandelt; die entsprechende Aufgabe auf der Website entfällt.
3. Aufgabe 1: Zu einer Abfrage nach Abenteuerbüchern Zeilen sowie `Titel` und `Autor` auswählen. Auch hier stimmen Abfrage und Tabellenausschnitt auf Folie und Unterrichtsseite überein; die Besprechung folgt der eigenen Vorhersage.
4. Aufgabe 2: SELECT, FROM und WHERE durch Ziehen in die logische Abarbeitungsreihenfolge bringen. Die Reihenfolge wird geprüft und lokal gespeichert; Anklicken und Pfeiltasten sind ebenfalls möglich. Folie 8 stellt Schreibweise und logische Abarbeitung gegenüber; die Lösung wird schrittweise aufgedeckt.
5. Aufgabe 3: Die Bedeutung von SELECT, FROM und WHERE in kurzen eigenen Sätzen festhalten und besprechen. Dieselbe zusammenhängende Eingabemaske steht auf Folie 9.
6. Aufgabe 4: Fünf vorgefertigte Aussagen zum Filterablauf ordnen. Die Begriffsfolie „Wer führt die Abfrage aus?“ klärt zuvor Datenbank und DBMS. Die Aussagen liefern die neue Information über die Übersetzung der Filtereinstellungen in SQL; diese muss nicht aus dem bisherigen SQL-Wissen hergeleitet werden. Ziehen, Anklicken, Pfeiltasten, Rückmeldung und Speicherung nutzen denselben Baustein wie Aufgabe 2. Die Abschlussfolie dient anschließend der gemeinsamen Auflösung. Eine zusätzliche Begriffszuordnung entfällt vorerst.
7. Anschließend folgt die ausführbare SQL-Übungsreihe mit zwölf Aufgaben und direkt aufklappbaren Lösungen. Ein gesonderter Zusatzaufgabenblock entfällt.

Die Präsentation beginnt mit einer Titelfolie. Darauf folgen der Einstieg, die eigene Fragefolie, relationale Datenbanken mit den Tabellenbegriffen, Abfragen als Funktionen und SQL, das gemeinsame SQL-Beispiel, die Besprechung der ersten Schüleraufgabe und direkt anschließend der Vergleich von Schreibweise und logischer Abarbeitung FROM → WHERE → SELECT. Danach werden die gemeinsamen Erläuterungen in die drei Felder eingetragen. Vor Aufgabe 4 klärt eine kurze neue Folie die Datenbank als gespeicherte Daten und das DBMS als verwaltende und ausführende Software. Beide Begriffe erscheinen mit je einem knappen Erklärungssatz nacheinander. Die Abschlussfolie löst die Ordnungsaufgabe gemeinsam auf und beantwortet die Leitfrage mit dem Ablauf zwischen Bibliotheksprogramm, DBMS und Datenbank. Der von Anfang an sichtbare gemeinsame Rahmen fasst DBMS und Datenbank als „Datenbanksystem“ zusammen. Ergänzende Hinweise bleiben Teil des Unterrichtsgesprächs. Die SQL-Auswahlaufgaben enthalten keine aufklappbaren Lösungshinweise. Die bisherige Aufgabe 1 zur Begriffszuordnung entfällt vorerst; eine mögliche abschließende Theorieaufgabe wird zuerst besprochen und ist noch nicht beauftragt. Folienpfeile und Pfeiltasten steuern dieselbe umkehrbare Schrittfolge: Einblendungen, Datensatz/Attribut/Attributwert, SQL-Schritte und Folienwechsel. Separate Schrittbuttons entfallen. Zurück nimmt jeweils den letzten Effekt zurück, auch über Foliengrenzen hinweg; beim Tippen in Textfelder bleiben sie Cursortasten. Die Abfragen werden manuell schrittweise gezeigt. Lehrer- und Schülerfelder speichern getrennte Arbeitsstände ausschließlich im aktuellen Browser. Die neuen Eingaben werden noch nicht in die ältere Sicherung übernommen.

Noch abzustimmen: der didaktische Übergang von der Erarbeitung zu den nun ausführbaren SQL-Übungen, die begleitenden Folien zu AND/OR/NOT und Klammern, die neue Sicherung und Exporte. Der nächste Abstimmungspunkt ist die Bedienung der Ergebniswahl und der Wechsel zwischen Folienbeispiel, eigenem Auftrag und Besprechung.

Der Bibliothekskatalog ist ein gemeinsamer Baustein in Unterricht, Theorie und Präsentation. Jede Spalte lässt sich unabhängig ein- und ausblenden; die Filterbedingungen bleiben dabei erhalten. Lehrer- und Schülerauswahl werden getrennt gespeichert. Die Theorie speichert keine Arbeitsstände. Der Katalog filtert derzeit mit JavaScript; das Schaubild beschreibt die vorgesehene Architektur mit einem DBMS, nicht die technische Implementierung der Vorschau.

### Übergang vom Funktionsmodell zum SQL-Beispiel

Folie 5 bleibt bei einer einzigen Darstellung aus Eingabe, Abfrage und Ausgabe. Die ersten drei Klicks blenden diese Blöcke nacheinander ein. Der folgende Klick ersetzt den allgemeinen Eingabeblock durch den Ausschnitt aus Buch; dazu erscheint „In unserem Bibliotheksbeispiel“. Ein weiterer Klick ersetzt den Ausgabeblock durch dieselben drei Bücher mit Titel und Autor. Der nächste Klick zoomt in den unveränderten mittleren Block „Abfrage“ und führt über einen ruhigeren Zoom (1,6 Sekunden) zu Folie 6 mit der zunächst allein stehenden SQL-Abfrage. Alle Ersetzungen und der Folienübergang sind umkehrbar.

Nach dem gemeinsamen Beispiel bearbeiten die Schüler Aufgabe 1 „Zeilen und Spalten auswählen“ auf der Website. Die Folien heißen „Eine SQL-Abfrage“ mit dem Untertitel „Gemeinsames Beispiel“ und „Zeilen und Spalten auswählen“ mit „Aufgabe 1“. Auch Aufgaben 2 und 3 werden im Folienkopf zugeordnet. Die bisherigen Links unter diesen beiden Folien entfallen. Folie 7 zeigt dieselbe Abfrage und denselben Ausschnitt wie Aufgabe 1 zunächst ohne Lösung; erst beim weiteren Schalten werden FROM, die Zeilenprüfung, die Spaltenwahl und das Ergebnis sichtbar. Direkt danach folgt Aufgabe 2 zur logischen Reihenfolge. Die Beschriftungsaufgabe ist nun Aufgabe 3; ihre Felder bilden eine gemeinsame Fläche mit fest zugeordneten SQL-Bestandteilen. Die IDs und gespeicherten Antworten der bisherigen Aufgaben bleiben erhalten. Die zweite SQL-Übung wählt Titel und Thema aller Zeitschriften; der frühere Zusatzaufgabenblock entfällt.

Im Unterrichtseinstieg steht keine zusätzliche Filterfrage; diese bleibt Gesprächsimpuls auf der Präsentation. Im Theorieteil formuliert eine kurze Hervorhebung nach dem Katalog das Ziel, die Funktionsweise des Filters zu verstehen. Die zusätzliche Gesamtergebnistabelle unter dem kombinierten SQL-Beispiel entfällt. In der Abschnittsnavigation heißen die regulären Aufgaben nur „Aufgabe 1“, „Aufgabe 2“ usw. Die normale Speicherbestätigung wird nicht angezeigt; die Speicherung selbst bleibt erhalten.

Auf Folie 8 stehen nur Schreibweise und logische Reihenfolge, noch keine Erklärungen zu FROM, WHERE und SELECT. Diese formulieren die Schüler erst in Aufgabe 3. Die Begriffsfolie definiert die Datenbank knapp als „Die gespeicherten, zusammengehörigen Daten.“ Die letzte Folie heißt „Wie funktioniert also dieser Filter?“ und zeigt Bibliotheksprogramm, DBMS, Datenbank und den gemeinsamen Rahmen „Datenbanksystem“ von Anfang an. Sechs umkehrbare Schritte ergänzen nacheinander: Filter → SQL, Übermittlung der SQL-Abfrage, Verbindung zwischen DBMS und Datenbank, Abfrageausführung, Rückgabe der Ergebnistabelle und Anzeige im Bibliotheksprogramm. Die fünf Vorgänge erscheinen damit in derselben Reihenfolge wie in Aufgabe 4; der Untertitel der Abschlussfolie stellt den Aufgabenbezug her. Das Modell bleibt dabei an derselben Position mittig unter der Überschrift.


## SQL-Übungsphase

Nach den vier Erarbeitungsaufgaben folgen zwölf ausführbare SQL-Aufgaben (5–16): zwei einfache Abfragen, sechs mit logischen Verknüpfungen und vier mit Klammern. Die zweite SQL-Aufgabe festigt die Auswahl zweier ausdrücklich benannter Spalten (Titel und Thema der Zeitschriften). Die früheren drei Zusatzaufgaben entfallen. Jede SQL-Übung bietet stattdessen eine frei aufklappbare Lösung direkt unter den Bedienelementen.

Zur Bibliothek kommen drei unabhängige Tabellen aus dem Schulkontext: Raum (24 Datensätze), AG (18) und Geraet (32). Die Aufträge wechseln zwischen diesen Tabellen, Buch und Zeitschrift. Jede Abfrage verwendet genau eine Tabelle in FROM. Zahlen wie Sitzplätze, Jahrgänge und Anschaffungsjahre sind in SQLite tatsächlich numerisch gespeichert. Die Daten enthalten passende und unpassende Grenzfälle, damit fehlende Klammern, vertauschte Verknüpfungen und falsche Grenzen erkennbar werden.

Die kompakte Aufgabenauswahl zeigt jeweils einen vollständigen Auftrag nach dem Muster „Gib eine SQL-Abfrage an, die … ermittelt“, eine geöffnete Vorschau mit drei Datensätzen, einen SQL-Editor mit dezenter Syntaxhervorhebung und die Ergebnistabelle. Tabellenschemata bleiben Stoff für spätere Stunden und werden hier nicht angezeigt. Ausführen und Prüfen sind getrennte Aktionen. Geprüft wird das Ergebnis, nicht eine bestimmte Schreibweise der Musterlösung; nur explizite Aufträge wie „Verwende NOT“ werden zusätzlich auf den genannten Bestandteil geprüft. Eingaben und Korrekt-Markierungen im Aufgabenmenü bleiben beim Wechsel und nach dem Neuladen im lokalen Schülerarbeitsstand erhalten. Bei einer geänderten Eingabe oder geänderten Prüfdaten wird die Markierung ungültig. Das bloße Öffnen einer Lösung setzt keinen Haken.
