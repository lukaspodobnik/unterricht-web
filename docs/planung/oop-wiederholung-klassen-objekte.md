# Wiederholung: Klassen und Objekte

Stand: 10. Dezember 2026. **Grundfassung der Theorie bestätigt; interaktive Erweiterung zur Durchsicht.** Der Nutzer hatte Gliederung, Beispiele und Darstellung angenommen. Auf seinen anschließenden Wunsch wurde „Eine Klasse definieren“ um auswählbare Erklärungen und ausführlichere Methodendetails ergänzt; diese Änderung ist noch nicht bestätigt.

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
2. **Eine Klasse definieren:** vollständiger Quelltext neben knappen Erläuterungen zu Attribut, Konstruktor, Parameter und Rückgabewert. `private` und `public` nur im Zusammenhang mit dem Zugriff auf den Objektzustand. Die inzwischen interaktiv ergänzte Darstellung ist unten gesondert dokumentiert.
3. **Objekte erzeugen und verwenden:** zwei Objekte erzeugen, getrennt verändern, Rückgabewert speichern und ausgeben. Die vorhandene Ablaufdarstellung zeigt nach jedem vollständigen Hauptprogrammschritt die Objektzustände, die Variable `aktuell` und die Ausgabe. Sie steigt nicht in Methoden ein.
Der bisherige vierte Abschnitt **Parameter und lokale Variablen** wurde auf ausdrücklichen Nutzerwunsch in die interaktive Klassendefinition integriert (siehe unten). Die zusätzliche lokale Variable `neuerWert` im Methodenrumpf macht die Unterscheidung sichtbar; fachlich ließe sich die Berechnung auch direkt dem Attribut zuweisen.

Die Helligkeitswerte der Beispiele bleiben im Bereich 0 bis 100. Eine Werteprüfung ist in dieser kleinen Wiederholungsklasse noch nicht eingebaut. Keine Objektbeziehungen, Arrays oder Vererbung ergänzen.

## Interaktive Ergänzung vom 10. Dezember – zur Durchsicht

- Auswahl zwischen Klasse, Attribut, Konstruktor und Methoden. Jeweils nur die zugehörige Erklärung anzeigen und die passenden Zeilen im festen Beispiel hervorheben.
- Unter „Methoden“ zusätzlich Sichtbarkeit, Rückgabetyp, Name, Parameterliste, Methodenrumpf und `return` auswählen. Die Auswahl markiert die entsprechenden Bestandteile beider Methoden; andere Erklärungen verschwinden.
- Fachlich zwischen Methodenkopf und Signatur unterscheiden: In diesen Beispielen bilden Name und Parametertypen die Signatur. Sichtbarkeit und Rückgabetyp sind weitere Bestandteile des Methodenkopfs.
- Methodendetails im Abschnitt „Eine Klasse definieren“ integrieren; keine neue Hauptsektion. Bestehenden Java-Code beibehalten.
- Kleine inhaltsgesteuerte Komponente in `web/js/code-explorer.js` und `web/css/code-explorer.css`. Inhalte und Markierungsziele stehen in der Theoriequelle. Native Schaltflächen und Auswahlfeld für Tastatur und Touch; ohne JavaScript bleiben sämtliche Erklärungen lesbar.
- Browserprüfung bei 1280 und 820 Pixel Breite: genau eine Erklärung sichtbar, alle zehn Auswahlen mit passenden Markierungen, Methodendetails beim Wechsel zu anderen Bestandteilen verborgen, kein seitlicher Seitenüberlauf. Code und Erklärung stehen bei beiden geprüften Breiten nebeneinander; die Codeposition bleibt beim Wechsel stabil. Bei schmaleren Inhaltsbreiten werden sie untereinander angeordnet. Tastaturaktivierung geprüft, keine Browserfehler. Generatorlauf, JavaScript-Syntaxprüfung sowie vier bestehende Tests für Syntaxfarben und Objektablauf erfolgreich.

### Variablenvergleich – Konzept bestätigt, Umsetzung zur Durchsicht

- Die gewählte Variante 2 integriert den Vergleich in dieselbe Darstellung: zusätzliche Auswahl „Variablen vergleichen“, rechts eine kompakte Tabelle mit `helligkeit` (Attribut), `schritt` (Parameter) und `neuerWert` (lokale Variable).
- Ein Klick auf eine Tabellenzeile hebt Deklaration und Verwendungen genau dieser Variable im links sichtbaren Klassenquelltext hervor. Die Variable ist auch über eine native Schaltfläche per Tastatur auswählbar. Die anderen Themen und das Auswahlfeld für Methodendetails sind während des Vergleichs ausgeblendet.
- Die Tabelle konzentriert sich auf Zugehörigkeit, Entstehung und Dauer. Parameter und lokale Variable gehören zum jeweiligen Aufruf; der Attributwert bleibt am Objekt erhalten. Die drei Vergleichszeilen bleiben gemeinsam sichtbar.
- Der bisherige eigenständige Abschnitt „Parameter und lokale Variablen“ und sein Navigationseintrag entfallen. Kein zusätzlicher Code und keine Erweiterung der Ablaufanimation.
- Prüfung: alle drei Zeilen auswählen, auch über die Textzelle und per Tastatur; jeweils genau die Vorkommen der gewählten Variable markiert. Wechsel zu den Methodendetails entfernt die Vergleichsansicht und ihre Markierungen. Darstellung bei 1280 und 820 Pixel Breite nebeneinander, ohne seitlichen Seiten- oder Codeüberlauf. Generatorlauf, JavaScript-Syntaxprüfung und vier bestehende Tests für Syntaxfarben und Objektablauf erfolgreich.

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

