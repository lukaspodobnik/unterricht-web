# Klassen- und Objektkarten

Alle Klassen- und Objektkarten verwenden die gemeinsamen Vorlagen unter
`templates/components/` und die Gestaltung aus `web/css/model-cards.css`.
Klassenkarten sind rechteckig, Objektkarten abgerundet. Farben, Rahmen,
Abstände, Überschriften, Attributzeilen und Hervorhebungen werden dort gepflegt.
Änderungen an den Rundungen werden auch von der Datenbank-Modellanimation übernommen.

## Zwei fachliche Notationen

- `database-model-cards.html`: `components/database-class-card` zeigt Namen
  und Attribute ohne Datentypen oder Methoden. `components/database-object-card`
  zeigt dazu Attributwerte, wahlweise als auswählbare Zeilen.
- `oop-model-cards.html`: `components/oop-class-card` zeigt typisierte Attribute
  und bei Bedarf einen getrennten Methodenbereich. `components/oop-object-card`
  zeigt den unterstrichenen Kopf `objekt : Klasse` und statische oder durch die
  Ablaufsteuerung aktualisierte Attributwerte.

Die Unterrichtsinhalte liefern Daten. Die Vorlagen enthalten die Kartenstruktur.
Die jeweilige Seite legt die Anordnung der Karten, ihre Beschriftungen außerhalb
der Karte und den Unterrichtsablauf fest. Diese Anordnung bleibt in den
zugehörigen Seitenstilen; Kartengestaltung dort nicht erneut definieren.

## Verwendung in HTML-Inhalten

Im YAML-Dateikopf `css/model-cards.css` unter `styles` ergänzen. Das gilt auch
für Unterricht, Präsentation oder Sicherung, wenn dort Karten verwendet werden.
`dict` bündelt benannte Argumente; `list` erstellt eine geordnete Liste.
Alle Werte werden weiterhin durch `html/template` als Text maskiert.

```html
{{ template "components/database-class-card" (dict
  "Name" "Spiel"
  "Attributes" .Data.Spiel.Columns) }}

{{ template "components/oop-class-card" (dict
  "Name" "Scheinwerfer"
  "Attributes" (list "helligkeit: int")
  "Methods" (list "heller(schritt: int): void" "gibHelligkeit(): int")) }}

{{ template "components/oop-object-card" (dict
  "Name" "links" "Class" "Scheinwerfer"
  "Attributes" (list (dict "Name" "helligkeit" "Value" 20))) }}
```

Ohne `Methods` entfällt der Methodenbereich. Auf Folien legen die optionalen
Parameter `NameStep`, `AttributesStep` und `MethodsStep` fest, mit welchem
Schritt die jeweiligen Teile einer OOP-Klassenkarte erscheinen.
Für eine Datenbank-Objektkarte sind `Name`, `Attributes` (geordnete Namen)
und `Values` (Datensatz mit Werten zu diesen Namen) erforderlich.

## Bestehende Interaktionen

- Datenbank-Objektkarte: `InspectorID` ist eine Zeichenkette wie `"0"`.
  Sie aktiviert die anklickbaren Attributzeilen und ordnet die Karte einer
  Exemplar-Auswahl zu. Die erste Karte (`"0"`) ist anfänglich sichtbar.
  Der umgebende `data-object-inspector` und seine Auswahl gehören zur Seite.
- Datenbank-Modellübergang: `Model: true` aktiviert an Klassen- und Objektkarten
  die vorhandenen `data-model-*`-Anbindungen. Die Objektkarten erhalten dabei
  die kompakte Variante für die Darstellung mehrerer Exemplare nebeneinander.
- OOP-Objektkarte: `Present` benennt den Zustandsschlüssel, ab dessen Existenz
  die Karte sichtbar wird. Ein Attribut mit `Trace` statt `Value` liest seinen
  Wert aus der vorhandenen Programmablaufsteuerung. Beispielsweise verwenden
  beide Felder `"links.helligkeit"`. Ohne diese Optionen ist die Karte statisch.

Diese Optionen verändern die Datenanbindung, nicht das zentrale Kartendesign.
Neue Interaktionen sollen an `data-*`-Attribute anknüpfen, nicht an Farben,
Rundungen oder die konkreten HTML-Tags einer Karte.

Nach Inhalts- oder Vorlagenänderungen `go run ./cmd/build` ausführen.
Die generierten HTML-Dateien unter `web/` nicht separat bearbeiten.
