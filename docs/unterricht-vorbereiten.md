# Unterrichtseinheiten vorbereiten

Stand 15. Dezember 2026. Die Schritte beschreiben die Vorbereitung. Die Reihenfolge im Unterricht richtet sich nach dem Lernweg.

## Didaktische Orientierung

Die Cognitive Load Theory nach Sweller und Kollegen soll die Planung angemessen beeinflussen, ohne einzelne Methoden unabhängig von Inhalt und Vorwissen vorzuschreiben. Für die Gestaltung bedeutet dies insbesondere: ausgearbeitete Beispiele und Ergänzungsaufgaben vor selbstständigen Lösungen erwägen, Hilfen schrittweise reduzieren und zusammengehörige Informationen in der Darstellung verbinden. Animationen sollen steuerbare Schritte und erneut betrachtbare Zustände bieten. Erklärung, Eingabe und Vergleich so aufeinander abstimmen, dass keine unnötigen gleichzeitigen Anforderungen entstehen.

Fachlicher Bezug: Sweller, van Merriënboer und Paas (2019), [Cognitive Architecture and Instructional Design: 20 Years Later](https://doi.org/10.1007/s10648-019-09465-5). Die konkrete Umsetzung bleibt eine didaktische Entscheidung für die jeweilige Einheit.

## Lernbereich grob planen

Der Planungschat schätzt die Zahl der Einheiten zunächst auf die Hälfte der Lehrplanstunden. Anschließend nach Lernzielen und zusammenhängenden Aufgaben zuschneiden. Vier Stunden SQL zur 1:n-Beziehung können eine Einheit bilden.

Geführt einsteigen und früh viel Zeit für eigene Arbeit am Rechner einplanen. Für besondere Aktivitäten dienen 25 % der Stunden je Lernbereich als grobe Orientierung. Je nach fachlichem Nutzen können es mehr, weniger oder auch gar keine sein. Die Auswahl erfolgt gemeinsam bei der Feinplanung.

Aktivität und Lernzweck in einem Satz bei der passenden Einheit nennen. Bei Nebenläufigkeit könnten zwei Schüler denselben Zähler erhöhen und untersuchen, wann eine Erhöhung verloren geht. Weitere Ideen sind ein Protokolltest in Gruppen oder ein SQL-Escape-Room zum Datenschutz.

## 1. Ideen, Ziele und Ausgangsproblem sammeln

Als Richtlinie ungefähr drei Lernziele pro 45 Minuten festhalten, dazu benötigte Theorie, einen geeigneten Kontext und mögliche Aufgabenformate. Eine Website-Einheit kann mehrere Schulstunden umfassen; für sie gilt keine feste Obergrenze von drei Lernzielen. Vorhandene PULT-Planungen dienen als Grundlage und dürfen begründet angepasst werden. Nicht jede Aufgabe benötigt ein eigenes ausformuliertes Lernziel.

## 2. Lernweg und Sicherung skizzieren

Ausgangsfrage, Beispiele, wesentliche Schüleraktivitäten und Rückkehr zur Ausgangsfrage in eine sinnvolle Reihenfolge bringen. Daneben festlegen, welche Inhalte die Sicherung enthalten soll und welche Beiträge die Schüler dazu leisten. Stichpunkte genügen zunächst; Aufgaben und Sicherung müssen noch nicht fertig ausformuliert sein.

## 3. Theorie inhaltlich vollständig ausarbeiten

Texte, Überschriften, Tabellen, Beispiele und Erklärungen so ausarbeiten, dass sie ohne mündlichen Vortrag verständlich sind. Für Animationen und interaktive Darstellungen zunächst den Ablauf beschreiben: Was wird gezeigt, verändert oder hervorgehoben? Welche Schritte lassen sich einzeln anwählen? Aufwendige Medien noch nicht allein aufgrund eines ersten Textentwurfs produzieren.

Der Theorieteil ist damit das erste vollständig ausgearbeitete Erklärmaterial. Er orientiert sich bereits am geplanten Lernweg.

## 4. Präsentation und Erarbeitungsaufgaben gemeinsam ausarbeiten

Aus Theorie und Lernweg die Folien sowie die Arbeitsaufträge im Bereich „Unterricht“ entwickeln. Erklärungen, Schüleraktivitäten, Vorhersagen, Rückmeldungen und Besprechungen aufeinander abstimmen. Die Präsentation erhält ihre eigene Dramaturgie mit Fragen, Pausen und zunächst offenen Problemen; sie ist keine bloße Aufteilung des Theorietexts auf Folien.

Im Unterrichtsbereich keine abrufbaren Musterlösungen zu den Arbeitsaufträgen anbieten. Die Besprechung erfolgt gemeinsam; zugehörige Lösungen können in der Präsentation schrittweise eingeblendet werden. Automatische Rückmeldungen sowie separate ausgearbeitete Beispiele zu anderen Aufgaben bleiben möglich. Aufklappbare Aufgabenlösungen gehören auf die Übungsseite.

Übernommene Unterrichtsantworten direkt vor der Eingabe mit `components/summary-cue` kennzeichnen. Kurz sagen, ob die Übernahme eine erfolgreiche Prüfung voraussetzt.

Ein möglicher Baustein sind gleich aufgebaute Eingabefelder auf Schülerseite und Präsentationsfolie: Die Schüler formulieren eigene Einträge, der Lehrer hält im Gespräch Vorschläge beziehungsweise eine abgestimmte Formulierung fest. Die Schüler vergleichen und korrigieren eigenverantwortlich. Die Eingaben bleiben getrennt; eine automatische Synchronisation ist dafür nicht erforderlich. Geeignete eigene Ergebnisse fließen in die Sicherung ein. Deren Reihenfolge kann von der Reihenfolge der Erarbeitung abweichen.

### Einstieg auf Folien

Nach dem Titel folgt in der Regel eine Einstiegsfolie. Eine kurze Überschrift benennt die Situation. Ein bis zwei Sätze geben bei Bedarf den Kontext. Darunter steht als hervorgehobene Zeile die Leitfrage oder ein Gesprächsauftrag. Den Wortlaut bei der Planung der jeweiligen Stunde festlegen. Eine Wiederholungsstunde kann nach dem Titel direkt ins erste Beispiel einsteigen.

Der Dateikopf der **Unterrichtseinheit** enthält den Einstieg. Für eine Stunde ohne Einstiegsfolie entfällt der gesamte Eintrag. Beispiel aus den Grundlagen:

```yaml
opening:
  title: Eine Suche in der Schulbibliothek
  context: Im Bibliotheksprogramm wählt ein Schüler die Kategorie „Abenteuer“. Der Katalog zeigt ihm daraufhin nur Abenteuerbücher an.
  prompt: Wie funktioniert dieser Filter?
```

Der Generator ordnet den Einstieg der Präsentation dieser Einheit zu. Neue HTML-Präsentationen legen ihre Fachfolien in den Block `{{ define "presentation/slides" }} … {{ end }}`. Die gemeinsame Vorlage `templates/presentation.html` setzt den Titel und gegebenenfalls den Einstieg davor. Der Kontext ist optional. Für eine individuell gesetzte Titelfolie kann die Präsentation `components/presentation-title` definieren. Für die Frage notwendiges Anschauungsmaterial kann sie im Block `components/opening-material` ergänzen. In Einheit 3 ist das beispielsweise die Tabelle der verfügbaren Räume.

Soll auf der Unterrichtsseite derselbe Impuls stehen, verwendet sie `{{ template "components/opening-text" .Metadata.Opening }}`. Die Entscheidung, auf welchem Gerät die Schüler interaktives Material bedienen, gehört zur jeweiligen Einheit.

### Arbeitsphasen auf Folien

**Bestätigt am 10. Dezember 2026.** Referenz ist die [Präsentation „Variablen und Kontrollstrukturen“](../content/informatik/10/programmierung/variablen-kontrollstrukturen/praesentation.html).

- Wenn vor einer Aufgabe ein Lösungsweg erklärt wird, ein analoges Beispiel verwenden: gleiche Grundidee und vergleichbare Schwierigkeit, aber keine vorweggenommene Lösung der anschließenden Unterrichtsaufgabe. Lösungen dieser Aufgabe bleiben der späteren Besprechung vorbehalten. Bei Aufgaben zum eigenständigen Entdecken keine solche Voraberklärung erzwingen.
- Den Arbeitsbeginn mit einem kurzen Hinweis wie „Bearbeitet jetzt Aufgabe 2a)“ anzeigen. Dafür oben rechts auf den betreffenden Folien einen festen Bereich freihalten; Position und Gestaltung bleiben gleich. Der Hinweis verlinkt auf die betreffende Unterrichtsaufgabe.
- Den Hinweis nach den Erklär- oder Ablaufschritten mit einem eigenen Klick einblenden. Dabei das vollständige analoge Beispiel sichtbar lassen, Überschrift und übrigen Inhalt leicht abblenden und temporäre Ablaufmarkierungen entfernen. Keine Lösung der Unterrichtsaufgabe einblenden. Bei einer anschließenden Besprechung auf derselben Folie steht der Hinweis vor den Lösungsschritten und verschwindet mit deren Beginn; sonst wechselt erst der nächste Klick die Folie.
- Rückwärts nimmt genau diesen Schritt zurück: Hinweis ausblenden, Abblendung aufheben und letzte Ablaufmarkierung wiederherstellen. Ein Neustart des Beispiels setzt auch den Hinweis zurück. Verborgene Hinweise belegen bereits ihren Platz, sind aber weder fokussierbar noch für Hilfstechnologien als aktueller Arbeitsauftrag sichtbar. Reduzierte Bewegung respektieren.

