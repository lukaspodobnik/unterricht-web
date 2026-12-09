# Wiederholung: Klassen und Objekte

Stand: 9. Dezember 2026. **Theorie bestätigt.** Der Nutzer hat die aktuelle Fassung ohne Änderungswünsche angenommen. Gliederung, Beispiele und Darstellung dienen damit als Grundlage für die weitere Vorbereitung.

## Bestätigter Rahmen

- Zweiter Wiederholungsblock nach „Variablen und Kontrollstrukturen“; zusammen flexibel vier bis sechs Schulstunden.
- Niedrig ansetzen: Klassen nach gegebenem Klassendiagramm umsetzen, Methoden definieren, Objekte erzeugen und verwenden. Vererbung folgt später.
- Zuerst die Theorie ausarbeiten, danach gemeinsam die Unterrichtsseiten. Theorie dient dem eigenständigen Nachlesen, nicht als Voraussetzung für den geführten Unterricht.
- Stil des ersten Blocks übernehmen: kurze Erklärungen, gezielte Stichpunkte, Code links, dazu passende Darstellung rechts, Syntaxfarben und bekannte Schrittsteuerung. Keine zusätzlichen Syntax-Merkkästen.
- Klassenkarten eckig, Objektkarten mit runden Ecken darstellen; dies gilt auch für die Objektzustände in der Ablaufdarstellung.
- Unterricht am 9. Dezember als Entwurf ausgearbeitet; Sicherung weiterhin inhaltlich leer. Keine Änderungen am Generator oder an der gemeinsamen Seitenhülle.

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

Diese Punkte beschreiben den Block insgesamt. Der folgende Unterrichtsentwurf konkretisiert sie; die zeitliche Verteilung bleibt flexibel.

## Technischer Stand

