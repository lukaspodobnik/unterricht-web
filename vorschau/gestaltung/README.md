# Gestaltungsvergleich

Im Projektverzeichnis starten und den [lokalen Vergleich](http://127.0.0.1:8419/) öffnen.

```sh
python3 -m http.server 8419 --bind 127.0.0.1 --directory vorschau/gestaltung
```

Die obere Leiste wechselt zwischen „Neue Entwürfe“ und „Erster Vergleich“ und merkt sich die letzte Auswahl jeder Gruppe. Auf schmalen Bildschirmen stehen beide Gruppen unter „Entwurf“. Der Wechsel erhält die geöffnete Seite und deren Eingaben. „Ansicht“ springt zu den drei Vergleichsseiten. Die Adresse enthält Entwurf, Seite und angesprungenen Abschnitt.

Der Verweis `site` zeigt auf die erzeugte Website in `web/`. Die Entwürfe ergänzen Bildschirmstile im Vorschaurahmen. Für die eigenen Antworten verwendet der Browser den Speicher des Vorschau-Ports.