Die Beschreibung wird hier gepflegt; Einheitenplanungen verweisen darauf und halten nur konkrete Zuordnungen, Freigaben und Abweichungen fest. Die gemeinsame Seitenhülle steht in `templates/presentation.html`, die Gestaltung in `web/css/presentation.css` und die umkehrbare Schrittsteuerung in `web/js/presentation.js`. Inhalte und fachliche Darstellungen bleiben in den Einheiten beziehungsweise ihren wiederverwendbaren Bausteinen.

Folien mit Arbeitsbeginn verwenden `components/presentation-heading` mit `ID` (bestehende Überschriften-ID), `Title` und `Task`. `Task` konfiguriert `components/presentation-task-cue`:

| Angabe | Bedeutung |
| --- | --- |
| `Label`, `URL` | Kurzer Verweis wie „Aufgabe 2a)“ und Link zur Unterrichtsaufgabe; die URL mit `pageURL` bilden. |
| `Step` | Einblendungsschritt, gewöhnlich `1`. |
| `After: true` | Schritt nach allen bisherigen Erklär- und Animationsschritten; ohne `After` gehört er zur normalen `data-reveal`-Folge. |
| `HideAt` (optional) | Schritt, mit dem die Besprechung beginnt und der Hinweis wieder verschwindet; zählt innerhalb derselben Folge wie `Step`. |

