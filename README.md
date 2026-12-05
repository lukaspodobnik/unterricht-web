# unterricht-web

Interaktive Unterrichtsmaterialien für Informatik und Mathematik am bayerischen Gymnasium.

Das Projekt soll zusammenhängende Unterrichtseinheiten mit Erklärungen, Aufgaben und interaktiven Lernwerkzeugen im Browser bereitstellen. Persönliche Antworten sollen gespeichert, exportiert und zusammen mit den Aufgaben gedruckt werden können.

## Aktueller Stand

Git und das Go-Modul sind eingerichtet. Es gibt noch keine Unterrichtsseite, keinen Generator und kein ausführbares Go-Programm.

## Geplanter Aufbau

- Unterrichtsinhalte werden in Markdown und zugehörigen Materialdateien gepflegt.
- Ein Generator in Go erzeugt daraus die Website.
- HTML, CSS und JavaScript bilden die Oberfläche und die interaktiven Lernwerkzeuge im Browser.
- Persönliche Arbeitsstände werden getrennt von Unterrichtsinhalten und Übungsdaten verwaltet.
- Konten, zentrale Speicherung und eine KI-Anbindung können später durch ein Backend ergänzt werden.

Die Ordner und Schnittstellen entstehen schrittweise mit den ersten tatsächlichen Anwendungen. Zusätzliche Werkzeuge und Bibliotheken werden bei konkretem Bedarf eingeführt.

## Voraussetzungen

- Git für die lokale Versionsverwaltung.
- Go in mindestens der in `go.mod` angegebenen Version für den späteren Generator.
- Ein Browser für die Unterrichtsseiten.
- Optional die GitHub CLI `gh` für die Arbeit mit dem GitHub-Repository.

Eine zusätzliche JavaScript-Toolchain ist zunächst nicht vorgesehen.

## Zusammenarbeit

Die Architekturentscheidungen und Hinweise für die Zusammenarbeit stehen in [AGENTS.md](AGENTS.md).
