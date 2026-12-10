# Wiederholung: Variablen und Kontrollstrukturen

Stand: 10. Dezember 2026. Rahmenentscheidungen stehen in der [OOP-Planung für Informatik 10 (NTG)](oop-10-ntg.md).

## Bestätigter Rahmen

- Erste von zwei Wiederholungseinheiten; anschließend folgen Klassen und Objekte.
- Kaum sicher verfügbares Vorwissen voraussetzen. Einfache Aufgaben und ausreichend eigene Programmierzeit vorsehen.
- Beide Einheiten zusammen dürfen bis zu sechs Schulstunden beanspruchen. Eine schnellere Bearbeitung, beispielsweise in vier Schulstunden, ermöglicht den unmittelbaren Übergang zum folgenden Stoff.
- Keine zusätzliche Diagnosephase planen. Kleine Einstiegsaufgaben dienen der Wiederholung selbst.
- Die Wiederholung ist unabhängig vom späteren Lerntrainer. Die Speicherfunktionen der vorhandenen Online-IDE-Konten werden erst für das Karteikartenprojekt untersucht.
- Auf der Unterrichtsseite keine Musterlösungen oder separaten Tippblöcke anbieten. Eindeutig prüfbare Antworten erhalten eine direkte Prüfung; kurze strukturierende Kommentare in den Programmvorlagen sind ausdrücklich erwünscht. Die zusätzlichen Aufgaben in der Ansicht „Übung“ behalten unmittelbar zugängliche Lösungen; bei der Wahr/Falsch-Tabelle ersetzt die Prüfung eine separate Musterlösung. Der Hinweis „Programme speichern und mitnehmen“ entfällt.
- **Beschluss zur Programmprüfung:** Im ersten Wiederholungsblock keine Unit-Tests und keinen automatischen Vergleich der Programmausgaben einführen. Klassen und Methoden sollen nicht allein für einen Testrahmen hinzukommen. Die Schüler führen ihre Programme aus, probieren die vorgegebenen Anfangswerte und vergleichen die Ergebnisse mit dem Struktogramm. Vorhandene automatische Prüfungen eingetragener Antworten (Ausgaben, Wahrheitswerte, Durchlaufanzahl und Endwert) bleiben bestehen. Der Einsatz vorgegebener Unit-Tests ab Klassen und Methoden ist eine spätere Möglichkeit, noch kein ausgearbeiteter Bestandteil.
- Die Präsentation soll vor den Aufgaben auch erklärende Folien mit kleinen Beispielen enthalten. Die konkreten Beispiele und die neue Abfolge bleiben bis zur gemeinsamen Durchsicht ein Entwurf.
- Arbeitsaufträge mit passenden Operatoren formulieren: beispielsweise „Deklariere … und initialisiere …“, „Bestimme …“, „Implementiere …“ und „Überprüfe …“. Anfangswerte, erwartete Ausgaben und konkrete Testfälle nennen, wo sie zur Aufgabenanforderung gehören.
- Ausgaben in allen Online-IDE-Materialien mit `println(...)` schreiben. Die allgemeine Regel steht in `AGENTS.md`; die Kurzform ist IDE-spezifisch.
- Anweisungen, Variablen und Datentypen gemeinsam in einem Grundlagenabschnitt wiederholen. Danach folgen bedingte Anweisungen, bedingte Wiederholung und Zählwiederholung. Die Begriffe lauten „einseitig bedingte Anweisung“ und „zweiseitig bedingte Anweisung“.
- Ein gemeinsamer einfacher Beispielzusammenhang wird im Kapitel schrittweise ausgebaut, ohne daraus eine Anwendung zu entwickeln.
- Struktogramme erst bei bedingten Anweisungen und Schleifen einsetzen, nicht bei einfachen Sequenzen im Grundlagenabschnitt. Die Theorie erhält feste, nicht editierbare Codebeispiele mit manuell gesteuerter Ausführung und, sofern vorhanden, synchroner Hervorhebung im Struktogramm. Die Online-IDE wird dafür nicht eingebunden.
- Java-Syntaxfarben ergänzen. Ausgabevorwegnahmen und zusätzliche Erklärungstexte bei jedem Ausführungsschritt entfallen; Variablenwerte und Ausgabe bleiben sichtbar. Syntaxerklärungen und erläuternde Bedienhinweise entfallen vollständig; die Schreibweise ergibt sich aus den Beispielen. Vergleichsoperatoren und logische Operatoren in zwei kompakten Tabellen darstellen, mit einer eigenen Zeile je Operator; keine paarweise Schreibweise mit Schrägstrich verwenden. Beispiele bei ausreichender Breite nebeneinander anordnen; bei weniger Platz untereinander.
- Den bisherigen Umfang und Aufbau weitgehend beibehalten. Auch das Variablenbeispiel bleibt schrittweise bedienbar; Code durchgängig links anordnen. Stichpunkte gezielt bei Aufzählungen einsetzen, kurze zusammenhängende Erklärungen als Fließtext belassen.
- Die aufklappbaren Elemente „Zum Nachvollziehen“ entfallen. Datentypen einschließlich `String` werden ohne Unterscheidung zwischen primitiven Typen und Klassen wiederholt.
- Schleifen im Struktogramm mit zusammenhängendem Kopf und linkem Steg darstellen; die obere Innenkante beginnt erst am eingerückten Rumpf. Aufbau nach dem `while-do`-Baustein von [strukto.io](https://strukto.io/), weiterhin im eigenen dezenten Design. Die Zählwiederholung erhält einen Kopf wie „Wiederhole 4-mal“; „Solange“ bleibt der bedingten Wiederholung vorbehalten. Schlichte Struktogramme ohne zusätzliche Rahmung verwenden.
- Die Theorie dient dem eigenständigen Nachlesen und Erarbeiten ohne mündlichen Vortrag. Sie ist nicht als Arbeitsseite für den geführten Unterricht vorgesehen; dort werden Unterrichtsseite und Präsentation verwendet.
- Den Umfang auf eine Wiederholung ausrichten: knappe Erklärungen wie in der Theorie „Grundlagen von Datenbanken“, ohne deren Länge als Obergrenze zu setzen. Wiederholte Erläuterungen zum selben Beispiel vermeiden; wesentliche Begriffe und Abläufe müssen weiterhin ohne Vortrag verständlich sein.

## Vorschlag für Lernziele und Umfang

**Entwurf:** Die folgenden Ziele und Beispiele sind noch nicht abgestimmt. Etwa drei Schulstunden sind eine Orientierung für den gesamten ersten Block einschließlich Übungen, keine Vorgabe für die Dauer der Theorievermittlung.

Die Schüler können am Ende der Einheit:

- den Ablauf eines kurzen Programms schrittweise nachvollziehen und seine Ausgabe bestimmen;
- einfache Variablen deklarieren, initialisieren und ihre Werte durch Zuweisungen verändern;
- einfache Bedingungen formulieren und ihren Wahrheitswert für konkrete Variablenwerte bestimmen;
- einseitig und zweiseitig bedingte Anweisungen lesen, verändern und selbst schreiben;
- eine bedingte Wiederholung mit `while` und eine Zählwiederholung mit `for` nachvollziehen und für einfache Abläufe verwenden;
- bei Schleifen die Anzahl der Durchläufe und die abschließenden Variablenwerte bestimmen sowie eine fehlende Zustandsänderung als mögliche Ursache einer Endlosschleife erkennen;
- einen kurzen Ablauf mit passenden Variablen und Kontrollstrukturen selbstständig umsetzen und an konkreten Fällen überprüfen.

## Lernweg und Theorieentwurf

Die Theorie ist das erste vollständig ausgearbeitete Erklärmaterial. Ein erster Website-Entwurf liegt unter [content/informatik/10/theorie/variablen-kontrollstrukturen.html](../../content/informatik/10/theorie/variablen-kontrollstrukturen.html). Er ist zur gemeinsamen Durchsicht erstellt; die konkreten Formulierungen und Beispiele sind noch nicht abschließend abgestimmt.

**Erneut vereinfachter Entwurf zur Durchsicht:** Vier Abschnitte statt fünf. Das Variablenbeispiel steht wie die übrigen Codebeispiele links, die Erklärung rechts. Die Erklärung beginnt auf Höhe des eigentlichen Codeblocks, unterhalb der Beschriftung „Java“. Die Begriffe Deklaration, Initialisierung und Zuweisung sind als kurze Stichpunkte formuliert. Die beiden zusätzlichen Hinweise zur while-Schleife sind auf Wunsch entfernt. Die bisherigen fünf Ablaufbeispiele bleiben erhalten, aber ohne äußeren Rahmen, zusätzliche Beispieltitel und Schritterklärungen. Variablen und Ausgaben sind kompakter. Syntax- und Bedienhinweise sind entfernt. Vergleichsoperatoren und logische Operatoren stehen in zwei Tabellen nebeneinander; jeder Operator hat eine eigene Zeile. Die fachlichen Erklärungen zu Variablen und zum Ablauf der Kontrollstrukturen bleiben erhalten. Die Struktogramme zeigen auf Wunsch nun das vollständige zugehörige Programm einschließlich Deklaration/Initialisierung und gegebenenfalls abschließender Ausgabe. Der gesamte Bereich der Kontrollstruktur ist dezent violett hinterlegt; die aktuelle Anweisung wird davon unabhängig stärker hervorgehoben. Die ergänzten Anweisungen und wechselnden Startwerte sind mit dem Code synchronisiert. Die Erweiterung der Struktogramme ist zur Durchsicht umgesetzt. Technisch geprüft: alle fünf Struktogramme schrittweise im Browser einschließlich Startwertwechsel und Zurücksetzen; Code und Diagramm markieren durchgehend denselben Schritt. Die Darstellung bei 1280 und 820 Pixel Breite ist ohne Überlauf geprüft; die sechs bestehenden Ablauftests bestehen.

**Beispielkontext, grundsätzlich positiv aufgenommen; noch anpassbar:** Helligkeit eines Scheinwerfers für eine Klassenparty. Ausgangswert 20 Prozent, Erhöhung um jeweils 15 Prozentpunkte, Schwelle 80 Prozent. Die Beispiele berechnen zunächst nur Werte und geben Meldungen aus; eine sichtbare Lichtsimulation ist nicht umgesetzt. Gegenüber dem bisherigen Sparbeispiel wurden nur Namen, Werte und kurze Abläufe geändert, keine neuen Java-Sprachkonstrukte eingeführt.

| Abschnitt | Fachlicher Kern | Beispiel und Darstellung |
| --- | --- | --- |
| 1. Anweisungen und Variablen | Sequenz, Typ, Name, Anfangswert, Zuweisung und Ausgabe; vier Datentypen. | Ein vierzeiliges Beispiel: Helligkeit ausgeben, erhöhen und erneut ausgeben. Ohne Struktogramm und ohne zusätzliche Syntaxerklärungen. |
| 2. Bedingte Anweisungen | Wahrheitswerte, Vergleiche, logische Operatoren, `if` und `if`–`else`. | Meldungen abhängig von `helligkeit >= 80`; „Fertig.“ wird anschließend auf jedem Weg ausgegeben. Startwerte 20, 80 und 90. Struktogramme zeigen Deklaration/Initialisierung, Bedingung und Zweige sowie die anschließende Ausgabe; der Bereich der bedingten Anweisung ist dezent hinterlegt. |
| 3. Bedingte Wiederholung | `while`: vor jedem Durchlauf prüfen; abhängig vom Startwert unterschiedlich viele Durchläufe. | Helligkeit bis mindestens 80 erhöhen. Startwerte 20, 80 und 75 zeigen mehrere Durchläufe, null Durchläufe und ein Überschreiten der Schwelle. |
| 4. Zählwiederholung | `for`: einmal initialisieren, vor jedem Durchlauf prüfen, nach dem Rumpf fortschalten. | Helligkeit viermal erhöhen. Schlichtes Struktogramm „Wiederhole 4-mal“. Die drei Teile des Schleifenkopfs werden einzeln hervorgehoben und knapp erklärt. |

Die beiden letzten Abschnitte verwenden möglichst dieselbe einfache Aktion. So liegt die neue Anforderung auf der Steuerung der Wiederholung. Die Begriffe „bedingte Wiederholung“ und „Zählwiederholung“ beschreiben hier die betrachteten Einsatzfälle; auch eine `for`-Schleife besitzt eine Bedingung.

## Vorschlag für Darstellung und Übung

- Zu jedem neuen Konstrukt zunächst ein vollständig erklärtes, kurzes Beispiel zeigen. Code, Variablenwerte und Ausgabe räumlich zusammenhalten.
- Die interaktive Darstellung zeigt jeweils den gerade ausgeführten Schritt und den Zustand danach. Code, Variablenwerte, Ausgabe und ab Abschnitt 2 auch das Struktogramm werden gemeinsam aktualisiert. „Zurück“ nimmt genau einen Schritt zurück; „Von vorn“ stellt den Ausgangszustand wieder her. Ein Wechsel zwischen vorgegebenen Startwerten beginnt den betreffenden Ablauf neu.
- Kurze Vorhersagen zu Ausgabe, Zweig oder Anzahl der Durchläufe direkt mit dem jeweiligen Beispiel verbinden. Diese Aufgaben gehören zur Erarbeitung, nicht zu einem separaten Diagnoseblock.
- Anschließend Beispiele gezielt verändern, danach kleine ähnliche Abläufe selbst schreiben. Funktionierende Programmvorlagen anbieten; Tipps und Lösungen entfallen auf der Unterrichtsseite. Strukturierende Code-Kommentare unterstützen die Bearbeitung; weitere Unterstützung erfolgt bei Bedarf im Unterrichtsgespräch.
- Das Lesen und Verändern von Variablenwerten, Schleifengrenzen und die Reihenfolge der Schleifenschritte erklären. Keine zusätzlichen Syntaxerklärungen in die Theorie aufnehmen; bei tatsächlichen Schwierigkeiten in der Aufgabenbearbeitung gezielt unterstützen.
- Einen ausführbaren Programmrahmen vorgeben. Klassenaufbau, Methodendefinitionen und Eingabeverarbeitung sind hier keine zusätzliche Anforderung.

## Sicherungsentwurf

**Entwurf vom 10. Dezember 2026, zur Durchsicht:** Eine DIN-A4-Seite im Stil der Sicherung „Grundlagen von Datenbanken“ mit gemeinsamem Seitenrahmen, 17 mm Rand, rechtsbündiger Kopfzeile und Fußzeile „L. Podobnik“. Keine Übernahme eigener Schülerergebnisse.

Etwa das obere Viertel des Inhaltsbereichs fasst Variablen und Anweisungen zusammen: Variable und Sequenz, Deklaration mit Initialisierung, Zuweisung, Ausgabe sowie die vier Datentypen `int`, `double`, `boolean` und `String`. Der übrige Platz gehört den fünf Kontrollstrukturen: einseitig und zweiseitig bedingte Anweisung, mehrere Fälle mit `else if`, bedingte Wiederholung und Zählwiederholung. Jeweils ein kurzer Satz, links ein einfaches Struktogramm, rechts der passende Java-Code mit Syntaxfarben. Diagramm und Code zeigen auf ausdrücklichen Wunsch nur die Kontrollstruktur; Deklarationen davor und Ausgaben danach entfallen. Kein Zustandsverlauf und keine zusätzliche Operatorentabelle.

Die Kontrollstrukturen sind als Teilvorlagen aus `templates/components/oop-basics-diagrams.html` wiederverwendbar. Theorie, Unterricht und Präsentation behalten ihre vollständigen Abläufe; die Sicherung bindet nur die Kontrollstruktur ein. Der Inhalt liegt in `content/informatik/10/programmierung/variablen-kontrollstrukturen/sicherung.html`, die Ergänzungen für den Druck in `web/css/oop-summary.css`. Generator und allgemeine Drucklogik bleiben unverändert.

**Geprüft:** Generierte Druckfassung als PDF gerendert und visuell kontrolliert: genau eine A4-Seite, keine überlagerten Inhalte, freie Fußzeile. Im Browser fünf nebeneinander angeordnete Diagramm-Code-Paare ohne zusätzlichen Sequenzteil oder horizontalen Codeüberlauf; etwa 4,5 mm Abstand zur Fußzeile. Zugang über den vorhandenen Button „Sicherung“ geprüft. Die bestehenden Ablauf- und Syntaxhervorhebungstests bestehen. Die didaktische Durchsicht steht aus.

## Prüfung der Online-IDE-Kompatibilität

Am 8. Dezember 2026 wurden die ursprünglich sechs ausführbaren Beispiele des Spar-Kontexts mit sämtlichen vorgegebenen Startwerten (zwölf Varianten) im öffentlichen [Online-IDE-Programmfenster auf learnj.de](https://learnj.de/doku.php?id=leere_ide:start) ausgeführt. Ergänzend wurden die verwendeten Datentypen, ganzzahlige Division und logische Operatoren geprüft. Der Editor meldete keine Fehler; die Ausgaben entsprachen den erwarteten Ergebnissen. Diese Prüfung bezieht sich auf den damaligen Stand, nicht auf die spätere Einbettung oder Datenbankanbindung. Die überarbeiteten Beispiele zur Helligkeit verwenden dieselben bereits geprüften Sprachkonstrukte; ein erneuter Lauf dieser Fassung in der Online-IDE wurde noch nicht durchgeführt. Die fest hinterlegten Abläufe werden mit automatisierten Tests geprüft. Browserprüfungen decken Startwertwechsel, Vor-/Rückwärtsschritte, Zurücksetzen, Syntaxfarben und die responsive Darstellung ab.

Anweisungen außerhalb einer Klasse sind in dieser IDE zulässig; dies bestätigt auch die [offizielle Übersicht der Unterschiede zu Java](https://learnj.de/doku.php?id=unterschiede_zu_java:start). Am 9. Dezember wurde die gewünschte Kurzform `println(...)` direkt in der eingebetteten Online-IDE geprüft: Ausgabe von `int`, `double`, `String` und `boolean` sowie alle zwölf Bedingungen der neuen Wahr/Falsch-Tabelle. Die Programme kompilierten fehlerfrei und lieferten die erwarteten Ausgaben. Bei neuen Konstrukten zusätzlich in der Online-IDE prüfen: Ein erfolgreicher Lauf mit gewöhnlichem Java allein belegt ihre Kompatibilität nicht.

## Unterrichtsentwurf

**Erster Unterrichtsentwurf, noch nicht didaktisch abgestimmt.** Die Theorie beider Wiederholungsblöcke ist inzwischen bestätigt. Der bereits ausgearbeitete Unterrichtsteil des ersten Blocks steht damit als Nächstes zur gemeinsamen Durchsicht an.

Quelle: `content/informatik/10/programmierung/variablen-kontrollstrukturen.html`. Die Unterrichtsseite bildet die in der Theorie erklärten Programmstücke als kurze Umsetzungsaufgaben ab. Sämtliche Aufträge, Struktogramme, Programmvorlagen und Prüffelder stehen auf der Unterrichtsseite; vorheriges Lesen der Theorie bleibt keine Voraussetzung für den geführten Unterricht. Der Lichtshow-Kontext bleibt bestehen.

**Überarbeitung vom 10. Dezember 2026 zur Durchsicht:** Die frühere Aufgabe 1 entfällt. Die frühere Aufgabe 6 wandert mit unveränderter Aufgaben- und Workspace-ID in die Übung (Stufe III, Aufgabe 10, mit Musterlösung). Die vier verbleibenden Unterrichtsaufgaben werden neu nummeriert. Die bisherigen Aufgaben 4 und 5 sind vom Nutzer grundsätzlich positiv beurteilt; ihre Struktogramme und Programmvorlagen werden nun ebenfalls an die Theoriebeispiele angeglichen. Die geänderte Fassung bleibt zur Durchsicht offen.

| Aufgabe | Tätigkeit und neue Anforderung |
| --- | --- |
| 1 · Variablen deklarieren und initialisieren (bisher 2) | Vier Anfangswerte passenden Datentypen zuordnen, Variablen deklarieren und initialisieren; Werte ausgeben und einen Wert verändern. |
| 2 · Auf Bedingungen reagieren (bisher 3) | Drei Teilaufgaben a)–c): die Struktogramme zur einseitig bedingten Anweisung, zweiseitig bedingten Anweisung und Fallunterscheidung mit `else if` implementieren. Anfangswerte wie in der Theorie testen. Keine zusätzliche Ausgabevorhersage und keine Erweiterung mit `lichtAn`/`&&`. |
| 3 · Bis zum Ziel wiederholen (bisher 4) | a) Durchlaufanzahl und Endwert für 20, 80 und 75 bestimmen und direkt prüfen; b) das vollständige Theorie-Struktogramm mit `while` implementieren. Die Helligkeit wird nur nach der Schleife ausgegeben. |
| 4 · Eine feste Anzahl wiederholen (bisher 5) | Das vollständige Theorie-Struktogramm mit `for` implementieren: Startwert 20, vier Erhöhungen um 15, Ausgabe nach der Schleife. |

