package generator

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

const theorySource = "content/informatik/09/theorie/datenbanken.html"
const theoryOutput = "web/informatik/09/theorie/datenbanken/index.html"
const summarySource = "content/informatik/09/datenbanken/einfuehrung/sicherung.html"
const summaryOutput = "web/informatik/09/datenbanken/einfuehrung/sicherung/index.html"

func TestTheoryAndSummaryAreGeneratedWithNavigation(t *testing.T) {
	root := exampleProject(t)
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	theory := readTestFile(t, root, theoryOutput)
	for _, part := range []string{
		`class="preview-page reading-page theory-page"`,
		`href="../../../../css/database-theory.css?v=`,
		`src="../../../../js/database-theory.js?v=`,
		`href="../../datenbanken/einfuehrung/"`,
		`data-print-summary="../../datenbanken/einfuehrung/sicherung/"`,
		`data-page-id="db-grundlagen"`, `data-query-next`, `data-term-table`,
		`<td>Die Insel hinter dem Nebel</td>`, `240 Büchern`,
	} {
		if !strings.Contains(theory, part) {
			t.Errorf("Theorie enthält nicht %q", part)
		}
	}
	for _, table := range []struct {
		marker string
		rows   int
	}{
		{"data-library-table", 240}, {"data-magazines", 6},
	} {
		_, rest, found := strings.Cut(theory, "<table "+table.marker)
		if !found {
			t.Fatalf("Tabelle %s fehlt", table.marker)
		}
		content, _, _ := strings.Cut(rest, "</table>")
		if got := strings.Count(content, "<tr>") - 1; got != table.rows {
			t.Errorf("%s: %d statt %d Datensätze", table.marker, got, table.rows)
		}
	}
	summary := readTestFile(t, root, summaryOutput)
	for _, part := range []string{`data-unit-id="db-einfuehrung"`, `class="print-page"`, `data-print-answer="meaning-select"`, `data-print-task="db-sql-buchtitel"`} {
		if !strings.Contains(summary, part) {
			t.Errorf("Sicherung enthält nicht %q", part)
		}
	}
	index := readTestFile(t, root, "web/informatik/09/theorie/index.html")
	for _, part := range []string{`http-equiv="refresh" content="0; url=../"`, `href="../">Zur Übersicht Informatik 9</a>`} {
		if !strings.Contains(index, part) {
			t.Errorf("Weiterleitung der alten Theorieübersicht enthält nicht %q", part)
		}
	}
	if strings.Contains(index, "<script") || strings.Contains(index, "<nav") || strings.Contains(index, `href="datenbanken/"`) {
		t.Fatal("Die alte Theorieübersicht darf kein zusätzliches Menü anbieten")
	}
	if strings.Contains(readTestFile(t, root, "web/informatik/10/index.html"), `aria-label="Kursansicht"`) {
		t.Fatal("Theorienavigation ohne Theoriekapitel")
	}
}

func TestTheoryReferencesSurviveMovingChapter(t *testing.T) {
	root := exampleProject(t)
	writeTestFile(t, root, lessonSource, readTestFile(t, root, lessonSource)+`
<a href="{{ pageURL "db-grundlagen" }}#tabellen">Tabellen</a>`)
	if err := os.Rename(filepath.Join(root, theorySource), filepath.Join(root, "content/informatik/09/theorie/sql.html")); err != nil {
		t.Fatal(err)
	}
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	for _, file := range []string{lessonOutput} {
		output := readTestFile(t, root, file)
		if strings.Contains(output, "theorie/datenbanken/") || !strings.Contains(output, "theorie/sql/") {
			t.Errorf("ID-Verweis in %s wurde nicht aktualisiert", file)
		}
	}
	if !strings.Contains(readTestFile(t, root, lessonOutput), `href="../../theorie/sql/#tabellen"`) {
		t.Fatal("ID-Link im Inhaltsfragment wurde nicht aktualisiert")
	}
}

