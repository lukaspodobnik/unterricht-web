# Wiederholung: Variablen und Kontrollstrukturen

Stand: 8. Dezember 2026. Rahmenentscheidungen stehen in der [OOP-Planung für Informatik 10 (NTG)](oop-10-ntg.md).

## Bestätigter Rahmen

- Erste von zwei Wiederholungseinheiten; anschließend folgen Klassen und Objekte.
- Kaum sicher verfügbares Vorwissen voraussetzen. Einfache Aufgaben und ausreichend eigene Programmierzeit vorsehen.
- Beide Einheiten zusammen dürfen bis zu sechs Schulstunden beanspruchen. Eine schnellere Bearbeitung, beispielsweise in vier Schulstunden, ermöglicht den unmittelbaren Übergang zum folgenden Stoff.
- Keine zusätzliche Diagnosephase planen. Kleine Einstiegsaufgaben dienen der Wiederholung selbst.
- Die Wiederholung ist unabhängig vom späteren Lerntrainer. Die Speicherfunktionen der vorhandenen Online-IDE-Konten werden erst für das Karteikartenprojekt untersucht.
- Die Reihenfolge der fünf Theorieabschnitte ist bestätigt: Anweisungen, Variablen, Verzweigungen, bedingte Wiederholung, Zählwiederholung.
- Ein gemeinsamer einfacher Beispielzusammenhang wird im Kapitel schrittweise ausgebaut, ohne daraus eine Anwendung zu entwickeln.
- Struktogramme erst bei Verzweigungen und Schleifen einsetzen, nicht bei den einfachen Sequenzen der ersten beiden Abschnitte. Die Theorie erhält feste, nicht editierbare Codebeispiele mit manuell gesteuerter Ausführung und, sofern vorhanden, synchroner Hervorhebung im Struktogramm. Die Online-IDE wird dafür nicht eingebunden.
- Die aufklappbaren Elemente „Zum Nachvollziehen“ entfallen. Datentypen einschließlich `String` werden ohne Unterscheidung zwischen primitiven Typen und Klassen wiederholt.
- Schleifen im Struktogramm mit zusammenhängendem Kopf und linkem Steg darstellen; die obere Innenkante beginnt erst am eingerückten Rumpf. Aufbau nach dem `while-do`-Baustein von [strukto.io](https://strukto.io/), weiterhin im eigenen dezenten Design. Die Zählwiederholung zeigt ihre Schritte als entsprechende bedingte Wiederholung.
- Die Theorie dient dem eigenständigen Nachlesen und Erarbeiten ohne mündlichen Vortrag. Sie ist nicht als Arbeitsseite für den geführten Unterricht vorgesehen; dort werden Unterrichtsseite und Präsentation verwendet.

## Vorschlag für Lernziele und Umfang

**Entwurf:** Die folgenden Ziele und Beispiele sind noch nicht abgestimmt. Etwa drei Schulstunden sind eine Orientierung für den gesamten ersten Block einschließlich Übungen, keine Vorgabe für die Dauer der Theorievermittlung.

Die Schüler können am Ende der Einheit:

- den Ablauf eines kurzen Programms schrittweise nachvollziehen und seine Ausgabe bestimmen;
- einfache Variablen deklarieren, initialisieren und ihre Werte durch Zuweisungen verändern;
- einfache Bedingungen formulieren und ihren Wahrheitswert für konkrete Variablenwerte bestimmen;
- einseitige und zweiseitige Verzweigungen lesen, verändern und selbst schreiben;
- eine bedingte Wiederholung mit `while` und eine Zählwiederholung mit `for` nachvollziehen und für einfache Abläufe verwenden;
- bei Schleifen die Anzahl der Durchläufe und die abschließenden Variablenwerte bestimmen sowie eine fehlende Zustandsänderung als mögliche Ursache einer Endlosschleife erkennen;
- einen kurzen Ablauf mit passenden Variablen und Kontrollstrukturen selbstständig umsetzen und an konkreten Fällen überprüfen.

## Lernweg und Theorieentwurf

Die Theorie ist das erste vollständig ausgearbeitete Erklärmaterial. Ein erster Website-Entwurf liegt unter [content/informatik/10/theorie/variablen-kontrollstrukturen.html](../../content/informatik/10/theorie/variablen-kontrollstrukturen.html). Er ist zur gemeinsamen Durchsicht erstellt; die konkreten Formulierungen und Beispiele sind noch nicht abschließend abgestimmt.

Im ersten Entwurf spart Alice mit 12 Euro Startguthaben, 3 Euro regelmäßiger Einzahlung und einem Sparziel von 24 Euro. Der Betrag verändert sich, das Erreichen des Ziels wird geprüft, Einzahlungen werden wiederholt. Vorgegebene weitere Startwerte verdeutlichen alternative Zweige, null Schleifendurchläufe und das Überschreiten des Zielwerts. Das Beispiel verlangt weder Benutzereingaben noch eine eigene Klasse, Datenbank oder komplexe Mathematik.

| Abschnitt | Fachlicher Kern | Beispiel und Darstellung |
| --- | --- | --- |
| 1. Anweisungen und Programmablauf | Anweisungen werden der Reihe nach ausgeführt; eine Ausgabe zeigt den Wert zum Zeitpunkt des Aufrufs. | Zwei Ausgaben: `12` und `12 + 3`. Ausgeführte Zeile und bisherige Ausgabe gemeinsam zeigen, zunächst ohne Variable und ohne Struktogramm. Die Ausgabefunktion wird als vorgegebener Aufruf verwendet. |
| 2. Variablen und Zuweisungen | Typ, Name und Wert; Deklaration und Initialisierung; rechte Seite auswerten, danach den Wert zuweisen. | `int guthaben = 12;` und `guthaben = guthaben + 3;`. Den Wechsel von 12 auf 15 zeigen. `=` ausdrücklich als Zuweisung erklären. Mit `int` beginnen; weitere Typen nur knapp und bei Bedarf aufgreifen. |
| 3. Bedingungen und Verzweigungen | Vergleiche ergeben `true` oder `false`; `if` führt einen Block abhängig von einer Bedingung aus; `else` ergänzt die Alternative. | `guthaben >= sparziel`. Beide Fälle und den Grenzfall `guthaben == sparziel` mit konkreten Werten durchgehen. `=` und `==` unterscheiden. Einfache Verknüpfungen mit `&&`, `||` und `!` anschließend an kleinen Beispielen wiederholen. |
| 4. Bedingte Wiederholung | `while`: Bedingung vor jedem Durchlauf prüfen, Rumpf ausführen, erneut prüfen; null Durchläufe sind möglich. | Regelmäßig drei Euro einzahlen, solange das Sparziel noch nicht erreicht ist. Guthaben und Bedingungswert pro Prüfung verfolgen. Zeigen, warum sich der relevante Zustand ändern muss. |
| 5. Zählwiederholung | `for`: Initialisierung einmal, Bedingung vor jedem Durchlauf, Fortschaltung nach dem Rumpf. Für eine bekannte Anzahl von Wiederholungen verwenden. | Vier Einzahlungen durchführen. Den Ablauf mit einer entsprechenden `while`-Schleife verbinden und die vier Durchläufe einzeln verfolgen. Die Kurzschreibweise `woche++` unmittelbar erklären. |

Die beiden letzten Abschnitte verwenden möglichst dieselbe einfache Aktion. So liegt die neue Anforderung auf der Steuerung der Wiederholung. Die Begriffe „bedingte Wiederholung“ und „Zählwiederholung“ beschreiben hier die betrachteten Einsatzfälle; auch eine `for`-Schleife besitzt eine Bedingung.

## Vorschlag für Darstellung und Übung

- Zu jedem neuen Konstrukt zunächst ein vollständig erklärtes, kurzes Beispiel zeigen. Code, Variablenwerte und Ausgabe räumlich zusammenhalten.
- Die interaktive Darstellung zeigt jeweils den gerade ausgeführten Schritt und den Zustand danach. Code, Variablenwerte, Ausgabe und ab Abschnitt 3 auch das Struktogramm werden gemeinsam aktualisiert. „Zurück“ nimmt genau einen Schritt zurück; „Von vorn“ stellt den Ausgangszustand wieder her. Ein Wechsel zwischen vorgegebenen Startwerten beginnt den betreffenden Ablauf neu.
- Kurze Vorhersagen zu Ausgabe, Zweig oder Anzahl der Durchläufe direkt mit dem jeweiligen Beispiel verbinden. Diese Aufgaben gehören zur Erarbeitung, nicht zu einem separaten Diagnoseblock.
- Anschließend Beispiele gezielt verändern, danach kleine ähnliche Abläufe selbst schreiben. Funktionierende Beispiele und Musterlösungen zugänglich machen.
- Besonders `=` gegenüber `==`, das Lesen und Verändern von Variablenwerten, Schleifengrenzen und die Reihenfolge der Schleifenschritte erklären. Keine umfangreiche Fehlerliste voranstellen.
- Einen ausführbaren Programmrahmen vorgeben. Klassenaufbau, Methodendefinitionen und Eingabeverarbeitung sind hier keine zusätzliche Anforderung.

## Vorschlag für die Sicherung

Eine kompakte Referenz mit Zuweisung, Bedingungen, `if`/`else`, `while` und `for` sowie jeweils einem sehr kleinen Beispiel vorsehen. Einen Zustandsverlauf aufnehmen, wenn er auf der vorgesehenen A4-Seite ausreichend lesbar bleibt. Die ausführlichen Ablaufdarstellungen gehören in die Theorie. Die endgültige Auswahl folgt bei deren Ausarbeitung.

## Prüfung der Online-IDE-Kompatibilität

Am 8. Dezember 2026 wurden alle sechs ausführbaren Beispiele mit sämtlichen vorgegebenen Startwerten (zwölf Varianten) im öffentlichen [Online-IDE-Programmfenster auf learnj.de](https://learnj.de/doku.php?id=leere_ide:start) ausgeführt. Ergänzend wurden die verwendeten Datentypen, ganzzahlige Division und logische Operatoren geprüft. Der Editor meldete keine Fehler; die Ausgaben entsprachen den erwarteten Ergebnissen. Die Prüfung umfasst die Beispiele dieser Theorieseite, nicht die spätere Einbettung oder Datenbankanbindung.

`System.out.println` und Anweisungen außerhalb einer Klasse sind in dieser IDE zulässig; dies bestätigt auch die [offizielle Übersicht der Unterschiede zu Java](https://learnj.de/doku.php?id=unterschiede_zu_java:start). Bei neuen Konstrukten zusätzlich in der Online-IDE prüfen: Ein erfolgreicher Lauf mit gewöhnlichem Java allein belegt ihre Kompatibilität nicht.

## Nächster Vorbereitungsschritt

Den ersten Theorieentwurf gemeinsam durchsehen und insbesondere Umfang, Sprache, Struktogramme und Schrittfolge abstimmen. Präsentation und vollständige Aufgabenreihe werden anschließend daraus nach dem [allgemeinen Vorbereitungsablauf](../unterricht-vorbereiten.md) entwickelt. Eine Sicherung ist noch nicht umgesetzt.