Die fünf vollständigen Struktogramme stehen gemeinsam unter `templates/components/oop-basics-diagrams.html` und werden unverändert in Theorie, Unterricht und Aufgabenfolien eingebunden. Die Schrittausführung ist weiterhin nur auf der Theorieseite aktiv; die Diagramme der Aufgaben bleiben statisch. Keine Änderung am Generator.

**Arbeitsbereiche:** Jede der drei Teilaufgaben zu bedingten Anweisungen erhält eine eigene kommentierte Programmvorlage und einen eigenen Editor; die frühere Auswahl A/B entfällt. Initialisierung und gegebenenfalls Schlussausgabe sind vorgegeben, die Kontrollstruktur wird ergänzt. Bei Aufgabe 2 stehen die Struktogramme auf Wunsch bei jeder Fensterbreite über dem jeweiligen Editor, damit die Online-IDE die volle verfügbare Breite erhält. Die jeweilige Teilaufgabe a), b) bzw. c) steht links neben dem Struktogramm; beide bleiben gemeinsam beim Scrollen innerhalb des Arbeitsbereichs sichtbar. Der allgemeine Arbeitsauftrag oberhalb der Teilaufgaben scrollt regulär aus dem Bild. Bei schmalen Fenstern stehen Teilauftrag und Diagramm untereinander. Die Editorhöhe passt sich der Fensterhöhe an. Bei Aufgaben 3 und 4 gilt weiterhin die bisherige Anordnung: auf breiten Bildschirmen nebeneinander, bei geringerer Breite untereinander.

