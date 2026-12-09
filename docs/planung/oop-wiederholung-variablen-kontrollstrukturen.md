# Wiederholung: Variablen und Kontrollstrukturen

Stand: 9. Dezember 2026. Rahmenentscheidungen stehen in der [OOP-Planung für Informatik 10 (NTG)](oop-10-ntg.md).

## Bestätigter Rahmen

- Erste von zwei Wiederholungseinheiten; anschließend folgen Klassen und Objekte.
- Kaum sicher verfügbares Vorwissen voraussetzen. Einfache Aufgaben und ausreichend eigene Programmierzeit vorsehen.
- Beide Einheiten zusammen dürfen bis zu sechs Schulstunden beanspruchen. Eine schnellere Bearbeitung, beispielsweise in vier Schulstunden, ermöglicht den unmittelbaren Übergang zum folgenden Stoff.
- Keine zusätzliche Diagnosephase planen. Kleine Einstiegsaufgaben dienen der Wiederholung selbst.
- Die Wiederholung ist unabhängig vom späteren Lerntrainer. Die Speicherfunktionen der vorhandenen Online-IDE-Konten werden erst für das Karteikartenprojekt untersucht.
- Auf der Unterrichtsseite keine Lösungen, Tipps oder zusätzlichen Hinweise anbieten. Die zusätzlichen Aufgaben in der Ansicht „Übung“ behalten unmittelbar zugängliche Lösungen; bei der Wahr/Falsch-Tabelle ersetzt die Prüfung eine separate Musterlösung. Der Hinweis „Programme speichern und mitnehmen“ entfällt.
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

**Erneut vereinfachter Entwurf zur Durchsicht:** Vier Abschnitte statt fünf. Das Variablenbeispiel steht wie die übrigen Codebeispiele links, die Erklärung rechts. Die Erklärung beginnt auf Höhe des eigentlichen Codeblocks, unterhalb der Beschriftung „Java“. Die Begriffe Deklaration, Initialisierung und Zuweisung sind als kurze Stichpunkte formuliert. Die beiden zusätzlichen Hinweise zur while-Schleife sind auf Wunsch entfernt. Die bisherigen fünf Ablaufbeispiele bleiben erhalten, aber ohne äußeren Rahmen, zusätzliche Beispieltitel und Schritterklärungen. Variablen und Ausgaben sind kompakter. Syntax- und Bedienhinweise sind entfernt. Vergleichsoperatoren und logische Operatoren stehen in zwei Tabellen nebeneinander; jeder Operator hat eine eigene Zeile. Die fachlichen Erklärungen zu Variablen und zum Ablauf der Kontrollstrukturen bleiben erhalten. Die Struktogramme zeigen nur die jeweilige Kontrollstruktur, nicht die Initialisierung und abschließende Ausgabe des gesamten Programms. Die neue Darstellung ist noch nicht abschließend abgestimmt.

**Beispielkontext, grundsätzlich positiv aufgenommen; noch anpassbar:** Helligkeit eines Scheinwerfers für eine Klassenparty. Ausgangswert 20 Prozent, Erhöhung um jeweils 15 Prozentpunkte, Schwelle 80 Prozent. Die Beispiele berechnen zunächst nur Werte und geben Meldungen aus; eine sichtbare Lichtsimulation ist nicht umgesetzt. Gegenüber dem bisherigen Sparbeispiel wurden nur Namen, Werte und kurze Abläufe geändert, keine neuen Java-Sprachkonstrukte eingeführt.

