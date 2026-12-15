# Gestaltungsvergleich

Im Projektverzeichnis starten und den [lokalen Vergleich](http://127.0.0.1:8419/) öffnen.

```sh
python3 -m http.server 8419 --bind 127.0.0.1 --directory vorschau/gestaltung
```

„Entwurf“ wechselt die Gestaltung auf der geöffneten Seite. ⇄ vergleicht den zuletzt gewählten Entwurf mit Lichtung. „Ansicht“ öffnet die wichtigsten Seiten. Die Adresse enthält Entwurf, Startseitenvariante, Seite und angesprungenen Abschnitt.

[Sonnengelb](http://127.0.0.1:8419/?entwurf=sonnengelb), [Seeblick](http://127.0.0.1:8419/?entwurf=seeblick), [Lesesaal](http://127.0.0.1:8419/?entwurf=lesesaal) und [Arkaden](http://127.0.0.1:8419/?entwurf=arkaden) übernehmen Raster und Liste von Lichtung. Beim Wechsel aus der Seitenleiste zeigen sie das Raster.

Lichtung zeigt die Auswahl der jahrgangsübergreifenden Angebote als „Trainer & Spiele“ im [Raster](http://127.0.0.1:8419/?entwurf=lichtung&start=raster), „Anwendungen“ in der [Liste](http://127.0.0.1:8419/?entwurf=lichtung&start=liste) oder „Lernwerkzeuge“ in der [Seitenleiste](http://127.0.0.1:8419/?entwurf=lichtung&start=spalte). Alle führen über die vorhandene Auswahl zum Zehnfingertrainer.

Der Verweis `site` zeigt auf die erzeugte Website in `web/`. Die Entwürfe ergänzen Bildschirmstile im Vorschaurahmen. Der Browser speichert Antworten für den Vorschau-Port.