Beispiel nach einem Programmablauf:

```gotemplate
{{ template "components/presentation-heading" (dict "ID" "beispiel-titel" "Title" "Ein Beispiel" "Task" (dict "Label" "Aufgabe 1" "URL" (printf "%s#aufgabe-1" (pageURL "einheit-id")) "Step" 1 "After" true)) }}
```

Für Auftrag → Arbeitsbeginn → Lösung auf derselben Folie: `Step: 1`, `HideAt: 2`, ohne `After`; die Lösung erhält `data-reveal="2"`. Vorhandene Ausgangsdaten bleiben bis Schritt 2 sichtbar. Der Folienkopf reserviert den Platz auch bei verborgenem Hinweis. Überschrift und übrige direkte Inhaltsblöcke werden während der Arbeitsphase gemeinsam abgeblendet; direkt an der Folie liegende Einblendungsfragmente bei Bedarf in einen Inhaltsblock legen, damit sich die beiden Sichtbarkeiten nicht überlagern. Die vorhandenen Programmablaufmarkierungen verschwinden nur optisch und werden beim Zurückschalten wieder sichtbar. Formulare bleiben bedienbar und ihre Eingaben erhalten.

Bildschirmseiten und Folien teilen sich [Farben und Schriftarten](../web/css/sonnengelb-palette.css). Gestaltung und Bedienung in [der Folienvorlage](../web/css/presentation.css) und der gemeinsamen Steuerung pflegen. Gelb markiert den aktuellen Schritt, Grün ein Ergebnis. Aktive Codezeilen über die ganze Breite hinterlegen, nie unterstreichen. Für Java `trace-code` und `trace-line` verwenden. `data-highlight-step` markiert eine Zeile beim angegebenen Folienschritt.