**Automatische Prüfung:** Aufgabe 3a) behält die sechs Prüffelder zu Durchlaufanzahl und Endwert. Sie bezieht sich auf das unveränderliche Ausgangsprogramm, unabhängig vom bearbeiteten Editor. Die Rückmeldungen nennen „Richtig“, „Prüfe erneut“ oder „Noch offen“, ohne Musterlösung. Selbst implementierter Java-Code wird dadurch nicht automatisch geprüft. Frühere Prüffelder aus den entfernten Teilaufgaben werden nicht mehr angezeigt.

**Allgemeine Regel:** Alle sechs bearbeitbaren Programmvorlagen enthalten kurze strukturierende Kommentare; Unteraufgaben werden darin mit a), b) und c) bezeichnet. Das unveränderliche Leseprogramm in Aufgabe 3a) enthält keine Bearbeitungskommentare, weil dort nur der Ablauf bestimmt wird. Bestehende Aufgaben-, Workspace- und Antwort-IDs bleiben erhalten; die beiden neuen Editoren erhalten eigene IDs. Bereits im IDE-Browserspeicher gespeicherter Code wird durch geänderte Vorlagen nicht überschrieben.

**Technische Prüfung der überarbeiteten Fassung:** Website neu erzeugt; identische Struktogramme in Theorie und Unterricht, Aufgabenfolge 1–4 bzw. 1–10, sechs unabhängige Unterrichtseditoren, eindeutige IDs und sechs Prüffelder kontrolliert. Die sechs bestehenden Ablauftests bestehen. Im Browser den größten Arbeitsbereich (Aufgabe 2c) mit geöffnetem Editor bei 1280 × 720, 820 × 1180 und 1728 × 900 geprüft: Diagramm und Editor gleichzeitig sichtbar, kein horizontaler Seitenüberlauf. Die neue Übungsaufgabe einschließlich Musterlösung, die fünf geänderten Aufgabenfolien und die Navigation zwischen Unterricht, Übung, Theorie und Präsentation sind geprüft. Der Startwertwechsel und die Deklarationsmarkierung funktionieren in der Theorie auch nach Auslagerung der Diagramme.