| Abschnitt | Fachlicher Kern | Beispiel und Darstellung |
| --- | --- | --- |
| 1. Anweisungen und Variablen | Sequenz, Typ, Name, Anfangswert, Zuweisung und Ausgabe; vier Datentypen. | Ein vierzeiliges Beispiel: Helligkeit ausgeben, erhöhen und erneut ausgeben. Ohne Struktogramm und ohne zusätzliche Syntaxerklärungen. |
| 2. Bedingte Anweisungen | Wahrheitswerte, Vergleiche, logische Operatoren, `if` und `if`–`else`. | Meldungen abhängig von `helligkeit >= 80`; „Fertig.“ wird anschließend auf jedem Weg ausgegeben. Startwerte 20, 80 und 90. Struktogramme beschränken sich auf Bedingung und Zweige. |
| 3. Bedingte Wiederholung | `while`: vor jedem Durchlauf prüfen; abhängig vom Startwert unterschiedlich viele Durchläufe. | Helligkeit bis mindestens 80 erhöhen. Startwerte 20, 80 und 75 zeigen mehrere Durchläufe, null Durchläufe und ein Überschreiten der Schwelle. |
| 4. Zählwiederholung | `for`: einmal initialisieren, vor jedem Durchlauf prüfen, nach dem Rumpf fortschalten. | Helligkeit viermal erhöhen. Schlichtes Struktogramm „Wiederhole 4-mal“. Die drei Teile des Schleifenkopfs werden einzeln hervorgehoben und knapp erklärt. |

Die beiden letzten Abschnitte verwenden möglichst dieselbe einfache Aktion. So liegt die neue Anforderung auf der Steuerung der Wiederholung. Die Begriffe „bedingte Wiederholung“ und „Zählwiederholung“ beschreiben hier die betrachteten Einsatzfälle; auch eine `for`-Schleife besitzt eine Bedingung.

## Vorschlag für Darstellung und Übung

- Zu jedem neuen Konstrukt zunächst ein vollständig erklärtes, kurzes Beispiel zeigen. Code, Variablenwerte und Ausgabe räumlich zusammenhalten.
- Die interaktive Darstellung zeigt jeweils den gerade ausgeführten Schritt und den Zustand danach. Code, Variablenwerte, Ausgabe und ab Abschnitt 2 auch das Struktogramm werden gemeinsam aktualisiert. „Zurück“ nimmt genau einen Schritt zurück; „Von vorn“ stellt den Ausgangszustand wieder her. Ein Wechsel zwischen vorgegebenen Startwerten beginnt den betreffenden Ablauf neu.
- Kurze Vorhersagen zu Ausgabe, Zweig oder Anzahl der Durchläufe direkt mit dem jeweiligen Beispiel verbinden. Diese Aufgaben gehören zur Erarbeitung, nicht zu einem separaten Diagnoseblock.
- Anschließend Beispiele gezielt verändern, danach kleine ähnliche Abläufe selbst schreiben. Funktionierende Programmvorlagen anbieten; Tipps und Lösungen entfallen auf der Unterrichtsseite. Unterstützung erfolgt bei Bedarf im Unterrichtsgespräch.
- Das Lesen und Verändern von Variablenwerten, Schleifengrenzen und die Reihenfolge der Schleifenschritte erklären. Keine zusätzlichen Syntaxerklärungen in die Theorie aufnehmen; bei tatsächlichen Schwierigkeiten in der Aufgabenbearbeitung gezielt unterstützen.
- Einen ausführbaren Programmrahmen vorgeben. Klassenaufbau, Methodendefinitionen und Eingabeverarbeitung sind hier keine zusätzliche Anforderung.

## Vorschlag für die Sicherung

Eine kompakte Referenz mit Zuweisung, Bedingungen, `if`/`else`, `while` und `for` sowie jeweils einem sehr kleinen Beispiel vorsehen. Einen Zustandsverlauf aufnehmen, wenn er auf der vorgesehenen A4-Seite ausreichend lesbar bleibt. Die ausführlichen Ablaufdarstellungen gehören in die Theorie. Die endgültige Auswahl folgt bei deren Ausarbeitung.

## Prüfung der Online-IDE-Kompatibilität