Die Abschlussfolie zur selbstständigen Übung verwendet `components/presentation-practice`. Sie übernimmt die Gestaltung der OOP-Wiederholung: vertikal zentrierter Auftrag „Bearbeitet jetzt die Aufgaben auf der Übungsseite.“ und darunter der Link „Übungsseite öffnen“. Ein zusätzliches Aufgabenbanner ist hier nicht nötig. `ID` bestimmt die stabile Folien-ID, `URL` verweist auf die zugehörige Übungsseite; die Gestaltung liegt ebenfalls in `web/css/presentation.css`.

```gotemplate
{{ template "components/presentation-practice" (dict "ID" "ueben" "URL" (pageURL "einheit-uebung-id")) }}
```

## 5. Übungen und Zusatzaufgaben ergänzen

Aufgaben zur Anwendung, Festigung und Vertiefung erstellen, einschließlich Lösungen und geeigneter Rückmeldungen. Zusätzliche Übungsmenge und Vertiefung können bereits Teil einer abgestuften Übungsreihe mit frei zugänglichen Lösungen sein; ein eigener Zusatzaufgabenblock ist dann nicht erforderlich. Separate Zusatzaufgaben stehen andernfalls gesammelt am Ende des jeweiligen Aufgabenteils und bieten frei zugängliche Lösungen. Die Auswahl für den Aufgabenexport festlegen; Zusatzaufgaben und deren Lösungen bleiben nach der bisherigen Vereinbarung ausgeschlossen.

## 6. Medien fertigstellen und den Ablauf prüfen

Geplante Animationen und Interaktionen umsetzen und an passenden Stellen wiederverwenden. Vorhandene geeignete Materialien können schon früher eingesetzt werden. Den Ablauf aus Schülersicht durchspielen: verständliche Arbeitsaufträge, nachvollziehbare Übergänge, Bedienung auf Tablet und PC, erhaltene Eingaben sowie vollständige Sicherung und Exporte.

## Rollen der Bereiche

| Bereich | Aufgabe |
| --- | --- |
| Unterricht | Gemeinsame Arbeitsseite der Einheit mit Einstieg, Erarbeitungsaufgaben, Übungen und gegebenenfalls Zusatzaufgaben. Alle Arbeitsaufträge und benötigten Materialien sind dort zugänglich. |
| Theorie | Eigenständig verständliche Referenz zum Nachlesen, Nacharbeiten und Selbstlernen, auch für Vertretungsstunden. Enthält dieselben zentralen Probleme und Beispiele, einschließlich Animationen und interaktiver Demonstrationen. |
| Präsentation | Begleitet das Unterrichtsgespräch und steuert den Wechsel zwischen Erklärung, eigener Tätigkeit und Besprechung. HTML-Präsentationen werden erprobt. |
| Sicherung | Druckaktion, keine dritte Website-Ansicht. Wesentliche Theorie mit Beispielen auf möglichst einer, höchstens zwei A4-Seiten. Eigene Ergebnisse können bei didaktischem Nutzen aufgenommen werden. |
| Aufgabenexport | Bewusste Auswahl bereits bearbeiteter Übungen, etwa als Rückseite der Sicherung. Korrekt geprüfte und seitdem unveränderte eigene SQL-Lösungen übernehmen; sonst Musterlösungen einsetzen. |

Im geführten Unterricht werden die Unterrichtsseite und die Präsentation verwendet; der Theoriebereich ist für diesen regulären Ablauf nicht vorgesehen. Er dient dem eigenständigen Nachlesen, Nacharbeiten und Erarbeiten ohne mündlichen Vortrag. Für selbstständige Arbeit können Aufgaben auf passende Theorieabschnitte verweisen. Die Theorie bleibt zunächst frei zugänglich; mögliches vorzeitiges Nachsehen wird bei der Erprobung in Kauf genommen.