**Bisherige technische Prüfung der Rückmeldungen:** Leere, falsche und richtige Antworten, Entfernen veralteter Rückmeldungen nach einer Korrektur und Wiederherstellung nach Neuladen wurden geprüft. Der vorhandene Prüfbaustein wird weiterhin verwendet; kein neuer Prüfcode und keine Generatoränderung.

### Ausbau der Übung vom 10. Dezember 2026

**Entwurf zur Durchsicht:** Die Übung enthält nun 14 Aufgaben. Stufe I bleibt inhaltlich unverändert. Stufe II verlangt die Umsetzung einzelner Kontrollstrukturen; Stufe III kombiniert sie. Die bisherigen ausführlichen Ablaufbeschreibungen weichen vollständigen Struktogrammen. Kurze Aufträge nennen die Umsetzung in Java, gegebenenfalls die zu verwendende Kontrollstruktur sowie Testwerte. Alle elf Programmieraufgaben besitzen kommentierte Vorlagen, eigene Editoren und unmittelbar aufklappbare Musterlösungen mit Kontrollausgaben.

| Stufe | Aufgaben | Schwerpunkt |
| --- | --- | --- |
| I | 1–3: Werte verfolgen, Bedingungen auswerten, Wiederholungen zählen | Bestehende Aufgaben, Eingaben und Prüfungen unverändert. |
| II | 4–6: Den Spot einschalten, Das Licht freigeben, Helligkeit einordnen | Einseitige und zweiseitige bedingte Anweisung, logische Verknüpfung, mehrere Fälle mit `else if`. |
| II | 7–9: Das Licht dimmen, Zeiten addieren, Einen Countdown schreiben | Einzelne `while`- oder `for`-Schleife; Ausgabe innerhalb bzw. nach der Schleife. |
| III | 10: Den Zielwert genau treffen | Eine bedingte Anweisung im Schleifenrumpf begrenzt die Helligkeit. |
| III | 11: Helle Durchläufe zählen | Eine zweite Variable zählt nur die Durchläufe mit passender Bedingung. |
| III | 12–13: Signale unterscheiden, Einen Ablauf selbst schreiben | Schleife und mehrfache Fallunterscheidung; Aufgabe 13 stammt aus der früheren Unterrichtsaufgabe 6. |
| III | 14: Blinkfolgen wiederholen | Zwei ineinander geschachtelte Zählwiederholungen als anspruchsvolle letzte Aufgabe. Kein zusätzlicher Java-Sprachumfang. |

