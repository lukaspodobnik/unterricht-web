# Informatik 10 (NTG): OOP – Rahmenplanung

Stand: 10. Dezember 2026. Dieses Dokument hält die Entscheidungen aus der gemeinsamen Planung fest. Noch nicht abgestimmte Einzelheiten sind ausdrücklich als Vorschlag oder offen gekennzeichnet. Die technische Umsetzung ist damit nicht bereits erfolgt.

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

- Die Online-IDE von Martin Pabst ist für Java vorgesehen und bereits prototypisch in die Website eingebettet. Programme laufen im Browser, die Wiederherstellung am selben Browser wurde erprobt. Belastbarer Unterrichtsbetrieb, Datei-Export/-Import und Gerätewechsel sind noch zu prüfen; technische Grenzen stehen in der Einheitenplanung des ersten Blocks.
- Die vorhandenen Online-IDE-Konten später beim Karteikartenprojekt als mögliche Speicherlösung prüfen: für eigene Quelltexte und gegebenenfalls für die Datenbank. Die Verfügbarkeit dieser Funktionen in der eingebetteten IDE ist nicht geklärt. Diese Untersuchung ist keine Voraussetzung für die Wiederholungsstunden.
- Die Website bleibt der zentrale Arbeitsort. Im Unterricht sollen die Schüler Programme dort ausführen können, ohne Kommandozeile oder eigene Build-Einrichtung.
- Jeder neue Unterrichtsblock beginnt mit einem vorgegebenen, getesteten Ausgangsstand. Dieser kann die Musterlösung des vorangegangenen Blocks einschließlich der nun benötigten Vorgaben enthalten.
- Eigene Lösungen werden nicht automatisch in den nächsten Block übernommen oder mit neuen Vorgaben zusammengeführt. So bleiben die Übungen überschaubar und alle Schüler haben eine gemeinsame Grundlage.
- Im Unterricht keine aufklappbaren Aufgabenlösungen anbieten. Lösungen gehören in die Übung und die gemeinsame Besprechung; der Ausgangsstand eines späteren Unterrichtsblocks kann auf der bisherigen Musterlösung beruhen. Eigene Bearbeitungen und Musterlösungen müssen unterscheidbar bleiben.
- Ein neuer Unterrichtsblock ist nicht mit einem erneuten Öffnen derselben Aufgabe gleichzusetzen: Die lokale Wiederherstellung einer laufenden Bearbeitung ist aktiviert und wurde erprobt. Zuverlässigkeit auf den Unterrichtsgeräten sowie Export, Import und Gerätewechsel bleiben offen.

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

Die Grundfassungen der Theoriebereiche beider Wiederholungsblöcke sind bestätigt; nachträgliche Ergänzungen bleiben bis zur ausdrücklichen Durchsicht offen. Ihre Gliederung und Einzelplanung stehen in den [Einheitenplanungen zu Variablen und Kontrollstrukturen](oop-wiederholung-variablen-kontrollstrukturen.md) sowie [Klassen und Objekten](oop-wiederholung-klassen-objekte.md). Die Präsentation des ersten Blocks umfasst acht Folien mit synchron markierten Programmabläufen. Die analogen Beispiele und die Gestaltung des Arbeitsbeginns sind bestätigt; die danach angepasste Schlussfolie steht zur Durchsicht. Im zweiten Block sind die interaktive Erklärung des Klassenaufbaus und der Methodenköpfe sowie der Variablenvergleich ergänzt. Danach den ersten Block einschließlich erweiterter Übung und neuer Sicherung abschließen und den Unterricht des zweiten Blocks überarbeiten. Die Theorie bleibt eine eigenständig verständliche Referenz außerhalb des regulären Arbeitswegs im geführten Unterricht.

## Aktueller Materialstand

Beide Wiederholungseinheiten sind über die Kursübersicht erreichbar und besitzen Theorie, Unterricht und Übung sowie die Druckaktion Sicherung. Ein vorhandener Seitenrahmen bedeutet noch nicht, dass der Inhalt fertig ausgearbeitet ist. Details und frühere technische Prüfungen stehen ausschließlich in den jeweiligen Einheitenplanungen.

