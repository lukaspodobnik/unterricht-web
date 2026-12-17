# Wiederholung: Klassen und Objekte

**Freigegeben am 17. Dezember 2026** ist Unterrichtsaufgabe 1. Die Theorie ist seit 15. Dezember bis auf die nachträglich ergänzten Sichtbarkeiten freigegeben. Die Reihenfolge der Aufgaben 2 bis 4, die Präsentation, die Sicherung und die Testklassen stehen zur Durchsicht. Die 15 Übungen bleiben inhaltlich bestehen. Eine abschließende Freigabe steht aus.

## Bestätigter Rahmen

- Zweiter Wiederholungsblock nach „Variablen und Kontrollstrukturen“; zusammen flexibel vier bis sechs Schulstunden.
- Niedrig ansetzen: Klassen nach gegebenem Klassendiagramm umsetzen, Methoden definieren, Objekte erzeugen und verwenden. Vererbung folgt später.
- Zuerst die Theorie ausarbeiten, danach gemeinsam die Unterrichtsseiten. Theorie dient dem eigenständigen Nachlesen, nicht als Voraussetzung für den geführten Unterricht.
- Stil des ersten Blocks übernehmen: kurze Erklärungen, gezielte Stichpunkte, Code links, dazu passende Darstellung rechts, Syntaxfarben und bekannte Schrittsteuerung. Keine zusätzlichen Syntax-Merkkästen.
- Eckige Klassenkarten kennzeichnen öffentliche Einträge mit `+` und private mit `−`. Die Prüfung akzeptiert auch das Tastaturminus `-`. Abgerundete Objektkarten zeigen Werte ohne Sichtbarkeitszeichen.

## Theorie

Der Lichtshow-Kontext wird fortgeführt. Eine kleine Klasse `Scheinwerfer` besitzt das Attribut `helligkeit`, einen Konstruktor mit Startwert sowie die Methoden `heller(int schritt)` und `gibHelligkeit()`.

1. **Klassen und Objekte:** Attribut, Methode und Zustand; ein Klassendiagramm neben zwei Objektdiagrammen mit unterschiedlichen Werten.
2. **Eine Klasse definieren:** vollständiger Quelltext neben knappen Erläuterungen zu Attribut, Konstruktor, Parameter und Rückgabewert. `private` und `public` nur im Zusammenhang mit dem Zugriff auf den Objektzustand. Die inzwischen interaktiv ergänzte Darstellung ist unten gesondert dokumentiert.
3. **Objekte erzeugen und verwenden:** zwei Objekte erzeugen, getrennt verändern, Rückgabewert speichern und ausgeben. Die vorhandene Ablaufdarstellung zeigt nach jedem vollständigen Hauptprogrammschritt die Objektzustände, die Variable `aktuell` und die Ausgabe. Sie steigt nicht in Methoden ein.
Der bisherige vierte Abschnitt **Parameter und lokale Variablen** wurde auf ausdrücklichen Nutzerwunsch in die interaktive Klassendefinition integriert (siehe unten). Die zusätzliche lokale Variable `neuerWert` im Methodenrumpf macht die Unterscheidung sichtbar; fachlich ließe sich die Berechnung auch direkt dem Attribut zuweisen.

Die Helligkeitswerte der Beispiele bleiben im Bereich 0 bis 100. Eine Werteprüfung ist in dieser kleinen Wiederholungsklasse noch nicht eingebaut. Keine Objektbeziehungen, Arrays oder Vererbung ergänzen.

## Interaktive Erklärungen