- Quelle: `content/informatik/10/theorie/klassen-objekte.html`.
- Die bestehende OOP-Ablaufsteuerung wird wiederverwendet; Attributwerte erscheinen zusätzlich in Objektdiagrammen. Feste Autorenbeispiele, kein Java-Interpreter und kein bearbeitbarer Schülercode.
- Klassendefinition und Hauptprogramm zusammen in der [leeren Online-IDE auf learnj.de](https://learnj.de/doku.php?id=leere_ide:start) ausgeführt: keine Compilerfehler, erwartete Ausgabe `35`.
- Anweisungen außerhalb einer Klasse sind eine unterstützte Vereinfachung der Online-IDE, siehe [Dokumentation zum Hauptprogramm](https://learnj.de/doku.php?id=unterschiede_zu_java:start#hauptprogramm). Die Theorie folgt damit der Darstellung des ersten Blocks.
- Automatisierte Ablaufprüfung: getrennte Objektzustände, Entstehung beim jeweiligen Konstruktoraufruf, unveränderte frühere Schritte, Rückgabe und Ausgabe.
- Browserprüfung: Zugang über Kursübersicht und Unterrichtsreiter, Syntaxfarben, Vorwärts-/Rückwärtsschritte und Zurücksetzen; Darstellung bei 1280 und 820 Pixel Breite ohne seitlichen Seitenüberlauf. In der Tabletansicht stehen Code und Begleitdarstellung untereinander. Die neun Tests für Ablaufdarstellung und Syntaxfarben bestehen.

## Unterrichtsentwurf vom 9. Dezember 2026

**Noch nicht didaktisch bestätigt.** Quelle: `content/informatik/10/programmierung/klassen-objekte.html`.

| Aufgabe | Tätigkeit und Anforderung |
| --- | --- |
| 1 · Klasse und Objekte unterscheiden | Klassen- und Objektkarten lesen, Attribut und Methoden benennen, eine Zustandsänderung an nur einem Objekt vorhersagen. |
| 2 · Objekte erzeugen und verändern | Eine vollständig vorgegebene Klasse verwenden; Ausgaben vorhersagen, zweites Objekt verändern, drittes Objekt erzeugen. |
| 3 · Eine Klasse vervollständigen | Nach Klassenkarte Attribut, Konstruktorzuweisung, Methodenrumpf und Rückgabe in einem vorgegebenen Gerüst ergänzen. |
| 4 · Eine eigene Methode ergänzen | `dunkler(int schritt)` mit einer lokalen Variable selbst definieren und durch zwei Aufrufe prüfen. |
| 5 · Attribut, Parameter und lokale Variable | Begriffe und Werte zuordnen, Gültigkeit erklären, Parameter in Definition und Rumpf umbenennen und unveränderte Aufrufe prüfen. |
| 6 · Eine weitere Klasse umsetzen | Die ähnlich aufgebaute Klasse `Nebelmaschine` nach Klassenkarte umsetzen und zwei unabhängige Objekte verwenden. |

Zusatzaufgaben stehen gesammelt am Ende: eine Methode mit booleschem Rückgabewert sowie das Begrenzen der Helligkeit auf mindestens 0. Beide bieten eine Vorlage und eine unmittelbar aufklappbare Musterlösung. Keine Arrays, Objektbeziehungen, Vererbung oder Datenbankanbindung.

Alle Programmieraufgaben beginnen unabhängig mit einem eigenen Stand. Die vollständige Vorlage ist aufklappbar, der eingebettete Editor direkt erreichbar. Wiederkehrende Klassenteile stehen einmal unter `templates/components/oop-objects-code.html`. Klassen- und Objektkarten verwenden die gemeinsamen Komponenten und `model-cards.css`.

Als Orientierung: Aufgabe 1–2, 3–4 und 5–6 jeweils etwa eine Schulstunde mit Besprechung. Kein fester Zeittakt; bei schwachem Vorwissen insbesondere für die eigene Klassendefinition mehr Unterstützung und Zeit einplanen. Die Zusatzaufgaben sind keine Voraussetzung für den Übergang zum Lerntrainer. Theorie muss für die reguläre Bearbeitung nicht vorher gelesen werden.

### Prüfung und technische Grenzen

- Alle sieben Musterprogramme zu den Programmieraufgaben und Zusatzaufgaben gemeinsam in der tatsächlich eingebetteten Online-IDE kompiliert und ausgeführt. Klassen- und Objektnamen wurden für diesen Test voneinander getrennt. Erwartete Ausgaben: `35, 80, 85, 50`; `30, 40`; `20, 5`; `20, 10`; `65, 50`; `true, true, false`; `0, 20`. Keine Compilerfehler.
- Das Ausgangsprogramm von Aufgabe 2 liefert `35, 80`. Nach dem Lösungstest wurde es wiederhergestellt und nach Neuladen nochmals ausgeführt. Testnotizen wurden ebenfalls entfernt.
- Speicherung einer Textantwort und ihre Wiederherstellung nach Neuladen geprüft. Browseransicht bei 1280 und 820 Pixel Breite geprüft; kein seitlicher Seitenüberlauf. Einstieg über Kursübersicht und die Aufgabennavigation geprüft.
- Die IDE-Einbettung bleibt der vorhandene Prototyp. Datei-Export und -Import, Gerätewechsel und tatsächliche Tabletbedienung des Editors sind weiterhin offen. Die bekannten Worker-Probleme beim fremdgehosteten Laufzeitsystem sind mit dieser Inhaltsausarbeitung nicht behoben. Details stehen in der Planung des ersten Wiederholungsblocks.
- Die neun bestehenden Tests für Syntaxfarben und die Theorie-Abläufe bestehen weiterhin.

## Als Nächstes

Zuerst den neuen Präsentationsentwurf zum ersten Block gemeinsam sichten, anschließend den Unterrichtsentwurf des zweiten Blocks. Die Sicherungen und die Präsentation des zweiten Blocks sind noch auszuarbeiten.
