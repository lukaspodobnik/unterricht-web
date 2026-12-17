# Gestaltungsvergleich

Im Projektverzeichnis starten und [Sonnengelb](http://127.0.0.1:8419/?entwurf=sonnengelb&v=kurs-2) öffnen. Bei einem noch offenen älteren Vergleich den Link einmal neu aufrufen.

```sh
python3 -m http.server 8419 --bind 127.0.0.1 --directory vorschau/gestaltung
```

„Entwurf“ wechselt die Gestaltung auf der geöffneten Seite. ⇄ vergleicht den zuletzt gewählten Entwurf mit Sonnengelb, anfangs Lichtung. „Ansicht“ öffnet die wichtigsten Seiten. Die Adresse enthält die gewählten Varianten, die Seite und den angesprungenen Abschnitt.

**Sonnengelb mit Raster** ist seit der Bestätigung am 16.12.2026 der Standard für die Jahrgangsauswahl. Die Liste und [Sonnengelb bisher](http://127.0.0.1:8419/?entwurf=sonnengelb-alt&v=kurs-2) bleiben zum Vergleich verfügbar.

**Zur Durchsicht** stehen die [Kursliste](http://127.0.0.1:8419/?entwurf=sonnengelb&v=kurs-2&kurs=liste&seite=informatik/09/%23datenbanken), das [Kursraster](http://127.0.0.1:8419/?entwurf=sonnengelb&v=kurs-2&kurs=raster&seite=informatik/09/%23datenbanken) und die Navigation im [Unterricht](http://127.0.0.1:8419/?entwurf=sonnengelb&v=kurs-2&seite=informatik/09/datenbanken/einfuehrung/). Die Kursanordnung bleibt offen und ist unabhängig vom Start. Vorerst öffnet sich die Liste. Bei genügend Platz bestimmt der höchste Eintrag die Höhe im Lernbereich. Bei wenig Platz wächst jeder Eintrag nach Bedarf.

Als redaktionelle Orientierung könnten rund 35 Zeichen für den Titel und ein kurzer Satz mit bis zu 80 Zeichen für die Beschreibung dienen. Längere Texte bleiben vollständig sichtbar.

Lichtung zeigt die Auswahl der jahrgangsübergreifenden Angebote als „Trainer & Spiele“ im [Raster](http://127.0.0.1:8419/?entwurf=lichtung&start=raster), „Anwendungen“ in der [Liste](http://127.0.0.1:8419/?entwurf=lichtung&start=liste) oder „Lernwerkzeuge“ in der [Seitenleiste](http://127.0.0.1:8419/?entwurf=lichtung&start=spalte). Alle führen über die vorhandene Auswahl zum Zehnfingertrainer.

Der Verweis `site` zeigt auf die erzeugte Website in `web/`. Die Entwürfe ergänzen Bildschirmstile im Vorschaurahmen. Der Browser speichert Antworten für den Vorschau-Port.