| Bestandteil | Variablen und Kontrollstrukturen | Klassen und Objekte |
| --- | --- | --- |
| Theorie | Grundfassung bestätigt; spätere Ergänzungen zu `else if` und vollständigen Struktogrammen umgesetzt, ohne ausdrückliche abschließende Freigabe. | Grundfassung bestätigt; interaktive Erklärung zu Klassenaufbau, Methodenköpfen und integriertem Variablenvergleich zur Durchsicht. |
| Unterricht | Mehrfach gemeinsam überarbeitet; aktuelle Fassung zur abschließenden Durchsicht. | Älterer Entwurf vorhanden; Aufgaben, Lösungen, Tipps und Rückmeldungen noch an die inzwischen beschlossenen Regeln anpassen. |
| Übung | Drei Stufen mit Aufgabenpicker ausgearbeitet; erweiterte Fassung zur Durchsicht. | Älterer Entwurf mit neun Aufgaben in drei Stufen, einschließlich der beiden bisherigen Zusatzaufgaben; gemeinsame Durchsicht und Überarbeitung offen. |
| Präsentation | Acht Folien; analoge Beispiele und Arbeitsphasenhinweis bestätigt. Angepasste Schlussfolie zur Durchsicht. | Noch nicht angelegt. |
| Sicherung | Einseitiger A4-Entwurf erstellt und technisch geprüft; inhaltliche Durchsicht offen. | Nur der leere A4-Rahmen vorhanden. |

## Beschluss zum Testen der Schülerprogramme

Im ersten Wiederholungsblock keine Unit-Tests und keinen automatischen Vergleich der Programmausgaben einführen. Die Schüler prüfen ihre Programme durch Ausführen mit den vorgegebenen Anfangswerten und anhand der Struktogramme. Dafür keine Klassen oder Methoden allein als Testrahmen vorgeben. Die vorhandenen Prüfungen eingetragener Antworten bleiben bestehen.

Vorgegebene Unit-Tests ab der Wiederholung von Klassen und Methoden sind eine mögliche spätere Ergänzung. Noch keine Testklassen oder zusätzliche Ausgabeschnittstelle eingerichtet und keine flächendeckende Einführung beschlossen.

## Nächste Arbeitsschritte

1. Ersten Wiederholungsblock gemeinsam abschließen: neue Sicherung, erweiterte Übung und Präsentation sichten; abschließend Aufgabenbezüge, Lernziele, Umfang und Unterrichtsablauf abgleichen.
2. Zweiten Wiederholungsblock fertigstellen: Unterricht und vorhandene Übung überarbeiten, Präsentation und Sicherung erstellen und gemeinsam sichten.
3. Vor dem Unterrichtseinsatz die gemeinsame IDE-Einbettung auf PC und Tablet prüfen, die bekannte Worker-/Laufzeitbereitstellung klären und den Umgang mit laufenden Bearbeitungen und Datei-Export/-Import festlegen. Dafür sind weder neue Logins noch ein eigener Server beschlossen.
4. Anschließend den Lerntrainer nach der oben festgehaltenen Reihenfolge planen, technisch erproben und als kleine Referenzanwendung entwickeln.

Übergreifende Darstellungsunterschiede zwischen Lernbereichen später nach Zusammenführung auf `main` zentral abstimmen. Dieser OOP-Chat arbeitet im eigenen Worktree auf `codex/oop-10`; Änderungen am Go-Generator gehören nicht zu seinem aktuellen Auftrag.

## Noch offene Planungsentscheidungen

- Lernziele, Unterrichtsverlauf und Zeitbedarf anhand der aktuellen Materialien abschließend abstimmen; fehlende Bestandteile des zweiten Blocks ausarbeiten.
- Der genaue Mindestumfang des Lerntrainers. Ein möglicher Kern ist: Frage anzeigen, Antwort aufdecken und den eigenen Wissensstand einschätzen. Kartenverwaltung und weitere Funktionen sind noch festzulegen.
- Sinnvolle Anlässe für die neuen OOP-Inhalte. Insbesondere Vererbung und Polymorphismus ergeben sich nicht automatisch aus einer einfachen Vorderseite-Rückseite-Kartei. Unterschiedliche Fragetypen oder ein ergänzendes unabhängiges Beispiel erst didaktisch prüfen.
- Die vorhandene IDE-Einbettung für den Unterrichtseinsatz vervollständigen und prüfen: lokale Laufzeit/Worker, Tabletbedienung, Erhalt der Quelltexte sowie Export und Import. Eine zusätzliche automatische Ausgabeprüfung ist für den ersten Block ausdrücklich nicht vorgesehen.
- Erst beim Karteikartenprojekt untersuchen, ob die vorhandenen Online-IDE-Konten eigene Quelltexte und gegebenenfalls Datenbanken speichern können und ob sich das aus der Einbettung auf der Website nutzen lässt. Quelltextspeicherung und Datenbankspeicherung getrennt prüfen; aus dem Vorhandensein eines Kontos keine dieser Möglichkeiten ableiten.
- Lebensdauer und Zurücksetzen der veränderbaren Datenbankkopie im Browser, einschließlich des Verhaltens bei erneutem Programmstart auf derselben Seite.
- Technischer Weg zur herunterladbaren Anwendung. Daraus noch keine zusätzliche Plattform oder allgemeine Infrastruktur ableiten.