func TestTheoryCanBeSharedAndExistWithoutLessons(t *testing.T) {
	root := exampleProject(t)
	writeTestFile(t, root, "content/informatik/09/datenbanken/uebung.md", `---
id: db-uebung
title: Weitere Abfragen
description: Eine Übung
course: informatik-09-ntg
area: datenbanken
order: 20
theory: db-grundlagen
---

Ein **Arbeitsauftrag** mit eingebettetem HTML: <span>SQL</span>.
`)
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	output := readTestFile(t, root, theoryOutput)
	assertInOrder(t, output, []string{`>Unterricht · Grundlagen von Datenbanken</a>`, `>Unterricht · Weitere Abfragen</a>`})
	if strings.Contains(output, `class="unit-navigation"`) {
		t.Fatal("Gemeinsame Theorie darf keine aktuelle Unterrichtseinheit erraten")
	}
	if strings.Contains(readTestFile(t, root, "web/informatik/09/index.html"), `href="theorie/datenbanken/"`) {
		t.Fatal("Mit Unterrichtseinheiten verknüpfte Theorie soll keinen zusätzlichen Kurseintrag erhalten")
	}
	for _, file := range []string{lessonSource, summarySource, presentationSource, practiceSource, "content/informatik/09/datenbanken/uebung.md"} {
		if err := os.Remove(filepath.Join(root, file)); err != nil {
			t.Fatal(err)
		}
	}
	files, err := Build(root)
	if err != nil {
		t.Fatal(err)
	}
	if len(files) != pagesWithoutLessons+2 {
		t.Fatalf("%d Seiten erwartet, erhalten %d", pagesWithoutLessons+2, len(files))
	}
	if strings.Contains(readTestFile(t, root, theoryOutput), `aria-label="Unterrichtseinheit"`) {
		t.Fatal("Ein alleinstehendes Theoriekapitel soll keine leere Einheiten-Navigation haben")
	}
	course := readTestFile(t, root, "web/informatik/09/index.html")
	if !strings.Contains(course, `href="theorie/datenbanken/"`) || !strings.Contains(course, `<p>Theorie</p>`) {
		t.Fatal("Alleinstehende Theorie muss von der Kursübersicht aus erreichbar sein")
	}
	if strings.Contains(course, `class="course-status"`) || strings.Contains(course, "course-outline") {
		t.Fatal("Ein Kurs mit Theorie darf nicht als leer dargestellt werden")
	}
}

func TestContentErrorsLeaveAllPagesUntouched(t *testing.T) {
	for _, test := range []struct{ name, file, old, replacement, want string }{
		{"Typ", theorySource, "type: theory", "type: thory", "unbekannter Seitentyp"},
		{"Referenz", lessonSource, "theory: db-grundlagen", "theory: fehlt", "Referenz"},
		{"falscher Referenztyp", lessonSource, "theory: db-grundlagen", "theory: db-einfuehrung-sicherung", "vom Typ theory"},
		{"fremder Lernbereich", theorySource, "area: datenbanken", "area: funktionen", "selben Kurs und Lernbereich"},
		{"Sicherung ohne Einheit", summarySource, "lesson: db-einfuehrung", "lesson: fehlt", "Referenz"},
		{"fehlende CSS-Datei", theorySource, "css/database-theory.css", "css/fehlt.css", "fehlt.css"},
		{"Datenpfad", theorySource, "data: bibliothek.json", "data: ../bibliothek.json", "innerhalb von data/"},
		{"fehlende Daten", theorySource, "data: bibliothek.json", "data: fehlt.json", "fehlt.json"},
		{"defekte Daten", "data/bibliothek.json", `"columns":`, `"colums":`, "unknown field"},
		{"fehlender Wert", "data/bibliothek.json", `"BuchID": "101",`, "", "Werte passen nicht"},
		{"leere Tabelle", "data/bibliothek.json", `"columns": [`, `"columns": [], "unused": [`, "unknown field"},
		{"Inhaltsvorlage", theorySource, ".Data.Buch", ".Data.Unbekannt", "Unbekannt"},
		{"Baustein", "templates/components/table-content.html", ".Columns", ".Unbekannt", "Unbekannt"},
		{"Inhaltslink", presentationSource, `pageURL "db-einfuehrung"`, `pageURL "fehlt"`, "unbekannte Seiten-ID"},
		{"Ausschnitt", theorySource, `"Titel,Kategorie"`, `"Titel,Fehlt"`, "unbekannte Tabellenspalte"},
	} {
		t.Run(test.name, func(t *testing.T) {
			root := exampleProject(t)
			files, err := Build(root)
			if err != nil {
				t.Fatal(err)
			}
			before := outputSnapshot(t, files)
			replaceTestText(t, root, test.file, test.old, test.replacement)
			_, err = Build(root)
			if err == nil || !strings.Contains(err.Error(), test.want) {
				t.Fatalf("%q erwartet, erhalten %v", test.want, err)
			}
			assertOutputUnchanged(t, before)
		})
	}
}

func TestSharedTableDataIsEscapedAndReused(t *testing.T) {
	root := exampleProject(t)
	replaceTestText(t, root, "data/bibliothek.json", "Die Insel hinter dem Nebel", "Alice & <Bob>")
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	output := readTestFile(t, root, theoryOutput)
	// Katalog, Begriffstabelle, Ausgangs- und Ergebnistabelle.
	if strings.Count(output, "Alice &amp; &lt;Bob&gt;") != 4 || strings.Contains(output, "Alice & <Bob>") {
		t.Fatal("Daten nicht überall wiederverwendet oder unmaskiertes HTML")
	}
}
