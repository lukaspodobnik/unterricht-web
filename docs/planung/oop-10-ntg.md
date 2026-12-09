# Informatik 10 (NTG): OOP – Rahmenplanung

Stand: 9. Dezember 2026. Dieses Dokument hält die Entscheidungen aus der gemeinsamen Planung fest. Noch nicht abgestimmte Einzelheiten sind ausdrücklich als Vorschlag oder offen gekennzeichnet. Die technische Umsetzung ist damit nicht bereits erfolgt.

Grundlage für die Vorbereitung einzelner Einheiten ist der [vereinbarte Vorbereitungsablauf](../unterricht-vorbereiten.md). Die Lehrpläne `INF09-NTG_LPP.pdf` und `INF10-NTG_LPP.pdf` dienen als fachliche Referenz.

## Reihenfolge der Vorbereitung

Zuerst die eigenständige Wiederholung der Programmiergrundlagen aus Jahrgangsstufe 9 ausarbeiten. Sie muss keinen Programmcode für die spätere Anwendung hervorbringen.

Anschließend die Anwendung und den weiteren Lernbereich vorbereiten:

1. Den kleinsten sinnvollen Funktionsumfang und die groben Lernschritte festlegen.
2. Die Lehrplaninhalte den Lernschritten zuordnen und prüfen, welche davon sich im Anwendungskontext sinnvoll erarbeiten lassen.
3. Die entscheidenden technischen Übergänge mit einem kleinen lauffähigen Beispiel erproben: eingebettetes Java-Programm, Bedienoberfläche und SQLite-Anbindung. Die spätere Nutzung als herunterladbare Anwendung früh auf grundsätzliche Machbarkeit prüfen; die eigentliche Paketierung folgt später.
4. Eine kleine, vollständige und funktionierende Referenzanwendung entwickeln. Der Umfang bleibt auf das vereinbarte Unterrichtsziel begrenzt.
5. Daraus getestete Zwischenstände und Unterrichtseinheiten ableiten. Die Reihenfolge folgt den Lernproblemen; die Aufgaben sollen nicht nur aus Lücken im fertigen Programm bestehen.
6. Die einzelnen Einheiten nach dem allgemeinen Vorbereitungsablauf ausarbeiten: Lernziele und Lernweg, Sicherungskonzept, Theorie, Präsentation und Arbeitsaufträge, Übungen und Prüfung des Ablaufs.

## Bestätigte Rahmenentscheidungen

### Ausgangslage und Wiederholung

- Die Inhalte aus Jahrgangsstufe 9 gelten als behandelt, aber kaum noch sicher verfügbar. Die Schüler besitzen Konten für die Online-IDE; deren konkrete Verwendung in Jahrgangsstufe 9 ist weiterhin nicht gesichert.
- Für die Wiederholung zunächst bis zu sechs Schulstunden vorsehen, ungefähr zwei bis drei Wochen. Die Dauer ist flexibel: Wenn beide Einheiten nach vier Schulstunden abgeschlossen sind, geht der Unterricht mit dem folgenden Stoff weiter. Niedrig ansetzen und genügend Zeit zum eigenen Programmieren lassen.
- Keine gesonderte Diagnosephase und keine eigens zur Beurteilung des Unterstützungsbedarfs geplanten Einstiegsaufgaben vorsehen. Kleine Einstiegsaufgaben bleiben als regulärer Teil der Wiederholung sinnvoll.
- Schwerpunkte sind Variablen, einfache Kontrollstrukturen, Klassen anhand gegebener Klassendiagramme, Methoden und das Erzeugen und Verwenden von Objekten.
- Vererbung erst später gezielt aufgreifen; sie gehört nicht zum ausführlichen Einstieg in die Wiederholung.
- Die Wiederholung darf kleine, unabhängige Beispiele verwenden. Der Lerntrainer beginnt anschließend.

### Durchgehende Anwendung

- Im weiteren OOP-Lernbereich schrittweise einen kleinen, nützlichen Lerntrainer entwickeln: ein selbst programmiertes Karteikartensystem für schulische Inhalte.
- Ein Spiel ist für diesen Lernbereich nicht vorgesehen; dafür kommt der spätere Lernbereich „Projekt“ infrage.
- Einfach beginnen. Zusätzliche Funktionen dürfen später hinzukommen, wenn sie fachlich und zeitlich sinnvoll sind.
- Technische Aufgaben außerhalb des Lehrplans, insbesondere die Datenbankanbindung, werden vorgegeben. Sie dürfen die Java- und OOP-Inhalte nicht verdrängen.
- SQL wurde bereits behandelt. Eigene Tabellen wurden bisher nicht angelegt; eine spätere Doppelstunde dazu ist eine mögliche Ergänzung, noch keine ausgearbeitete Einheit.

### Arbeitsumgebung und Programmstände