- Auswahl zwischen Klasse, Attribut, Konstruktor und Methoden. Jeweils nur die zugehörige Erklärung anzeigen und die passenden Zeilen im festen Beispiel hervorheben.
- Unter „Methoden“ zusätzlich Sichtbarkeit, Rückgabetyp, Name, Parameterliste, Methodenrumpf und `return` auswählen. Die Auswahl markiert die entsprechenden Bestandteile beider Methoden; andere Erklärungen verschwinden.
- Fachlich zwischen Methodenkopf und Signatur unterscheiden: In diesen Beispielen bilden Name und Parametertypen die Signatur. Sichtbarkeit und Rückgabetyp sind weitere Bestandteile des Methodenkopfs.
- Methodendetails im Abschnitt „Eine Klasse definieren“ integrieren; keine neue Hauptsektion. Bestehenden Java-Code beibehalten.
- Kleine inhaltsgesteuerte Komponente in `web/js/code-explorer.js` und `web/css/code-explorer.css`. Inhalte und Markierungsziele stehen in der Theoriequelle. Native Schaltflächen und Auswahlfeld für Tastatur und Touch; ohne JavaScript bleiben sämtliche Erklärungen lesbar.
- Browserprüfung bei 1280 und 820 Pixel Breite: genau eine Erklärung sichtbar, alle zehn Auswahlen mit passenden Markierungen, Methodendetails beim Wechsel zu anderen Bestandteilen verborgen, kein seitlicher Seitenüberlauf. Code und Erklärung stehen bei beiden geprüften Breiten nebeneinander; die Codeposition bleibt beim Wechsel stabil. Bei schmaleren Inhaltsbreiten werden sie untereinander angeordnet. Tastaturaktivierung geprüft, keine Browserfehler. Generatorlauf, JavaScript-Syntaxprüfung sowie vier bestehende Tests für Syntaxfarben und Objektablauf erfolgreich.

### Variablenvergleich

- Die gewählte Variante 2 integriert den Vergleich in dieselbe Darstellung: zusätzliche Auswahl „Variablen vergleichen“, rechts eine kompakte Tabelle mit `helligkeit` (Attribut), `schritt` (Parameter) und `neuerWert` (lokale Variable).
- Ein Klick auf eine Tabellenzeile hebt Deklaration und Verwendungen genau dieser Variable im links sichtbaren Klassenquelltext hervor. Die Variable ist auch über eine native Schaltfläche per Tastatur auswählbar. Die anderen Themen und das Auswahlfeld für Methodendetails sind während des Vergleichs ausgeblendet.
- Die Tabelle konzentriert sich auf Zugehörigkeit, Entstehung und Dauer. Parameter und lokale Variable gehören zum jeweiligen Aufruf; der Attributwert bleibt am Objekt erhalten. Die drei Vergleichszeilen bleiben gemeinsam sichtbar.
- Der bisherige eigenständige Abschnitt „Parameter und lokale Variablen“ und sein Navigationseintrag entfallen. Kein zusätzlicher Code und keine Erweiterung der Ablaufanimation.
- Prüfung: alle drei Zeilen auswählen, auch über die Textzelle und per Tastatur; jeweils genau die Vorkommen der gewählten Variable markiert. Wechsel zu den Methodendetails entfernt die Vergleichsansicht und ihre Markierungen. Darstellung bei 1280 und 820 Pixel Breite nebeneinander, ohne seitlichen Seiten- oder Codeüberlauf. Generatorlauf, JavaScript-Syntaxprüfung und vier bestehende Tests für Syntaxfarben und Objektablauf erfolgreich.

## Angestrebte Ergebnisse – Entwurf

- Klasse, Objekt, Attribut, Methode und Zustand an einem kleinen Modell unterscheiden.
- Aus Java-Code eine Klassenkarte erstellen und umgekehrt eine Klasse mit Konstruktor und Methoden nach Klassenkarte implementieren.
- Mehrere Objekte erzeugen und die Wirkung von Methodenaufrufen mit Parametern beziehungsweise Rückgabewerten nachvollziehen; Attribute von lokalen Variablen unterscheiden.

Diese Punkte beschreiben den Block insgesamt. Der folgende Unterrichtsentwurf konkretisiert sie; die zeitliche Verteilung bleibt flexibel.

## Technischer Stand

