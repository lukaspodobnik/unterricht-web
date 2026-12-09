# Wiederholung: Klassen und Objekte

Stand: 8. Dezember 2026. **Theorie bestätigt.** Der Nutzer hat die aktuelle Fassung ohne Änderungswünsche angenommen. Gliederung, Beispiele und Darstellung dienen damit als Grundlage für die weitere Vorbereitung.

## Bestätigter Rahmen

- Zweiter Wiederholungsblock nach „Variablen und Kontrollstrukturen“; zusammen flexibel vier bis sechs Schulstunden.
- Niedrig ansetzen: Klassen nach gegebenem Klassendiagramm umsetzen, Methoden definieren, Objekte erzeugen und verwenden. Vererbung folgt später.
- Zuerst die Theorie ausarbeiten, danach gemeinsam die Unterrichtsseiten. Theorie dient dem eigenständigen Nachlesen, nicht als Voraussetzung für den geführten Unterricht.
- Stil des ersten Blocks übernehmen: kurze Erklärungen, gezielte Stichpunkte, Code links, dazu passende Darstellung rechts, Syntaxfarben und bekannte Schrittsteuerung. Keine zusätzlichen Syntax-Merkkästen.
- Klassenkarten eckig, Objektkarten mit runden Ecken darstellen; dies gilt auch für die Objektzustände in der Ablaufdarstellung.
- Unterricht und Sicherung bleiben vorerst inhaltlich leer. Keine Änderungen am Generator oder an der gemeinsamen Seitenhülle.

## Bestätigte Theorie

Der Lichtshow-Kontext wird fortgeführt. Eine kleine Klasse `Scheinwerfer` besitzt das Attribut `helligkeit`, einen Konstruktor mit Startwert sowie die Methoden `heller(int schritt)` und `gibHelligkeit()`.

1. **Klassen und Objekte:** Attribut, Methode und Zustand; ein Klassendiagramm neben zwei Objektdiagrammen mit unterschiedlichen Werten.
2. **Eine Klasse definieren:** vollständiger Quelltext neben knappen Erläuterungen zu Attribut, Konstruktor, Parameter und Rückgabewert. `private` und `public` nur im Zusammenhang mit dem Zugriff auf den Objektzustand.
3. **Objekte erzeugen und verwenden:** zwei Objekte erzeugen, getrennt verändern, Rückgabewert speichern und ausgeben. Die vorhandene Ablaufdarstellung zeigt nach jedem vollständigen Hauptprogrammschritt die Objektzustände, die Variable `aktuell` und die Ausgabe. Sie steigt nicht in Methoden ein.
4. **Parameter und lokale Variablen:** `helligkeit`, `schritt` und `neuerWert` in einer kurzen Tabelle vergleichen. Die zusätzliche lokale Variable im Methodenrumpf macht diese Unterscheidung sichtbar; fachlich ließe sich die Berechnung auch direkt dem Attribut zuweisen.

Die Helligkeitswerte der Beispiele bleiben im Bereich 0 bis 100. Eine Werteprüfung ist in dieser kleinen Wiederholungsklasse noch nicht eingebaut. Keine Objektbeziehungen, Arrays oder Vererbung ergänzen.

## Angestrebte Ergebnisse – Entwurf

- Klasse, Objekt, Attribut, Methode und Zustand an einem kleinen Modell unterscheiden.
- Eine einfache Klasse mit Konstruktor und Methoden nach Vorgabe implementieren.
- Mehrere Objekte erzeugen und die Wirkung von Methodenaufrufen mit Parametern beziehungsweise Rückgabewerten nachvollziehen; Attribute von lokalen Variablen unterscheiden.

Diese Punkte beschreiben den Block insgesamt; eine Verteilung auf einzelne Schulstunden und konkrete Aufgaben folgt bei der Unterrichtsplanung.

## Technischer Stand

- Quelle: `content/informatik/10/theorie/klassen-objekte.html`.
- Die bestehende OOP-Ablaufsteuerung wird wiederverwendet; Attributwerte erscheinen zusätzlich in Objektdiagrammen. Feste Autorenbeispiele, kein Java-Interpreter und kein bearbeitbarer Schülercode.
- Klassendefinition und Hauptprogramm zusammen in der [leeren Online-IDE auf learnj.de](https://learnj.de/doku.php?id=leere_ide:start) ausgeführt: keine Compilerfehler, erwartete Ausgabe `35`.
- Anweisungen außerhalb einer Klasse sind eine unterstützte Vereinfachung der Online-IDE, siehe [Dokumentation zum Hauptprogramm](https://learnj.de/doku.php?id=unterschiede_zu_java:start#hauptprogramm). Die Theorie folgt damit der Darstellung des ersten Blocks.
- Automatisierte Ablaufprüfung: getrennte Objektzustände, Entstehung beim jeweiligen Konstruktoraufruf, unveränderte frühere Schritte, Rückgabe und Ausgabe.
- Browserprüfung: Zugang über Kursübersicht und Unterrichtsreiter, Syntaxfarben, Vorwärts-/Rückwärtsschritte und Zurücksetzen; Darstellung bei 1280 und 820 Pixel Breite ohne seitlichen Seitenüberlauf. In der Tabletansicht stehen Code und Begleitdarstellung untereinander. Die neun Tests für Ablaufdarstellung und Syntaxfarben bestehen.

## Als Nächstes

Als Nächstes den bereits angelegten Unterrichtsentwurf zu „Variablen und Kontrollstrukturen“ gemeinsam sichten. Für „Klassen und Objekte“ anschließend Unterrichtsaufgaben, Präsentation und Sicherung auf Grundlage der bestätigten Theorie ausarbeiten; derzeit sind diese Inhalte noch nicht ausgearbeitet.