- Die Online-IDE von Martin Pabst ist für Java vorgesehen und soll in die eigene Website eingebettet werden. Die konkrete Einbindung muss noch erprobt werden.
- Die vorhandenen Online-IDE-Konten später beim Karteikartenprojekt als mögliche Speicherlösung prüfen: für eigene Quelltexte und gegebenenfalls für die Datenbank. Die Verfügbarkeit dieser Funktionen in der eingebetteten IDE ist nicht geklärt. Diese Untersuchung ist keine Voraussetzung für die Wiederholungsstunden.
- Die Website bleibt der zentrale Arbeitsort. Im Unterricht sollen die Schüler Programme dort ausführen können, ohne Kommandozeile oder eigene Build-Einrichtung.
- Jeder neue Unterrichtsblock beginnt mit einem vorgegebenen, getesteten Ausgangsstand. Dieser kann die Musterlösung des vorangegangenen Blocks einschließlich der nun benötigten Vorgaben enthalten.
- Eigene Lösungen werden nicht automatisch in den nächsten Block übernommen oder mit neuen Vorgaben zusammengeführt. So bleiben die Übungen überschaubar und alle Schüler haben eine gemeinsame Grundlage.
- Musterlösungen sollen nach den Einheiten zugänglich sein. Eigene Bearbeitungen und Musterlösungen müssen unterscheidbar bleiben.
- Ein neuer Unterrichtsblock ist nicht mit einem erneuten Öffnen derselben Aufgabe gleichzusetzen: Das Speichern und Wiederaufnehmen einer laufenden Bearbeitung muss bei der IDE-Integration geklärt werden. Export und Import sind ebenfalls noch technisch offen.

### Datenbank und späteres Endprodukt

- Vorerst keine eigene Nutzerverwaltung, persönlichen Zugangscodes, zentrale Schülerdatenbank oder eigenen Server einführen. Ein Hostingwechsel ist dafür aktuell nicht vorgesehen. Die spätere Prüfung der bereits vorhandenen Online-IDE-Konten bleibt davon unberührt.
- Bei Bedarf vorbereitete SQLite-Dateien mit den Aufgaben auf der Website bereitstellen. Geplant ist eine veränderbare Kopie im Browser; Änderungen dieser Übungsdatenbank sollen nicht dauerhaft gespeichert werden.
- Die Verbindung zwischen dem eingebetteten Java-Programm und SQLite wird vollständig vorgegeben und muss noch entwickelt beziehungsweise erprobt werden. Eine bereitgestellte SQLite-Datei allein stellt diese Verbindung nicht her.
- Flüchtige Datenbankinhalte und eigene Java-Quelltexte sind unterschiedliche Arbeitsstände. Der Verzicht auf dauerhafte Datenbankänderungen bedeutet nicht, dass die eigene Programmierarbeit verworfen werden soll.
- Als Endprodukt ist eine herunterladbare Windows-Anwendung gewünscht, die ihre SQLite-Daten lokal dauerhaft speichert. Die Verpackung als EXE wird erst bei der Vorbereitung der letzten Stunden konkret ausgearbeitet.
- Ein direkter EXE-Export aus der Online-IDE wird nicht vorausgesetzt. Laufzeit, Übertragbarkeit des Programms und Speicherung der lokalen Datenbank sind noch zu prüfen.

## Wiederholung: bestätigte Gliederung

**Bestätigt:** Zwei aufeinander aufbauende Website-Einheiten mit den Schwerpunkten „Variablen und Kontrollstrukturen“ sowie „Klassen und Objekte“. Jeweils etwa drei Schulstunden dienen als flexible Orientierung, nicht als zu füllende Mindestdauer. Die folgende Konkretisierung der Inhalte und Abschlussziele bleibt ein Entwurf.

| Einheit | Schwerpunkt | Angestrebter Abschluss |
| --- | --- | --- |
| Wiederholung: Variablen und Kontrollstrukturen | Werte und Zuweisungen nachvollziehen; Bedingungen, Verzweigungen und einfache Schleifen lesen, verändern und selbst schreiben. Zunächst mit vorgegebenem Programmrahmen arbeiten. | Einen kurzen Ablauf mit Variablen und passenden Kontrollstrukturen selbstständig umsetzen. |
| Wiederholung: Klassen und Objekte | Attribute und lokale Variablen unterscheiden; eine einfache Klasse nach Klassendiagramm umsetzen; Konstruktor und Methoden mit Parametern beziehungsweise Rückgabewerten verwenden; Objekte erzeugen und ihren Zustand nachvollziehen. | Eine kleine Klasse implementieren und mehrere Objekte durch Methodenaufrufe verwenden. |

Die Grenze bezeichnet den Schwerpunkt, keine vollständige Trennung der Konzepte. Einfache Methodenaufrufe und gegebenenfalls vorgegebene Objekte dürfen bereits in der ersten Einheit vorkommen. In der zweiten Einheit werden Variablen und Kontrollstrukturen innerhalb von Methoden weiter geübt. Neue Anforderungen wie Arrays, komplexe Objektbeziehungen oder Vererbung dabei noch nicht hinzufügen.

