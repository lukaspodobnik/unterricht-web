# Ideen für den weiteren Ausbau der Website

Stand: 10. Dezember 2026.

Diese Sammlung hält die vom Nutzer ausgewählten Zukunftsideen fest. Die Aufnahme bestätigt das Interesse an der jeweiligen Idee; sie ist noch kein Auftrag zur Umsetzung. Reihenfolge, Umfang und technische Ausgestaltung sind offen. Konkretisierungsvorschläge sind als solche zu verstehen.

## Langfristige Ausrichtung

Die Website soll langfristig weitere Fachbereiche erhalten, insbesondere Mathematik. Ergänzend sind gemeinsame Spiele, digitale Grundfertigkeiten und fachübergreifende Lernaktivitäten interessant. Die aktuelle Website bleibt zunächst auf Informatik ausgerichtet; neue Bereiche und Navigationseinträge werden bei ihrer konkreten Ausarbeitung ergänzt.

## Kooperatives Kommunikationsspiel

**Als Idee ausgewählt:** Ein Spiel nach dem Prinzip von [Keep Talking and Nobody Explodes](https://keeptalkinggame.com/).

- Ein Team löst eine gemeinsame Aufgabe. Die Spieler verfügen über unterschiedliche Informationen, etwa eine Bedienoberfläche, eine Anleitung und zusätzliche Anzeigen.
- Beschreiben, Rückfragen und Abstimmen bilden den Kern des Spiels. Die Rollen können zwischen den Runden wechseln.
- Eine mögliche eigene Gestaltung wäre die Reparatur eines Raumschiffs oder einer Maschine. Szenario, Regeln und technische Umsetzung sind noch offen.
- Kurze Runden und mehrere gleichzeitig spielende Kleingruppen sind mögliche Formen für den Unterrichtseinsatz.

## Schätzspiel

**Als Idee ausgewählt:** Ein Spiel, bei dem Schüler zunächst eigene Schätzungen abgeben und anschließend die Ergebnisse und Lösungswege vergleichen.

- Neben einem eigenständigen Spiel ist die Einbindung in Unterrichtseinheiten ausdrücklich interessant. Fachliche Fragen könnten denselben Schätzbaustein verwenden.
- Beispiel des Nutzers: „Wie lange dauert es, ein Passwort der Länge … durch vollständiges Ausprobieren zu finden?“
- Für dieses Beispiel müssen die Annahmen sichtbar sein: Zeichenvorrat, angenommene Passwortwahl, Versuchsrate und Angriffsszenario. Passwortlänge allein bestimmt die Dauer nicht. Durchschnittliche und maximale Suchdauer sind zu unterscheiden.
- Mögliche Gestaltung: verdeckte Eingabe, gemeinsame Darstellung der Schätzungen auf einer Skala, anschließende Auflösung und Besprechung. Schätzintervalle sind eine mögliche Erweiterung.
- Aufgaben, Einheiten, Annahmen und Erläuterungen sollten später als Inhalte konfigurierbar sein; eine allgemeine Aufgabenplattform ist damit noch nicht beschlossen.

## Digitale Aktivität zum Lernenlernen

**Als Idee ausgewählt; konkrete Form offen.**

Eine digitale Aktivität soll Schüler beim Kennenlernen und Reflektieren von Lernstrategien unterstützen. Denkbar sind kleine Selbstversuche zu aktivem Abrufen, zeitlich verteiltem Wiederholen oder zur Einschätzung des eigenen Wissens. Diese Beispiele sind noch keine festgelegten Funktionen. Ein persönlicher Wiederholungstrainer könnte daraus entstehen, ist aber ebenfalls noch offen.

## Antwortenwand

**Als Idee ausgewählt:** Eine gemeinsame Sammlung kurzer Antworten oder Zeichnungen während des Unterrichts.

- Schüler bearbeiten einen Impuls zunächst selbstständig. Die Beiträge können anschließend gleichzeitig sichtbar werden.
- Der Lehrer kann Beiträge für den Vergleich und die gemeinsame Besprechung auswählen und nebeneinanderstellen.
- Eine mögliche Folge ist: eigene Antwort, Austausch mit dem Nachbarn, erneute Antwort.
- Antwortformen, Sichtbarkeit der Namen, Speicherung und technische Verbindung der Geräte sind noch zu klären.

## Zehnfingertrainer

**Als Idee ausgewählt:** Ein systematisch aufgebauter Trainer für eine physische Tastatur. Touchbedienung ist für dieses Trainingsmodul ausgeschlossen.

- Neue Tasten schrittweise einführen und die bisherigen Tasten weiter üben.
- Zeichenfolgen, Wörter und Texte abtippen; gezielte Übungen für häufige Fehler anbieten.
- Genauigkeit zunächst in den Vordergrund stellen und Geschwindigkeit später ergänzen.
- Fallende Buchstaben und gegebenenfalls Wettrennen als abwechslungsreiche Übungsformen vorsehen. Der genaue Umfang ist offen.
- Hinweise zu Grundstellung und Fingerzuordnung anbieten. Der Browser erkennt eingegebene Zeichen und Tastaturereignisse, kann aber die tatsächlich verwendeten Finger nicht prüfen.
- Fortschritt und Rückmeldungen über Übungseinheiten hinweg nutzbar machen. Dauerhafte Speicherung, Export und Gerätewechsel müssen vor einem Unterrichtseinsatz geklärt werden.

### Rust als technische Option

Der Nutzer interessiert sich für Rust als mögliche Umsetzungssprache. Er möchte nur die grundlegenden Begriffe und Zusammenhänge kennenlernen; die KI soll den Code schreiben, während er Anforderungen und Gestaltung steuert. Eine Sprachentscheidung ist damit noch nicht getroffen.

Ein möglicher Entwurf ist ein kleiner Trainingskern in Rust, der als WebAssembly im Browser läuft. Die bestehende Website stellt die Oberfläche bereit; JavaScript verbindet Tastatureingaben, Darstellung und Speicherung mit dem Trainingskern. Übungsdaten bleiben getrennt von der Programmlogik. Der Go-Generator behält seine bisherige Aufgabe.

Für die Rechenarbeit eines Zehnfingertrainers ist Rust nicht erforderlich. Sein Einsatz würde vor allem dem Interesse an der Sprache dienen und einen zusätzlichen Build-Schritt mitbringen. Eine Umsetzung mit dem vorhandenen JavaScript wäre technisch einfacher. Beide Möglichkeiten sind noch abzuwägen.

## Mausübungen

**Als Idee ausgewählt:** Ein Trainer für die Bedienung einer Maus. Touchbedienung ist für dieses Trainingsmodul ausgeschlossen.

- Ziele unterschiedlicher Größe und Position anklicken; zunächst Genauigkeit, später zusätzlich Geschwindigkeit berücksichtigen.
- Doppelklick, Ziehen und Ablegen, Scrollen und gezieltes Markieren von Text üben.
- Zeitdruck erst nach grundlegender Sicherheit ergänzen.
- Konkrete Übungsformen, Schwierigkeitsstufen und Rückmeldungen sind noch auszuarbeiten.

Der Ausschluss von Touch gilt für die hier festgehaltenen Tastatur- und Maustrainer. Für die übrigen Unterrichtsbereiche gelten weiterhin die allgemeinen Anforderungen an die Bedienung mit Touch sowie Maus und Tastatur.