Die bisherige freie Fehlerbegründung aus Stufe III entfällt zugunsten der Umsetzung komplexerer Struktogramme. Bestehende weiterverwendete Aufgaben behalten Titel, IDs und Workspace-IDs; die ergänzten Aufgaben verschieben deren sichtbare Nummern. Stufe I und ihre Speicherschlüssel bleiben unverändert. Die frühere Nummer 10 der verschobenen Unterrichtsaufgabe ist durch die Erweiterung überholt; sie trägt jetzt Nummer 13. Unterrichtsaufgaben erhalten weiterhin keine abrufbaren Musterlösungen.

**Aufgabenpicker:** Wie bei „Grundlagen von Datenbanken“ in Informatik 9 wird pro Stufe nur eine Aufgabe angezeigt; Auswahlmenü und Pfeile wechseln innerhalb der Stufe. Der neue kleine Baustein `practice-picker.js` ist unabhängig von der SQL-Ausführung und liest Nummern und Titel aus den vorhandenen Aufgaben. Keine doppelt gepflegte Auswahl, keine Generatoränderung. Ausgeblendete Aufgaben bleiben mit ihren Antworten und Editorinstanzen im DOM. Direkte Aufgabenlinks und Neuladen öffnen die zugehörige Aufgabe. Ohne JavaScript und beim Drucken werden alle Aufgaben gezeigt. Es gibt keine automatische Richtig-Markierung für Programmierleistungen.

