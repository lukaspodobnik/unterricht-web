# Wiederholung: Klassen und Objekte

**Zur Durchsicht am 16. Dezember 2026** sind die neue Auswahlaufgabe, die erweiterten Aufgaben 3 und 4, der direkte Editorzugang und die Sichtbarkeiten auf den Klassenkarten in Theorie, Unterricht und Übung. Die Freigabe der übrigen Theorie vom 15. Dezember bleibt bestehen. Aufgabe 2 behält ihren Methodenschwerpunkt.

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

## [Unterrichtsentwurf](../../content/informatik/10/programmierung/klassen-objekte.html) und spätere Folien

Vorschlag für etwa drei Schulstunden. In der ersten Stunde Aufgaben 1 und 2 beginnen, in der zweiten die eigenen Aufrufe besprechen und Aufgabe 3 bearbeiten. Die dritte Stunde möglichst für Aufgabe 4 und den gemeinsamen Test freihalten.

| Aufgabe | Arbeit der Schüler | Impuls und gemeinsame Besprechung auf den späteren Folien |
| --- | --- | --- |
| 1 · Klasse und Objekte | Für vier Änderungen zwischen Klassenerweiterung, Objekterzeugung und Zustandsänderung wählen. | Zwei baugleiche Geräte zeigen. Anschließend besprechen, warum auch eine Änderung an beiden Geräten nur deren Zustand betreffen kann. |
| 2 · Methoden aufrufen | Aufrufe den Methodenköpfen zuordnen, Werte vorhersagen und das Hauptprogramm selbst erweitern. | Einen anderen Aufruf bis zur Rückgabe verfolgen. Nach 2a) Parameter und Wirkung klären. Nach 2b) und 2c) den gespeicherten Wert mit dem aktuellen Zustand vergleichen. |
| 3 · Java → Klassenkarte | Zum Blitzlicht mit Blitzrate und Betriebszustand die Klassenkarte erstellen und prüfen. Attribut, Parameter und lokale Variable unterscheiden. | Eine Methode aus einem anderen Beispiel in Kartenschreibweise übertragen. Nach der Bearbeitung klären, warum `anzahl` entfällt. |
| 4 · Klassenkarte → Java | Die Nebelmaschine mit Füllstand, Verbrauch und drei Methoden implementieren. Zwei Sprühvorgänge an nur einem von zwei Objekten testen. | Den Konstruktor an einem anderen Gerät in Erinnerung rufen. Abschließend einen Schülerentwurf mit beiden Maschinen ausführen und die getrennten Zustände besprechen. |

Die Folien sind noch offen. Arbeitsphasen nach dem jeweiligen Beispiel einblenden. Der Lesecode in Aufgabe 2 bleibt sichtbar. Kommentierte Vorlagen öffnen sich direkt in der IDE auf voller Breite. Bestehende Arbeitsbereiche bleiben erhalten und können daher frühere Kommentare enthalten. Für die Auswahl in Aufgabe 1 gelten neue Schlüssel.

## Als Nächstes

Die Änderungen gemeinsam sichten, dann die Übung mit neun Aufgaben abstimmen. Präsentation und Sicherung ausarbeiten. Programmtests mit vorgegebenen Unit-Tests bleiben eine offene Möglichkeit. Für die IDE gelten die [bekannten technischen Grenzen](oop-wiederholung-variablen-kontrollstrukturen.md) zu Worker, Gerätewechsel und Dateiübertragung.