Als didaktischer Ausgangspunkt: kurze ausgearbeitete Beispiele nachvollziehen, gezielt verändern und anschließend ähnliche Aufgaben mit weniger Hilfen lösen. Kleine Einstiegsaufgaben gehören zum regulären Lernweg; eine zusätzliche Diagnosephase wird nicht geplant. Die Wiederholung soll in beiden Teilen überwiegend Gelegenheit zum Lesen, Erklären, Ausführen und eigenen Schreiben von Code bieten.

Die Theoriebereiche beider Wiederholungsblöcke sind bestätigt. Ihre Gliederung und Einzelplanung stehen in den [Einheitenplanungen zu Variablen und Kontrollstrukturen](oop-wiederholung-variablen-kontrollstrukturen.md) sowie [Klassen und Objekten](oop-wiederholung-klassen-objekte.md). Als Nächstes den Präsentationsentwurf des ersten Blocks und danach den Unterrichtsentwurf des zweiten Blocks gemeinsam sichten. Die Theorie bleibt eine eigenständig verständliche Referenz außerhalb des regulären Arbeitswegs im geführten Unterricht.

## Angelegte Seitenstruktur

Beide Wiederholungseinheiten sind über die Kursübersicht erreichbar und besitzen die Ansichten Unterricht und Theorie sowie die Druckaktion Sicherung. Die Zuordnung erfolgt mit den vorhandenen Feldern `theory` und `lesson`; eine Generatoränderung war dafür nicht erforderlich.

- **Variablen und Kontrollstrukturen:** Theorie als Grundlage bestätigt; erster Unterrichtsentwurf mit sechs regulären und zwei Zusatzaufgaben sowie prototypischer Online-IDE-Einbettung unter `content/informatik/10/programmierung/variablen-kontrollstrukturen.html`. Sicherung unter `content/informatik/10/programmierung/variablen-kontrollstrukturen/sicherung.html` weiterhin inhaltlich leer. Eine zwölfseitige HTML-Präsentation liegt als Entwurf unter `content/informatik/10/programmierung/variablen-kontrollstrukturen/praesentation.html` vor und ist im Fuß der Unterrichtsseite verlinkt. Grenzen und offene Prüfungen der IDE-Einbettung stehen in der Einheitenplanung.
- **Klassen und Objekte:** Theorie unter `content/informatik/10/theorie/klassen-objekte.html` ohne Änderungswünsche bestätigt; Unterrichtsentwurf mit sechs regulären und zwei Zusatzaufgaben unter `content/informatik/10/programmierung/klassen-objekte.html`. Sicherung unter `content/informatik/10/programmierung/klassen-objekte/sicherung.html` weiterhin inhaltlich leer. Die Aufgaben greifen die bestätigte Theorie auf und verwenden eigene vorgegebene Programmstände.

Die Sicherungen enthalten nur den A4-Rahmen mit Titel, Kopf- und Fußzeile. Die Präsentation des zweiten Blocks ist noch nicht angelegt. Beide neuen Entwürfe sind zur Durchsicht erstellt und noch nicht didaktisch bestätigt.

## Noch offene Planungsentscheidungen

- Lernziele, Unterrichtsverlauf und Aufgaben der beiden Wiederholungseinheiten auf Grundlage der bestätigten Theorie abstimmen.
- Der genaue Mindestumfang des Lerntrainers. Ein möglicher Kern ist: Frage anzeigen, Antwort aufdecken und den eigenen Wissensstand einschätzen. Kartenverwaltung und weitere Funktionen sind noch festzulegen.
- Sinnvolle Anlässe für die neuen OOP-Inhalte. Insbesondere Vererbung und Polymorphismus ergeben sich nicht automatisch aus einer einfachen Vorderseite-Rückseite-Kartei. Unterschiedliche Fragetypen oder ein ergänzendes unabhängiges Beispiel erst didaktisch prüfen.
- Konkrete IDE-Einbettung, Zugriff auf Quelltexte und Ausgaben sowie Speichern, Export und Import eigener Bearbeitungen.
- Erst beim Karteikartenprojekt untersuchen, ob die vorhandenen Online-IDE-Konten eigene Quelltexte und gegebenenfalls Datenbanken speichern können und ob sich das aus der Einbettung auf der Website nutzen lässt. Quelltextspeicherung und Datenbankspeicherung getrennt prüfen; aus dem Vorhandensein eines Kontos keine dieser Möglichkeiten ableiten.
- Lebensdauer und Zurücksetzen der veränderbaren Datenbankkopie im Browser, einschließlich des Verhaltens bei erneutem Programmstart auf derselben Seite.
- Technischer Weg zur herunterladbaren Anwendung. Daraus noch keine zusätzliche Plattform oder allgemeine Infrastruktur ableiten.