**Arbeitsbereich:** Struktogramm und Editor stehen auf ausreichend breiten Bildschirmen nebeneinander; darunter wird das Diagramm über dem Editor angeordnet. Bei geringer Fensterhöhe kann die Diagrammfläche separat mit Touch, Maus oder Tastatur gescrollt werden. Der Bereich ist beschriftet und fokussierbar. Die fachlichen Diagramme sowie Vorlagen und Lösungen liegen zusammen unter `templates/components/oop-practice.html`; die bereits vorhandene kombinierte Aufgabe verwendet weiterhin die gemeinsamen OOP-Bausteine.

**Geprüft:** Elf Musterlösungen plus elf weitere Grenzfälle laufen mit Java und liefern die erwarteten Ausgaben. Die vorhandenen Ablauf- und Unteraufgabentests bestehen. Die neue verschachtelte Schleife wurde zusätzlich in der eingebetteten Online-IDE ohne Fehler ausgeführt und erzeugt dreimal „an, aus, an, aus, Pause“ sowie abschließend „Ende“. Picker-Auswahl, Pfeile, Tastaturauslösung der Pfeilbuttons, Erhalt von Antworten und geöffneten Editorinstanzen sowie Musterlösungen sind im Browser geprüft. Testcode wurde wieder durch die ursprüngliche Programmvorlage ersetzt. Die geänderte Aufgabenreihe bleibt didaktisch zur Durchsicht offen.


**Stufe I · Aufgabe 2:** Zwölf Bedingungen mit Vergleichen, `&&`, `||` und `!` werden in einer Wahr/Falsch-Tabelle ausgewertet. Pro Zeile lässt sich genau eine Antwort auswählen. Eine gemeinsame Liste im Inhalt liefert die Tabellenzeilen und Prüfdaten. Die separate Musterlösung ist auf Wunsch entfernt, da die Prüfung bei zwei möglichen Antworten bereits eindeutig auflöst. Der Baustein `components/boolean-table` bindet die Auswahl an den vorhandenen Arbeitsstand an; damit ist sie auch Bestandteil des bestehenden Exports/Imports. Keine Änderung am Generator oder am gemeinsamen Speicherformat. Im Browser geprüft: offene, falsche und richtige Antworten, Korrektur ohne veraltete Rückmeldung, Zurücksetzen, Wiederherstellung nach Neuladen und Tastaturbedienung. Bei 820 Pixel Breite entsteht kein horizontaler Seitenüberlauf; die Auswahlflächen sind mindestens 44 Pixel hoch.

**Stufe I · Aufgaben 1 und 3:** In Aufgabe 1 werden Ausgaben direkt neben der jeweiligen `println`-Anweisung eingetragen und geprüft; die zusätzliche freie Tabelle zu Zwischenwerten entfällt. Aufgabe 3 enthält auf Wunsch nur noch die zwei prüfbaren Felder für Durchlaufzahl und Endwert; das mehrzeilige Ausgabefeld entfällt. Der Programmcode wird dort wieder als kompakter Codeblock angezeigt. Der Baustein `components/output-exercise` erhält Codezeilen, Felder, Sollwerte und Erläuterung aus der Inhaltsdatei. Die Prüfung erhält die Reihenfolge und leere Innenzeilen; äußere Leerzeichen und Windows-Zeilenumbrüche werden toleriert. Lösungen mit kurzer Erläuterung bleiben bei diesen beiden Aufgaben zugänglich. Eingaben verwenden die vorhandene `UWWorkState`-Anbindung und werden daher mit dem Arbeitsstand gespeichert und exportiert. Browserprüfung: leere, falsche und richtige Antworten, vertauschte Reihenfolge, Korrektur ohne veraltete Rückmeldung sowie Wiederherstellung nach Neuladen.

**Weitergeltende Aufgabenentscheidungen:** „Das Licht dimmen“ verwendet nur Startwert 90; der zusätzliche Test mit 25 bleibt entfernt. „Zeiten addieren“ steht vor dem Countdown. „Signale unterscheiden“ verlangt weiterhin `if`, `else if` und abschließend `else`. Die Nummern folgen der oben dokumentierten erweiterten Übungsfolge.