- Quelle: `content/informatik/10/theorie/klassen-objekte.html`.
- Die bestehende OOP-Ablaufsteuerung wird wiederverwendet; Attributwerte erscheinen zusätzlich in Objektdiagrammen. Feste Autorenbeispiele, kein Java-Interpreter und kein bearbeitbarer Schülercode.
- Klassendefinition und Hauptprogramm zusammen in der [leeren Online-IDE auf learnj.de](https://learnj.de/doku.php?id=leere_ide:start) ausgeführt: keine Compilerfehler, erwartete Ausgabe `35`.
- Anweisungen außerhalb einer Klasse sind eine unterstützte Vereinfachung der Online-IDE, siehe [Dokumentation zum Hauptprogramm](https://learnj.de/doku.php?id=unterschiede_zu_java:start#hauptprogramm). Die Theorie folgt damit der Darstellung des ersten Blocks.
- Automatisierte Ablaufprüfung: getrennte Objektzustände, Entstehung beim jeweiligen Konstruktoraufruf, unveränderte frühere Schritte, Rückgabe und Ausgabe.
- Browserprüfung: Zugang über Kursübersicht und Unterrichtsreiter, Syntaxfarben, Vorwärts-/Rückwärtsschritte und Zurücksetzen; Darstellung bei 1280 und 820 Pixel Breite ohne seitlichen Seitenüberlauf. In der Tabletansicht stehen Code und Begleitdarstellung untereinander. Die neun Tests für Ablaufdarstellung und Syntaxfarben bestehen.

## [Unterrichtsentwurf](../../content/informatik/10/programmierung/klassen-objekte.html) und [Präsentation](../../content/informatik/10/programmierung/klassen-objekte/praesentation.html)

Vorschlag für etwa drei Schulstunden. In der ersten Stunde Klasse und Objekte unterscheiden und aus Java eine Klassenkarte ableiten. In der zweiten Stunde die Gegenrichtung an der Nebelmaschine umsetzen. In der dritten Stunde zwei Methoden am Scheinwerfer implementieren und testen.

| Aufgabe | Arbeit der Schüler | Beispiel auf der Folie und gemeinsame Besprechung |
| --- | --- | --- |
| 1 · Klasse und Objekte | Für vier Änderungen zwischen Klassenerweiterung, Objekterzeugung und Zustandsänderung wählen. | Zwei Lautsprecher mit unterschiedlicher Lautstärke vergleichen und die Klassenkarte einblenden. Anschließend besprechen, warum auch eine Änderung an beiden Geräten nur deren Zustand betreffen kann. |
| 2 · Java → Klassenkarte | Zum Blitzlicht mit Blitzrate und Betriebszustand die Klassenkarte erstellen und prüfen. Attribut, Parameter und lokale Variable unterscheiden. | Am Taktgeber Klassenname, Attribut und Methode einzeln übertragen. Die lokale Variable `neu` vom Parameter `schritt` unterscheiden. Nach der Bearbeitung klären, warum `anzahl` entfällt. |
| 3 · Klassenkarte → Java | Die Nebelmaschine mit Füllstand, Verbrauch und drei Methoden implementieren. Zwei Sprühvorgänge an nur einem von zwei Objekten testen. | Beim Vorhang Klassenrahmen, Attribut, Konstruktor mit Aufruf, Methodenkopf und Rumpf aufbauen. Abschließend einen Schülerentwurf mit beiden Maschinen ausführen und die getrennten Zustände besprechen. |
| 4 · Methoden definieren | In zwei unabhängigen Programmen ein Maximum zurückgeben und die Helligkeit beim Aufblenden auf 100 begrenzen. | Den linken Lautsprecher aus dem Einstieg erneut aufgreifen. Bei 4a) den Rückgabewert bestimmen, bei 4b) die Zustandsänderung verfolgen. |

Die sieben Folien vom 17. Dezember stehen zur Durchsicht. Die Einstiegsfrage gehört zum ersten Kartenvergleich. Die fünf Aufgabenhinweise erscheinen jeweils nach dem Beispiel und verlinken direkt zur Bearbeitung. Vor- und Rückwärtsschritte sowie den Wechsel zur Übung bei 1280 × 720 und 820 × 1080 geprüft.

Kommentierte Vorlagen öffnen sich direkt in der IDE auf voller Breite. Die Umstellung vom 17. Dezember erhält alle Sprungziele, Aufgaben- und Arbeitsbereichs-IDs. Eingaben aus der früheren Ausgabeaufgabe bleiben getrennt von den beiden Methodenaufträgen.