Die Sicherung soll fachlich richtige Ergebnisse enthalten. Die Korrektur freier Erläuterungen liegt in der Verantwortung der Schüler; dafür ist keine automatische Prüfung nötig. Bei übernommenen SQL-Übungen ist dagegen eine erfolgreiche Prüfung erforderlich. Die Datenbankeinführung verwendet eine Theorie-Vorderseite und eine Übungsrückseite. Feste Textflächen und eine Prüfung auf Überlauf verhindern abgeschnittene Antworten oder zusätzliche Seiten.

Die Website ist der Arbeitsort. Papierausdrucke und verteilte PDF-Arbeitsblätter sind kein Bestandteil des regulären Ablaufs. Ein Export kann die erarbeiteten Ergebnisse außerhalb der Website verfügbar machen.

## Aktuelle Planung

Je Lernbereich und Kursvariante eine Datei mit Stundenrahmen laut Lehrplan, Kompetenzen und Einheiten. Pro Einheit didaktische Entscheidungen, Stand je Teil, Freigaben mit Datum und Umfang sowie nächsten Schritt festhalten.

Geplant ist eine automatische Übersicht aus [Kursverzeichnis](../content/courses.yaml) und Planungen, einschließlich ungeplanter Lernbereiche. Bis dahin Tabelle und Detailplanung gemeinsam pflegen.

Stand am 17. Dezember 2026. Alle sieben Präsentationen und vier Sicherungen dürfen in Sonnengelb veröffentlicht werden. Außer bei „Klassen und Objekte“ bleiben die bisherigen Freigaben unverändert. Die Gestaltung der übrigen sechs Präsentationen steht zur Durchsicht.

Datenbanken 9 · Zur Durchsicht stehen die [Tabellennamen und die drei Hinweise zur Sicherung](planung/datenbanken-09-pruefstand.md#offene-durchsicht).

| Einheit | Stand | Wo weiterarbeiten? |
| --- | --- | --- |
| 9 · Grundlagen von Datenbanken | Theorie und Vorderseite freigegeben. Sonnengelb für beide Seiten am 17. Dezember bestätigt. | Die neue Arbeitsphasenfolge auf den Folien zusammen mit Unterrichtsaufgabe 2 durchsehen, anschließend die Rückseite der Sicherung. |
| 9 · SQL-Abfragen verfeinern | Alle fünf Teile am 15. Dezember 2026 abgeschlossen. Am 16. Dezember erprobt. | Sicherung in Sonnengelb, Tabellennamen und Hinweis bei Aufgabe 3 prüfen. Danach „Daten mit SQL auswerten“. |
| 9 · Daten mit SQL auswerten | Theorie freigegeben. Unterricht, Übung und Präsentation liegen als Entwürfe vor. | Erarbeitung und Folien durchsehen, anschließend die Übungen auswählen und die Sicherung ausarbeiten. |
| 9 · Datenbanken modellieren | Überarbeitete Theorie und weitere Materialien zur Durchsicht. | Den Übergang von den Objekten zur Klasse und die Erklärung des Primärschlüssels prüfen, danach die Modellierungsaufgaben. |
| 9 · Datenbanken umsetzen | Theorie freigegeben. Unterricht, Übung und Präsentation zur Durchsicht. | Aufträge, Hilfen und Bedienung der SQL-Werkstatt durchspielen. |
| 10 · Variablen und Kontrollstrukturen | Einheit am 13. Dezember abgeschlossen. | Sicherung in Sonnengelb durchsehen. |
| 10 · Klassen und Objekte | Präsentation und zweiseitige Sicherung am 17. Dezember 2026 beschlossen. | Bauplan-Erklärung und Sichtbarkeiten auf der Klassenkarte durchsehen. Testklassen auf Schulgeräten erproben. |

Die einzelnen Freigaben für Informatik 9 stehen im [Prüfstand Datenbanken](planung/datenbanken-09-pruefstand.md). Die [Gesamtplanung](planung/datenbanken-09-ntg.md) und der [Lernweg der Einführung](planung/datenbanken-einfuehrung.md) erläutern die fachlichen Entscheidungen.

Für Informatik 10 führen die [OOP-Rahmenplanung](planung/oop-10-ntg.md) und die Einheitenplanungen zu [Variablen und Kontrollstrukturen](planung/oop-wiederholung-variablen-kontrollstrukturen.md) und [Klassen und Objekten](planung/oop-wiederholung-klassen-objekte.md) die Einzelheiten.