**Theorieergänzung zur Durchsicht:** Unter „Bedingte Anweisungen“ ergänzt „Mehrere Fälle unterscheiden“ den Ablauf von `if`–`else if`–`else`. Ein kurzer Absatz, Code und verschachteltes Struktogramm zeigen die erste zutreffende Bedingung; ein sechstes Ablaufbeispiel verwendet dieselbe Schrittsteuerung wie die bisherigen Beispiele. Die Startwerte 20, 40, 60, 79 und 80 decken alle drei Fälle und wichtige Grenzen ab. Automatisierte Ablaufprüfungen decken zusätzlich 41 und 100 ab und prüfen, dass nach dem ersten Treffer die zweite Bedingung übersprungen wird. Im Browser sind alle drei Fälle, ein Rückwärtsschritt und die Tabletansicht bei 820 Pixel Breite geprüft. Die überarbeitete Musterlösung zu Aufgabe 9 wurde in der eingebetteten Online-IDE fehlerfrei ausgeführt; zu 20, 40, 60, 80 und 100 erscheinen schwach, schwach, mittel, stark und stark. Testeingaben wurden anschließend entfernt beziehungsweise auf den vorherigen Quelltext zurückgesetzt.

Die frühere Zeitaufteilung über sechs Unterrichtsaufgaben ist durch die Kürzung überholt. Die neue Folge aus vier Aufgaben einschließlich der drei bedingten Anweisungen wird zunächst gemeinsam gesichtet; der Zeitbedarf wird danach eingeschätzt.

### Einbettung der Online-IDE – Prototyp

- Ein kleiner OOP-Baustein unter `web/js/java-workspaces.js` öffnet bei Bedarf einen Editor pro Aufgabe. Die unveränderliche Programmvorlage dient zugleich als Startcode; sie wird nicht doppelt gepflegt. Der Generator und die gemeinsame Seitenhülle wurden nicht verändert.
- Die aktuelle Embedded-Version wird von `https://learnj.de/javaonline/` geladen. Beim Test meldete sie Version 2.3.1 vom 8. Dezember 2026. Grundlage sind die [offizielle Einbettungsanleitung](https://learnj.de/doku.php?id=onlineide:integration:start) und die dort dokumentierte Konfiguration.
- Jede Aufgabe besitzt eine eigene stabile Workspace-ID. Browserinterne Wiederherstellung ist aktiviert. Die Einstellungen müssen im von der IDE erwarteten Format mit einfachen Anführungszeichen übergeben werden; reines JSON wird von der aktuell getesteten Version hier nicht übernommen.
- Persönliche Textnotizen verwenden die vorhandene `UWWorkState`-Speicherung. Java-Quelltexte liegen getrennt im Browserspeicher der IDE. Keine Kontenanbindung oder zentrale Speicherung eingerichtet.
- **Geprüft:** Programmvorlage in der eingebetteten IDE ausgeführt und geändert; nach erneutem Öffnen der Seite waren geänderter Quelltext und die Notiz wieder vorhanden. Alle acht vollständigen Musterlösungen wurden zusammen in der Online-IDE kompiliert und ausgeführt; die Ausgaben entsprachen den Lösungen. Testeingaben danach wieder entfernt beziehungsweise auf die Vorlage zurückgesetzt.
- **Noch offen:** Datei-Export und Wiederimport für den Gerätewechsel vollständig prüfen. Der Export öffnete den Dialog zur Dateibenennung; anschließend hing die Browserautomatisierung. Ein erfolgreicher Dateiexport wird daraus ausdrücklich nicht abgeleitet.
- **Technische Grenze des Prototyps:** Beim direkten Laden der fremdgehosteten Laufzeit kann Monaco seinen Editor-Worker wegen der anderen Herkunft nicht starten und weicht auf den Hauptthread aus. Die kurzen Programme liefen im Test; Performance und mehrere gleichzeitig geöffnete Editoren sind damit noch nicht belastbar geprüft. Vor dem Unterrichtseinsatz eine festgehaltene, lokal ausgelieferte Runtime-Version mit korrekten Worker-Pfaden einrichten oder eine geeignete offizielle iframe-Bereitstellung verwenden. Dabei auch Tabletbedienung und erneuten Datei-Export/Import prüfen.
- Das ursprünglich verlinkte Paket unter `embed1.learnj.de` hatte beim Abruf einen Zertifikatsfehler. Es wurde keine Zertifikatsprüfung umgangen. Unter `www.embed.learnj.de` war das Paket erreichbar, umfasste aber etwa 105 MiB; es wurde für diesen Entwurf nicht in das Projekt übernommen.

## Präsentation: kurze Abläufe statt Ergebniseinblendungen

**Stand 10. Dezember 2026:** Die analogen Beispiele und die Gestaltung des Arbeitsbeginns sind vom Nutzer bestätigt. Die anschließend angepasste Schlussfolie bleibt zur Durchsicht. Quelle: `content/informatik/10/programmierung/variablen-kontrollstrukturen/praesentation.html`. Die Präsentation bleibt im Fuß der Unterrichtsseite verlinkt. Der Nutzer wünscht eine knappe Wiederholung mit raschem Übergang zum Üben und sichtbaren Programmabläufen. Die bisherige Fassung mit 17 Folien ist ersetzt.

Acht Folien:

| Folie | Inhalt und Anschluss |
| --- | --- |
| 1 | Titelfolie. |
| 2 | Sekunden von 5 um 2 verringern: Deklaration, Initialisierung und Zuweisung; drei weitere Datentypen kompakt daneben. Link zu Aufgabe 1. |
| 3 | Einseitig bedingte Anweisung: bei weniger als 20 % Akku „Laden!“ ausgeben, danach unabhängig vom Zweig fortsetzen. Link zu Aufgabe 2a). |
| 4 | Zweiseitig bedingte Anweisung: abhängig vom Akkustand „Laden!“ oder „Los!“ ausgeben. Link zu Aufgabe 2b). |
| 5 | `else if`: Akkustand mit zwei aufsteigenden Grenzen prüfen; „Laden!“, „Sparen!“ oder „Los!“. Link zu Aufgabe 2c). |
| 6 | `while`: Countdown von 3 auf 0, vor jedem Durchlauf erneut prüfen. Mit Startwert 0 lässt sich das vollständige Überspringen zeigen. Link zu Aufgabe 3. |
| 7 | `for`: zweimal „Blink!“ ausgeben; Initialisierung einmal, Bedingung vor jedem Durchlauf, Fortschaltung nach dem Rumpf. Link zu Aufgabe 4. |
| 8 | „Bearbeitet jetzt die Aufgaben auf der Übungsseite.“ Darunter ein dezenter Link „Übungsseite öffnen“; keine einzelnen Übungsstufen auf der Folie. |

