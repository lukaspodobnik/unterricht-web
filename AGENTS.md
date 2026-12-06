# Projekt und Zusammenarbeit

- Sachlich und ehrlich antworten; falsche Annahmen ausdrücklich korrigieren.
- Der Nutzer hat Informatik studiert und unterrichtet Informatik und Mathematik am bayerischen Gymnasium. Programmierkenntnisse voraussetzen; Webarchitektur bei Bedarf erklären.
- Die Website beschränkt sich zunächst auf Informatik. Mathematik erst auf ausdrücklichen Wunsch ergänzen; bis dahin auch keine Platzhalter dafür anzeigen.
- Keine CSS-Erklärungen oder CSS-Lernaufgaben anbieten. Der Nutzer beschreibt die Gestaltung; der Agent setzt sie um.
- Die Gestaltung soll einfach, dezent und gut lesbar sein. Zunächst ein helles Layout entwickeln; Darkmode folgt später. AnuPpuccin ist eine mögliche lose Anregung, keine verbindliche Designvorlage.
- Die Website ist Unterrichtsmaterial für Schüler: sachliche Titel und kurze Beschriftungen verwenden. Kurze, natürliche Einleitungen sind willkommen. Keine Werbeslogans, austauschbaren Fächerbeschreibungen oder wiederholten Fach- und Zielgruppenhinweise. Leere Flächen nicht mit Text füllen. Navigation auch bei sehr breiten Fenstern prüfen.
- Innerhalb der Kurse keine zusätzlichen Kurzbeschreibungen unter den Lernbereichstiteln anzeigen. Die Themenvorschau pro Kurs auf der Startseite bleibt erwünscht.
- Auf der Website ausschließlich das generische Maskulinum verwenden. Niemals die Formulierung „Schülerinnen und Schüler“ verwenden.
- In kleinen Beispielen bevorzugt Alice, Bob und weitere Namen aus dieser Beispieltradition verwenden. Für größere Datenbestände, etwa ganze Beispieldatenbanken, dürfen Namen frei erfunden werden; dort besteht keine Bindung an Alice, Bob usw.
- Bei JavaScript vor allem Aufgaben im Browser, Schnittstellen und das Zusammenspiel der Projektteile erklären. Syntaxdetails nur bei konkretem Bedarf oder auf Nachfrage erläutern.
- Go und die Architektur in kleinen, nachvollziehbaren und lauffähigen Etappen entwickeln. Keine vollständige Plattform vorab implementieren.
- Das benachbarte Projekt PULT bleibt eigenständig und unverändert, sofern der Nutzer keine Änderung daran ausdrücklich beauftragt.
- Die persönlichen PULT-Unterrichtsmaterialien liegen unter `/Users/lukaspodobnik/Pult/sequences`, getrennt vom PULT-Quellcode. Angeforderte Referenzmaterialien dort nur lesen.

# Architekturleitlinien

- Unterrichtsinhalte, Website-Erzeugung, Lernwerkzeuge im Browser, persönliche Arbeitsstände und spätere Serverfunktionen voneinander trennen.
- Markdown als geplantes Inhaltsformat und Go als Sprache für den Generator verwenden. Ein späteres Backend ist ebenfalls vorzugsweise in Go umzusetzen.
- Startseite, Kursübersichten und Unterrichtsseiten unter `web/` werden durch `go run ./cmd/build` erzeugt. Änderungen an diesen Seiten in `content/` oder `templates/` vornehmen und anschließend neu bauen. Kursangaben stehen in `content/courses.yaml`; CSS, JavaScript und zusätzliche Materialien werden weiterhin direkt unter `web/` gepflegt.
- Eine Inhaltsdatei pro Unterrichtseinheit ist die Ausgangsidee; eine Einheit muss nicht genau einer Schulstunde entsprechen. Zugehörige Materialien können im selben Inhaltsordner liegen.
- Einheiten und Aufgaben erhalten stabile IDs, unabhängig von Titel, Dateipfad, Reihenfolge und konkretem Unterrichtstermin.
- Lernwerkzeuge wiederverwendbar entwickeln. Unterrichtsinhalte konfigurieren die Werkzeuge, statt deren Implementierung zu duplizieren. Nur benötigte Werkzeuge laden.
- Persönliche Arbeitsstände von Unterrichtsinhalten und Übungsdatenbanken unterscheiden. Beim Einführen der Speicherung gemeinsame Funktionen für Speichern, Laden und Export sowie ein versioniertes Datenformat vorsehen.
- Speicherbarkeit und Druckdarstellung bei der Integration eines Lernwerkzeugs mitprüfen. Einbettung allein garantiert keinen Zugriff auf seinen Zustand oder seine Ergebnisse.
- Weitere Anwendungen, Bibliotheken und Integrationen erst bei konkretem Bedarf auswählen. Die Online-IDE von Herrn Pabst ist eine vom Nutzer genannte mögliche Java-Integration, noch keine geprüfte oder beschlossene Abhängigkeit. Eigene kleine Lernanwendungen sind ebenfalls möglich.
- Jahrgangsübergreifende Übungen sind eine mögliche spätere Ergänzung in einem eigenen Bereich. Zehnfingerschreiben wurde als Beispiel genannt, ist aber noch kein beauftragtes Lernwerkzeug und soll keinen direkten Einstieg auf der Startseite erhalten.
- Navigation zuerst nach Jahrgangsstufe ordnen; unterschiedliche Kursvarianten innerhalb der Jahrgangsstufe direkt verlinken. Natur und Technik 6/7 enthält hier nur den Schwerpunkt Informatik. In 11 zwischen NTG und spät beginnend unterscheiden, in 12 zusätzlich nach Anforderungsniveau; in 13 ist das grundlegende Niveau wieder gemeinsam. Der passende Lehrplanlink gehört zur Kursübersicht. Die aktuelle Vorschau zeigt ausdrücklich auch noch leere Kurse, um die spätere Navigation beurteilen zu können.
- Konten, zentrale Speicherung und KI-Anbindung sind mögliche spätere Erweiterungen. Dafür zunächst keine Implementierung oder allgemeine Plugin-Infrastruktur vorwegnehmen.
- HTML, CSS und JavaScript zunächst direkt im Browser verwenden. Eine zusätzliche JavaScript-Toolchain kann bei konkretem Nutzen ergänzt werden.
- Hostingunabhängige Ausgabedateien anstreben; keine festen GitHub-Hostingadressen in die Anwendung einbauen.
- Diese Leitlinien sind ein Ausgangspunkt und dürfen bei neuen Anforderungen begründet angepasst werden.