Die beiden früheren Zusatzaufgaben stehen inzwischen auf der eigenen Übungsseite: eine Methode mit booleschem Rückgabewert sowie das Begrenzen der Helligkeit auf mindestens 0. Beide bieten eine Vorlage und eine unmittelbar aufklappbare Musterlösung. Die Übungsseite enthält insgesamt neun Aufgaben, je drei in Stufe I, II und III, darunter weitere Aufgaben zu Objektzuständen, Begriffen, Methodenköpfen, Konstruktoren und Zählern. Dieser ältere Entwurf ist noch gemeinsam zu sichten und an den überarbeiteten Unterricht anzupassen; ein Aufgabenpicker ist hier noch nicht eingebaut. Keine Arrays, Objektbeziehungen, Vererbung oder Datenbankanbindung.

Alle Programmieraufgaben beginnen unabhängig mit einem eigenen Stand. Die vollständige Vorlage ist aufklappbar, der eingebettete Editor direkt erreichbar. Wiederkehrende Klassenteile stehen einmal unter `templates/components/oop-objects-code.html`. Klassen- und Objektkarten verwenden die gemeinsamen Komponenten und `model-cards.css`.

Als Orientierung: Aufgabe 1–2, 3–4 und 5–6 jeweils etwa eine Schulstunde mit Besprechung. Kein fester Zeittakt; bei schwachem Vorwissen insbesondere für die eigene Klassendefinition mehr Unterstützung und Zeit einplanen. Die Zusatzaufgaben sind keine Voraussetzung für den Übergang zum Lerntrainer. Theorie muss für die reguläre Bearbeitung nicht vorher gelesen werden.

### Prüfung und technische Grenzen

- Alle sieben Musterprogramme zu den Programmieraufgaben und Zusatzaufgaben gemeinsam in der tatsächlich eingebetteten Online-IDE kompiliert und ausgeführt. Klassen- und Objektnamen wurden für diesen Test voneinander getrennt. Erwartete Ausgaben: `35, 80, 85, 50`; `30, 40`; `20, 5`; `20, 10`; `65, 50`; `true, true, false`; `0, 20`. Keine Compilerfehler.
- Das Ausgangsprogramm von Aufgabe 2 liefert `35, 80`. Nach dem Lösungstest wurde es wiederhergestellt und nach Neuladen nochmals ausgeführt. Testnotizen wurden ebenfalls entfernt.
- Speicherung einer Textantwort und ihre Wiederherstellung nach Neuladen geprüft. Browseransicht bei 1280 und 820 Pixel Breite geprüft; kein seitlicher Seitenüberlauf. Einstieg über Kursübersicht und die Aufgabennavigation geprüft.
- Die IDE-Einbettung bleibt der vorhandene Prototyp. Datei-Export und -Import, Gerätewechsel und tatsächliche Tabletbedienung des Editors sind weiterhin offen. Die bekannten Worker-Probleme beim fremdgehosteten Laufzeitsystem sind mit dieser Inhaltsausarbeitung nicht behoben. Details stehen in der Planung des ersten Wiederholungsblocks.
- Die neun bestehenden Tests für Syntaxfarben und die Theorie-Abläufe bestehen weiterhin.

## Als Nächstes

Zuerst den ersten Wiederholungsblock einschließlich Präsentation, erweiterter Übung und neuer Sicherung abschließend sichten. Anschließend den Unterricht des zweiten Blocks überarbeiten: Er enthält noch sechs aufklappbare Aufgabenlösungen und vier Tippblöcke aus dem älteren Entwurf. Diese an die inzwischen vereinbarten Regeln anpassen; Lösungen gehören in die Übung bzw. die gemeinsame Besprechung, kurze strukturierende Kommentare in die Programmvorlagen. Eindeutig prüfbare Antworten auf direkte Eingabe und Prüfung umstellen, wo sinnvoll.

Die vorhandene Übungsreihe mit neun Aufgaben gemeinsam sichten, überarbeiten und bei Bedarf erweitern. Präsentation und Sicherung dieses Blocks fehlen noch. Den Einsatz vorgegebener Unit-Tests ab Klassen und Methoden prüfen; er ist als Möglichkeit besprochen, aber noch nicht umgesetzt oder als Pflicht für alle Aufgaben beschlossen.