- Code und vollständiges Struktogramm werden synchron markiert. Variablenwerte und die konkrete Bedingungsprüfung unterstützen das Verfolgen des Ablaufs; Ausgaben bleiben klein und ergänzend.
- Folienpfeile und Pfeiltasten durchlaufen dieselben umkehrbaren Ausführungsschritte. Bei `for` werden die drei Bestandteile des Schleifenkopfs getrennt hervorgehoben. Keine zusätzlichen Schritt- oder Zurücksetzen-Buttons auf den Folien.
- Die bestätigte gemeinsame Konvention steht unter [Arbeitsphasen auf Folien](../unterricht-vorbereiten.md#arbeitsphasen-auf-folien). Zuordnung der sechs Hinweise hier: Aufgabe 1, 2a), 2b), 2c), 3 und 4. Alle sechs Folien verwenden `components/presentation-heading` und `components/presentation-task-cue`; Position, Abblendung und Hervorhebungen werden zentral gestaltet. Die Beispiele, acht Folien und Ausführungsschritte bleiben unverändert.
- Die sechs Arbeitsphasenhinweise sind im Browser geprüft: während des Ablaufs verborgen, eigener abschließender Klick, Rückwärtsschritt per Pfeiltaste und Neustart nach geändertem Anfangswert; auch bei verkürztem Ablauf bleibt die Reihenfolge korrekt. Alle Erklärfolien passen bei 1280 × 720 ohne Scrollen. Hinweisposition, Abblendung und Entfernung der Ablaufmarkierung geprüft. Keine Browserfehler.
- Anfangswerte bei bedingten Anweisungen und `while` sind optional wechselbar. Ein Wechsel setzt den Ablauf auf den Anfang zurück und passt die Länge der Folien-Schrittfolge an.
- Keine separaten Aufgabenfolien, Ergebnistabellen oder Folien zu einzelnen Vergleichs- und Logikoperatoren. Diese bleiben in der Theorie nachschlagbar; die vollständigen Arbeitsaufträge stehen auf der Unterrichtsseite. Der Lehrer kann direkt nach dem Beispiel zur verlinkten Aufgabe wechseln.
- Die Steuerung aus `program-trace.js` wird auch auf den Folien verwendet. `presentation.js` bindet deren Schrittfolge an; der Generator und die Seitenhülle bleiben unverändert. Die Folien verwenden analoge Beispiele statt der Unterrichtslösungen: andere Vergleichsrichtung beim Akkustand, aufsteigende Grenzen bei `else if`, Verringern statt Erhöhen bei `while` und wiederholte Ausgabe statt Wertänderung bei `for`. Theorie und Unterricht behalten ihre bisherigen Helligkeitsbeispiele. Foliencode, passende Struktogramme und Ablaufdaten liegen gemeinsam unter `templates/components/oop-basics-examples.html`; Darstellung und Ablaufsteuerung bleiben wiederverwendet.
- Technisch geprüft: 13 Tests für Theorie- und Folienabläufe, Syntaxfarben, Objektzustände und Unteraufgabenbezeichnungen; Browserprüfung der synchronen Markierungen, beider Wege bei `if`, des Überspringens weiterer Bedingungen bei `else if`, der Rücksprünge und Null-Durchläufe bei `while` sowie sämtlicher Phasen von `for`. Vor- und Rückwärtsschritte per Pfeiltaste und geänderte Anfangswerte geprüft. Die bestehende Theoriebedienung mit ihren eigenen Buttons funktioniert weiterhin.

## Nächster Vorbereitungsschritt

Die angepasste Schlussfolie der Präsentation gemeinsam sichten. Die analogen Erklärbeispiele und die Gestaltung des Übergangs zu den Aufgaben sind bestätigt. Die Theorie beider Blöcke ist bestätigt; die jüngste Ergänzung zu `else if` bleibt zur Durchsicht. Die einseitige Sicherung ist ausgearbeitet und wartet auf die gemeinsame Durchsicht. Die technische Einbettung vor dem Einsatz mit Schülern vervollständigen und prüfen.
