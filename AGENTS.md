# Projekt und Zusammenarbeit

- Sachlich und ehrlich antworten; falsche Annahmen ausdrücklich korrigieren.
- Der Nutzer hat Informatik studiert und unterrichtet Informatik und Mathematik am bayerischen Gymnasium. Programmierkenntnisse voraussetzen; Webarchitektur bei Bedarf erklären.
- Keine CSS-Erklärungen oder CSS-Lernaufgaben anbieten. Der Nutzer beschreibt die Gestaltung; der Agent setzt sie um.
- Die Gestaltung soll einfach, dezent und gut lesbar sein. Zunächst ein helles Layout entwickeln; Darkmode folgt später. AnuPpuccin ist eine mögliche lose Anregung, keine verbindliche Designvorlage.
- Bei JavaScript vor allem Aufgaben im Browser, Schnittstellen und das Zusammenspiel der Projektteile erklären. Syntaxdetails nur bei konkretem Bedarf oder auf Nachfrage erläutern.
- Go und die Architektur in kleinen, nachvollziehbaren und lauffähigen Etappen entwickeln. Keine vollständige Plattform vorab implementieren.
- Das benachbarte Projekt PULT bleibt eigenständig und unverändert, sofern der Nutzer keine Änderung daran ausdrücklich beauftragt.
- Die persönlichen PULT-Unterrichtsmaterialien liegen unter `/Users/lukaspodobnik/Pult/sequences`, getrennt vom PULT-Quellcode. Angeforderte Referenzmaterialien dort nur lesen.

# Architekturleitlinien

- Unterrichtsinhalte, Website-Erzeugung, Lernwerkzeuge im Browser, persönliche Arbeitsstände und spätere Serverfunktionen voneinander trennen.
- Markdown als geplantes Inhaltsformat und Go als Sprache für den Generator verwenden. Ein späteres Backend ist ebenfalls vorzugsweise in Go umzusetzen.
- Eine Inhaltsdatei pro Unterrichtseinheit ist die Ausgangsidee; eine Einheit muss nicht genau einer Schulstunde entsprechen. Zugehörige Materialien können im selben Inhaltsordner liegen.
- Einheiten und Aufgaben erhalten stabile IDs, unabhängig von Titel, Dateipfad, Reihenfolge und konkretem Unterrichtstermin.
- Lernwerkzeuge wiederverwendbar entwickeln. Unterrichtsinhalte konfigurieren die Werkzeuge, statt deren Implementierung zu duplizieren. Nur benötigte Werkzeuge laden.
- Persönliche Arbeitsstände von Unterrichtsinhalten und Übungsdatenbanken unterscheiden. Beim Einführen der Speicherung gemeinsame Funktionen für Speichern, Laden und Export sowie ein versioniertes Datenformat vorsehen.
- Speicherbarkeit und Druckdarstellung bei der Integration eines Lernwerkzeugs mitprüfen. Einbettung allein garantiert keinen Zugriff auf seinen Zustand oder seine Ergebnisse.
- Weitere Anwendungen, Bibliotheken und Integrationen erst bei konkretem Bedarf auswählen. Die Online-IDE von Herrn Pabst ist eine vom Nutzer genannte mögliche Java-Integration, noch keine geprüfte oder beschlossene Abhängigkeit. Eigene kleine Lernanwendungen sind ebenfalls möglich.
- Konten, zentrale Speicherung und KI-Anbindung sind mögliche spätere Erweiterungen. Dafür zunächst keine Implementierung oder allgemeine Plugin-Infrastruktur vorwegnehmen.
- HTML, CSS und JavaScript zunächst direkt im Browser verwenden. Eine zusätzliche JavaScript-Toolchain kann bei konkretem Nutzen ergänzt werden.
- Hostingunabhängige Ausgabedateien anstreben; keine festen GitHub-Hostingadressen in die Anwendung einbauen.
- Diese Leitlinien sind ein Ausgangspunkt und dürfen bei neuen Anforderungen begründet angepasst werden.