## [Übung](../../content/informatik/10/programmierung/klassen-objekte/uebung.html)

Pro Stufe fünf Aufgaben mit gemeinsamer Aufgabenauswahl und aufklappbaren Lösungen. Je nach Übungsbedarf auswählen.

- **Stufe I** umfasst Objektzustände, Variablenrollen, Methodenköpfe, die Mikrofonkarte und eine erste Methode im Zähler.
- **Stufe II** führt von zwei Fehlerkorrekturen über getrennte Zähler und eine boolesche Rückgabe zur Klasse `Tarif` mit einem Preis vom Typ `double`.
- **Stufe III** verbindet Grenzen, Textausgabe, private Methoden in der Lichtpultkarte, eine Zählschleife und die Reservierung von Plätzen mit Zustandsänderung und Rückgabe.

Die ersten drei Aufgaben und beide Klassenkarten bieten direkte Rückmeldung. In den zehn Programmieraufgaben testen die Schüler ihre Programme selbst. Die Karten zu `Tarif` und `Saal` stehen mit den Teilaufträgen über dem Editor auf voller Breite.

Die neun bisherigen Aufgaben und vier IDE-Arbeitsbereiche behalten ihre IDs. Frühere Freitextantworten bleiben im Arbeitsstand unter ihren alten Schlüsseln erhalten und erscheinen in den neuen Feldern nicht. Die bisherigen Vorlagen können bei lokal gespeicherten Programmen abweichen.

Geprüft am 17. Dezember im Browser mit PC- und Tabletbreite, einschließlich Aufgabenauswahl, Direktlink, Eingabeprüfung und Öffnen der zehn IDE-Vorlagen. Die zehn Musterlösungen und vier zusätzliche Grenzfälle liefen lokal mit Java und angepasstem Hauptprogramm.

## [Sicherung](../../content/informatik/10/programmierung/klassen-objekte/sicherung.html)

Entwurf vom 17. Dezember zur Durchsicht. Zwei A4-Seiten lassen Platz für die vollständige Java-Klasse und einen zusammenhängenden Methodenaufruf. Die erste Seite verbindet Klassen- und Objektkarten, Klassendefinition und Konstruktor. Auf Seite 2 zeigen die Methodenköpfe und eine gekürzte Wertetabelle Signatur, Zustandsänderung und Rückgabe. Feste Beispiele ohne eigene Eingaben. Druck-PDF mit zwei A4-Seiten und getrennten Kopf- und Fußzeilen geprüft.

## [Testklassen](../../templates/components/oop-objects-tests.html)

Seit 17. Dezember können die Schüler im [Testrunner](https://www.learnj.de/doku.php?id=api:documentation:junit:start) die schreibgeschützte Datei `Tests.java` manuell ausführen. Die Aufträge nennen den Testrunner. Die Prüfung umfasst das Verhalten der vorgegebenen Methoden, keine Bewertung von Quelltext oder Hauptprogramm.

- Unterricht 4a) prüft Maximum, Gleichheit und unveränderte Helligkeit. Bei 3 und 4b) fehlen die selbst zu definierenden Methoden in der Vorlage.
- Übungen 5, 6, 7, 11, 12 und 14 prüfen Zähler, Konstruktor, Getter, Untergrenze, Meldung und Schrittzahl. Bei 8 schreiben die Schüler nur das Hauptprogramm. Bei 9, 10 und 15 definieren sie die fehlenden Methoden selbst.

Alle 13 Startprogramme kompilierten in der eingebetteten IDE. Die sieben Testklassen starteten nur auf Anforderung. Die unfertigen Vorlagen ergaben passende Fehlermeldungen, die korrekten Lösungen bestanden alle 20 Tests. Schreibschutz und unangetastete Programmvorlagen geprüft.

## Als Nächstes

Die Veröffentlichung nach den Änderungen ist beauftragt und erfolgt im Hauptchat. Die inhaltliche Durchsicht bleibt offen. Für die IDE gelten die [bekannten technischen Grenzen](oop-wiederholung-variablen-kontrollstrukturen.md) zu Worker, Gerätewechsel und Dateiübertragung.
