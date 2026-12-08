package generator

import (
	"strings"
	"testing"
)

func TestSummaryUsesPrintShellAndOriginalTasks(t *testing.T) {
	root := exampleProject(t)
	replaceTestText(t, root, "data/datenbanken-sql.yaml", "title: Buchtitel", "title: Buchtitel und mehr")
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	lesson := readTestFile(t, root, lessonOutput)
	summary := readTestFile(t, root, summaryOutput)
	if !strings.Contains(lesson, `data-print-summary="sicherung/"`) || strings.Contains(lesson, `href="sicherung/"`) {
		t.Fatal("Sicherung soll eine Druckaktion statt eines Seitenlinks sein")
	}
	for _, unwanted := range []string{`class="sidebar"`, `class="view-navigation"`, `data-personal-note`, `lesson-preview.js`} {
		if strings.Contains(summary, unwanted) {
			t.Errorf("Druckseite enthält alten Seitenbestandteil %s", unwanted)
		}
	}
	if strings.Count(summary, `class="print-page`) != 2 || strings.Count(summary, `data-print-task=`) != 6 {
		t.Fatal("zwei Druckseiten mit sechs ausgewählten Originalaufgaben erwartet")
	}
	if !strings.Contains(summary, "Buchtitel und mehr") || !strings.Contains(summary, `data-database-key="../../../../data/db-einfuehrung.sqlite?v=`) {
		t.Fatal("Sicherung übernimmt Aufgaben und Prüfschlüssel nicht aus der Unterrichtseinheit")
	}
	for _, asset := range []string{"css/database-summary.css?v=", "js/sql-highlight.js?v=", "js/summary-sql.js?v="} {
		if !strings.Contains(summary, asset) {
			t.Errorf("optionaler Druckbestandteil fehlt: %s", asset)
		}
	}
	if strings.Index(summary, "js/summary-content.js?v=") > strings.Index(summary, "js/summary-sql.js?v=") ||
		strings.Index(summary, "js/sql-highlight.js?v=") > strings.Index(summary, "js/summary-sql.js?v=") {
		t.Fatal("SQL-Ergänzung muss nach gemeinsamer Druckgrundlage und Syntaxfärbung geladen werden")
	}
	before := outputSnapshot(t, []string{root + "/" + summaryOutput})
	replaceTestText(t, root, summarySource, `.SQL.Task "db-sql-buchtitel"`, `.SQL.Task "fehlt"`)
	if _, err := Build(root); err == nil || !strings.Contains(err.Error(), "unbekannte SQL-Aufgabe") {
		t.Fatalf("unbekannte Aufgabe muss fehlschlagen: %v", err)
	}
	assertOutputUnchanged(t, before)
}

func TestSummaryWithoutDatabaseDependencies(t *testing.T) {
	root := exampleProject(t)
	writeTestFile(t, root, "content/informatik/09/programmierung/variablen.html", `---
id: variablen
type: lesson
title: Variablen
description: Wiederholung
course: informatik-09-ntg
area: programmierung
order: 10
---
<p>Eine kurze Unterrichtseinheit.</p>
`)
	writeTestFile(t, root, "content/informatik/09/programmierung/variablen/sicherung.html", `---
id: variablen-sicherung
type: summary
title: Variablen
description: Sicherung ohne Datenbank und persönliche Einträge
course: informatik-09-ntg
area: programmierung
lesson: variablen
---
<article class="print-page">
  <header class="print-header"><p class="print-context">Informatik 9 · Programmierung</p><h1>{{ .Metadata.Title }}</h1></header>
  <section class="print-section"><h2>Variablen</h2><p>Die Inhalte dieser Sicherung werden eigenständig gestaltet.</p></section>
  <footer class="print-footer"><span>L. Podobnik</span></footer>
</article>
`)
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	summary := readTestFile(t, root, "web/informatik/09/programmierung/variablen/sicherung/index.html")
	for _, expected := range []string{"css/summary-print.css?v=", "js/summary-content.js?v=", `data-unit-id="variablen"`, "eigenständig gestaltet"} {
		if !strings.Contains(summary, expected) {
			t.Errorf("allgemeiner Druckbestandteil fehlt: %s", expected)
		}
	}
	for _, unwanted := range []string{"database-summary", "sql-highlight", "summary-sql", "sqlite", "data-print-answer"} {
		if strings.Contains(summary, unwanted) {
			t.Errorf("einfache Sicherung enthält unnötigen Bestandteil: %s", unwanted)
		}
	}
}

func TestPrintedQueryResultMatchesVisibleExcerpt(t *testing.T) {
	source := dataTable{Columns: []string{"Titel", "Kategorie", "Verfügbar"}, Rows: []map[string]string{
		{"Titel": "Alice", "Kategorie": "Abenteuer", "Verfügbar": "ja"},
		{"Titel": "Bob", "Kategorie": "Abenteuer", "Verfügbar": "nein"},
		{"Titel": "Charlie", "Kategorie": "Fantasy", "Verfügbar": "ja"},
	}}
	result, err := queryTable(source, "Buch", "SELECT Titel FROM Buch WHERE Kategorie = 'Abenteuer' AND Verfügbar = 'ja';")
	if err != nil {
		t.Fatal(err)
	}
	if len(result.Rows) != 1 || result.Rows[0]["Titel"] != "Alice" {
		t.Fatalf("unerwartetes Ergebnis: %+v", result)
	}
	if _, err := queryTable(source, "Buch", "DELETE FROM Buch"); err == nil {
		t.Fatal("Druckbeispiel darf keine Daten verändern")
	}
}