Am 8. Dezember 2026 wurden die ursprünglich sechs ausführbaren Beispiele des Spar-Kontexts mit sämtlichen vorgegebenen Startwerten (zwölf Varianten) im öffentlichen [Online-IDE-Programmfenster auf learnj.de](https://learnj.de/doku.php?id=leere_ide:start) ausgeführt. Ergänzend wurden die verwendeten Datentypen, ganzzahlige Division und logische Operatoren geprüft. Der Editor meldete keine Fehler; die Ausgaben entsprachen den erwarteten Ergebnissen. Diese Prüfung bezieht sich auf den damaligen Stand, nicht auf die spätere Einbettung oder Datenbankanbindung. Die überarbeiteten Beispiele zur Helligkeit verwenden dieselben bereits geprüften Sprachkonstrukte; ein erneuter Lauf dieser Fassung in der Online-IDE wurde noch nicht durchgeführt. Die fest hinterlegten Abläufe werden mit automatisierten Tests geprüft. Browserprüfungen decken Startwertwechsel, Vor-/Rückwärtsschritte, Zurücksetzen, Syntaxfarben und die responsive Darstellung ab.

Anweisungen außerhalb einer Klasse sind in dieser IDE zulässig; dies bestätigt auch die [offizielle Übersicht der Unterschiede zu Java](https://learnj.de/doku.php?id=unterschiede_zu_java:start). Am 9. Dezember wurde die gewünschte Kurzform `println(...)` direkt in der eingebetteten Online-IDE geprüft: Ausgabe von `int`, `double`, `String` und `boolean` sowie alle zwölf Bedingungen der neuen Wahr/Falsch-Tabelle. Die Programme kompilierten fehlerfrei und lieferten die erwarteten Ausgaben. Bei neuen Konstrukten zusätzlich in der Online-IDE prüfen: Ein erfolgreicher Lauf mit gewöhnlichem Java allein belegt ihre Kompatibilität nicht.

## Unterrichtsentwurf

**Erster Unterrichtsentwurf, noch nicht didaktisch abgestimmt.** Die Theorie beider Wiederholungsblöcke ist inzwischen bestätigt. Der bereits ausgearbeitete Unterrichtsteil des ersten Blocks steht damit als Nächstes zur gemeinsamen Durchsicht an.

Quelle: `content/informatik/10/programmierung/variablen-kontrollstrukturen.html`. Die Unterrichtsseite enthält sämtliche Aufträge, Programmvorlagen und Eingabefelder für Vorhersagen. Lösungen, aufklappbare Tipps, zusätzliche Bedienhinweise und Hilfskommentare in den Programmvorlagen sind entfernt. Sie setzt kein vorheriges Lesen der Theorie voraus. Der Lichtshow-Kontext bleibt bestehen.

| Aufgabe | Tätigkeit und neue Anforderung |
| --- | --- |
| 1 · Ein Programm verändern | Zwei Ausgaben vorhersagen, Programm ausführen, Anfangswert und Erhöhung ändern, weitere Zuweisung und Ausgabe ergänzen. |
| 2 · Variablen deklarieren und initialisieren | Vier Anfangswerte passenden Datentypen zuordnen, Variablen deklarieren und initialisieren; Werte ausgeben und einen Wert verändern. |
| 3 · Auf Bedingungen reagieren | Einseitig bedingte Anweisung an Grenzfällen untersuchen; `else` ergänzen; anschließend zwei Bedingungen mit `&&` verbinden. |
| 4 · Bis zum Ziel wiederholen | `while` mit drei Startwerten nachvollziehen, Zwischenwerte ausgeben, null Durchläufe und Überschreiten des Zielwerts erklären. |
| 5 · Eine feste Anzahl wiederholen | Vorgegebene `for`-Schleife verändern; eine Ausgabe im Schleifenrumpf von einer abschließenden Ausgabe unterscheiden. |
| 6 · Einen Ablauf selbst schreiben | Eine Zählwiederholung mit drei Fällen durch `if`, `else if` und `else` selbst schreiben: unter 60, ab 60 bis unter 100, ab 100. |

**Überarbeitung vom 9. Dezember:** Aufgabe 1 erhält zwei einzelne Ausgabefelder, Aufgabe 4 eine Tabelle für Durchlaufzahl und Endwert bei den Startwerten 20, 80 und 75. Diese Vorhersagen werden nicht automatisch geprüft; der Abgleich erfolgt durch Ausführen und Besprechen. Die neuen Felder verwenden die vorhandene Arbeitsstand-Speicherung. Bisherige Freitexteinträge werden nicht automatisch in die neuen Felder aufgeteilt. Die letzte Teilaufgabe von Aufgabe 3 verwendet vier Testfälle (79/80 jeweils mit `true`/`false`). Aufgabe 6 greift die mehrfache Fallunterscheidung aus der Theorie und der Übungsaufgabe 9 auf. Die sechs Aufgaben- und Workspace-IDs bleiben erhalten.

**Geprüft:** Acht beschriftete Eingabefelder, keine Tipps oder Musterlösungen auf der Unterrichtsseite, Wiederherstellung eines neuen Ausgabefelds nach Neuladen und Tabellenansicht bei 820 Pixel Breite ohne Seitenüberlauf. Testeinträge wurden wieder entfernt.

Die zusätzlichen Aufgaben stehen inzwischen in der eigenen Ansicht „Übung“: neun Aufgaben in den Stufen Basis, Standard und Vertiefung. Die bisherigen Zusatzaufgaben zum Dimmen und Begrenzen sind dort als Aufgabe 4 bzw. 7 enthalten. Die Übungsaufgaben besitzen direkt abrufbare Lösungen oder, bei der Wahr/Falsch-Tabelle, eine eindeutige Rückmeldung durch die Prüfung. Struktogramme stehen auf der Unterrichtsseite bei den vorgegebenen bedingten Anweisungen und Schleifen; einfache Sequenzen erhalten keines.

**Basis · Aufgabe 2:** Zwölf Bedingungen mit Vergleichen, `&&`, `||` und `!` werden in einer Wahr/Falsch-Tabelle ausgewertet. Pro Zeile lässt sich genau eine Antwort auswählen. Eine gemeinsame Liste im Inhalt liefert die Tabellenzeilen und Prüfdaten. Die separate Musterlösung ist auf Wunsch entfernt, da die Prüfung bei zwei möglichen Antworten bereits eindeutig auflöst. Der Baustein `components/boolean-table` bindet die Auswahl an den vorhandenen Arbeitsstand an; damit ist sie auch Bestandteil des bestehenden Exports/Imports. Keine Änderung am Generator oder am gemeinsamen Speicherformat. Im Browser geprüft: offene, falsche und richtige Antworten, Korrektur ohne veraltete Rückmeldung, Zurücksetzen, Wiederherstellung nach Neuladen und Tastaturbedienung. Bei 820 Pixel Breite entsteht kein horizontaler Seitenüberlauf; die Auswahlflächen sind mindestens 44 Pixel hoch.

**Basis · Aufgaben 1 und 3:** In Aufgabe 1 werden Ausgaben direkt neben der jeweiligen `println`-Anweisung eingetragen und geprüft; die zusätzliche freie Tabelle zu Zwischenwerten entfällt. Aufgabe 3 enthält auf Wunsch nur noch die zwei prüfbaren Felder für Durchlaufzahl und Endwert; das mehrzeilige Ausgabefeld entfällt. Der Programmcode wird dort wieder als kompakter Codeblock angezeigt. Der Baustein `components/output-exercise` erhält Codezeilen, Felder, Sollwerte und Erläuterung aus der Inhaltsdatei. Die Prüfung erhält die Reihenfolge und leere Innenzeilen; äußere Leerzeichen und Windows-Zeilenumbrüche werden toleriert. Lösungen mit kurzer Erläuterung bleiben bei diesen beiden Aufgaben zugänglich. Eingaben verwenden die vorhandene `UWWorkState`-Anbindung und werden daher mit dem Arbeitsstand gespeichert und exportiert. Browserprüfung: leere, falsche und richtige Antworten, vertauschte Reihenfolge, Korrektur ohne veraltete Rückmeldung sowie Wiederherstellung nach Neuladen.

**Übungsfolge, weiter überarbeitet:** Aufgabe 4 enthält nur noch den Startwert 90; der zusätzliche Test mit 25 entfällt auch in der Musterlösung. „Zeiten addieren“ ist jetzt Aufgabe 5, der Countdown Aufgabe 6. Aufgaben- und Workspace-IDs bleiben beim Tauschen erhalten. Aufgabe 9 verlangt die Fallunterscheidung mit `if`, `else if` und abschließendem `else`; die Musterlösung verwendet dieselbe Form.

**Theorieergänzung zur Durchsicht:** Unter „Bedingte Anweisungen“ ergänzt „Mehrere Fälle unterscheiden“ den Ablauf von `if`–`else if`–`else`. Ein kurzer Absatz, Code und verschachteltes Struktogramm zeigen die erste zutreffende Bedingung; ein sechstes Ablaufbeispiel verwendet dieselbe Schrittsteuerung wie die bisherigen Beispiele. Die Startwerte 20, 40, 60, 79 und 80 decken alle drei Fälle und wichtige Grenzen ab. Automatisierte Ablaufprüfungen decken zusätzlich 41 und 100 ab und prüfen, dass nach dem ersten Treffer die zweite Bedingung übersprungen wird. Im Browser sind alle drei Fälle, ein Rückwärtsschritt und die Tabletansicht bei 820 Pixel Breite geprüft. Die überarbeitete Musterlösung zu Aufgabe 9 wurde in der eingebetteten Online-IDE fehlerfrei ausgeführt; zu 20, 40, 60, 80 und 100 erscheinen schwach, schwach, mittel, stark und stark. Testeingaben wurden anschließend entfernt beziehungsweise auf den vorherigen Quelltext zurückgesetzt.

Als erste zeitliche Orientierung: Aufgaben 1–2, Aufgaben 3–4 und Aufgaben 5–6 jeweils in ungefähr einer Schulstunde einschließlich Besprechung. Diese Aufteilung ist kein festgelegter Unterrichtsverlauf. Insbesondere die letzte Teilaufgabe von Aufgabe 3 lässt sich erst nach der Durchsicht hinsichtlich Schwierigkeit und Zeitbedarf beurteilen.

### Einbettung der Online-IDE – Prototyp

- Ein kleiner OOP-Baustein unter `web/js/java-workspaces.js` öffnet bei Bedarf einen Editor pro Aufgabe. Die unveränderliche Programmvorlage dient zugleich als Startcode; sie wird nicht doppelt gepflegt. Der Generator und die gemeinsame Seitenhülle wurden nicht verändert.
- Die aktuelle Embedded-Version wird von `https://learnj.de/javaonline/` geladen. Beim Test meldete sie Version 2.3.1 vom 8. Dezember 2026. Grundlage sind die [offizielle Einbettungsanleitung](https://learnj.de/doku.php?id=onlineide:integration:start) und die dort dokumentierte Konfiguration.
- Jede Aufgabe besitzt eine eigene stabile Workspace-ID. Browserinterne Wiederherstellung ist aktiviert. Die Einstellungen müssen im von der IDE erwarteten Format mit einfachen Anführungszeichen übergeben werden; reines JSON wird von der aktuell getesteten Version hier nicht übernommen.
- Persönliche Textnotizen verwenden die vorhandene `UWWorkState`-Speicherung. Java-Quelltexte liegen getrennt im Browserspeicher der IDE. Keine Kontenanbindung oder zentrale Speicherung eingerichtet.
- **Geprüft:** Programmvorlage in der eingebetteten IDE ausgeführt und geändert; nach erneutem Öffnen der Seite waren geänderter Quelltext und die Notiz wieder vorhanden. Alle acht vollständigen Musterlösungen wurden zusammen in der Online-IDE kompiliert und ausgeführt; die Ausgaben entsprachen den Lösungen. Testeingaben danach wieder entfernt beziehungsweise auf die Vorlage zurückgesetzt.
- **Noch offen:** Datei-Export und Wiederimport für den Gerätewechsel vollständig prüfen. Der Export öffnete den Dialog zur Dateibenennung; anschließend hing die Browserautomatisierung. Ein erfolgreicher Dateiexport wird daraus ausdrücklich nicht abgeleitet.
- **Technische Grenze des Prototyps:** Beim direkten Laden der fremdgehosteten Laufzeit kann Monaco seinen Editor-Worker wegen der anderen Herkunft nicht starten und weicht auf den Hauptthread aus. Die kurzen Programme liefen im Test; Performance und mehrere gleichzeitig geöffnete Editoren sind damit noch nicht belastbar geprüft. Vor dem Unterrichtseinsatz eine festgehaltene, lokal ausgelieferte Runtime-Version mit korrekten Worker-Pfaden einrichten oder eine geeignete offizielle iframe-Bereitstellung verwenden. Dabei auch Tabletbedienung und erneuten Datei-Export/Import prüfen.
- Das ursprünglich verlinkte Paket unter `embed1.learnj.de` hatte beim Abruf einen Zertifikatsfehler. Es wurde keine Zertifikatsprüfung umgangen. Unter `www.embed.learnj.de` war das Paket erreichbar, umfasste aber etwa 105 MiB; es wurde für diesen Entwurf nicht in das Projekt übernommen.

## Präsentationsentwurf vom 9. Dezember 2026

**Entwurf zur gemeinsamen Durchsicht, noch nicht didaktisch bestätigt.** Quelle: `content/informatik/10/programmierung/variablen-kontrollstrukturen/praesentation.html`. Die Präsentation ist im Fuß der Unterrichtsseite verlinkt.

18 Folien: Titelfolie, zehn Erklärfolien, sechs Aufgabenfolien und ein Übergang zur Übungsseite. Vor jeder Arbeitsphase steht mindestens ein Erklärbeispiel:

| Vor Aufgabe | Erklärfolien |
| --- | --- |
| 1 | Eine Variable verändern: Deklaration/Initialisierung, Zuweisung und Ausgabe. |
| 2 | Datentypen mit kurzen Deklarationsbeispielen. |
| 3 | Vergleiche; einseitig und zweiseitig bedingte Anweisung; logische Operatoren. |
| 4 | Bedingte Wiederholung mit drei Durchläufen. |
| 5 | Zählwiederholung mit Zählvariable und Ausgaben. |
| 6 | Mehrere Fälle mit `else if`; eine bedingte Anweisung innerhalb einer Schleife. |

- Die Erklärbeispiele sind kürzer als die anschließenden Aufgaben und verwenden überwiegend andere Werte. Ergebnisse und Wahrheitswerte lassen sich zum gemeinsamen Nachvollziehen schrittweise einblenden.
- Die Aufgabenfolien enthalten kurze Arbeitsaufträge, vorgegebenen Startcode oder Anforderungen; keine ausgearbeiteten Aufgabenlösungen. Aufgabenbezüge stehen im Folienkopf und verlinken den vollständigen Auftrag auf der Unterrichtsseite.
- Code steht links, Struktogramme oder Ergebnisse rechts bzw. direkt darunter. Ein kurzer Kernsatz erklärt jeweils den Ablauf der Kontrollstruktur.
- Die bestehende Foliensteuerung übernimmt Einblendungen, Rückwärtsschritte und Folienwechsel. Der Entwurf zeigt schrittweise Ergebnisse, noch keine synchron zur Theorie markierte Ausführung einzelner Codezeilen.
- Gemeinsame Programmvorlagen liegen unter `templates/components/oop-basics-code.html`, die neuen Erklärbeispiele unter `templates/components/oop-basics-examples.html`. Keine Änderung am Generator, an der gemeinsamen Foliensteuerung oder der Seitenhülle.
- Im Browser geprüft: alle 18 Folien bei 1280 × 720 ohne notwendiges Scrollen, Einblendungen, Vor- und Rückwärtsschritte per Pfeiltaste sowie der Zugang über die Unterrichtsseite. Alle sieben ausführbaren Erklärprogramme wurden in der eingebetteten Online-IDE fehlerfrei ausgeführt; die Ausgaben entsprechen den Folien. Anschließend wurde der vorherige Quelltext wiederhergestellt.

## Nächster Vorbereitungsschritt

Präsentationsentwurf und zugehörigen Unterricht hinsichtlich Erklärung vor der Aufgabe, Umfang und Schwierigkeitsanstieg gemeinsam besprechen. Die Theorie beider Blöcke ist bestätigt; die jüngste Ergänzung zu `else if` bleibt zur Durchsicht. Die Sicherung enthält weiterhin nur den gemeinsamen A4-Rahmen. Die technische Einbettung vor dem Einsatz mit Schülern vervollständigen und prüfen.
