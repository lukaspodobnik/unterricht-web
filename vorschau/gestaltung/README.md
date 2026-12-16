# Gestaltungsvergleich

Im Projektverzeichnis starten und [Sonnengelb mit Fachblock](http://127.0.0.1:8419/?entwurf=sonnengelb&v=fachblock-1) öffnen. Bei einem noch offenen älteren Vergleich den Link einmal neu aufrufen.

```sh
python3 -m http.server 8419 --bind 127.0.0.1 --directory vorschau/gestaltung
```

„Entwurf“ wechselt die Gestaltung auf der geöffneten Seite. ⇄ vergleicht den zuletzt gewählten Entwurf mit Sonnengelb, anfangs Lichtung. „Ansicht“ öffnet die wichtigsten Seiten. Die Adresse enthält die gewählten Varianten, die Seite und den angesprungenen Abschnitt.

Sonnengelb gruppiert die Jahrgänge im Fachblock „Informatik“ als [Raster](http://127.0.0.1:8419/?entwurf=sonnengelb&v=fachblock-1) oder [Liste](http://127.0.0.1:8419/?entwurf=sonnengelb&v=fachblock-1&start=liste). „Trainer & Spiele“ führt in beiden Fällen zur Auswahl für alle Jahrgänge. [Sonnengelb bisher](http://127.0.0.1:8419/?entwurf=sonnengelb-alt&v=fachblock-1) steht unter „Frühere Fassung“ und zeigt die alten Jahrgangssprünge.

Kurse mit Einheiten bieten in Sonnengelb unabhängig davon die [Kursliste](http://127.0.0.1:8419/?entwurf=sonnengelb&v=fachblock-1&kurs=liste&seite=informatik/09/) oder das [Kursraster](http://127.0.0.1:8419/?entwurf=sonnengelb&v=fachblock-1&kurs=raster&seite=informatik/09/). Die Nummerierung beginnt in jedem Lernbereich bei 1.

Lichtung zeigt die Auswahl der jahrgangsübergreifenden Angebote als „Trainer & Spiele“ im [Raster](http://127.0.0.1:8419/?entwurf=lichtung&start=raster), „Anwendungen“ in der [Liste](http://127.0.0.1:8419/?entwurf=lichtung&start=liste) oder „Lernwerkzeuge“ in der [Seitenleiste](http://127.0.0.1:8419/?entwurf=lichtung&start=spalte). Alle führen über die vorhandene Auswahl zum Zehnfingertrainer.

Der Verweis `site` zeigt auf die erzeugte Website in `web/`. Die Entwürfe ergänzen Bildschirmstile im Vorschaurahmen. Der Browser speichert Antworten für den Vorschau-Port.
