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
	before := outputSnapshot(t, []string{root + "/" + summaryOutput})
	replaceTestText(t, root, summarySource, `.SQL.Task "db-sql-buchtitel"`, `.SQL.Task "fehlt"`)
	if _, err := Build(root); err == nil || !strings.Contains(err.Error(), "unbekannte SQL-Aufgabe") {
		t.Fatalf("unbekannte Aufgabe muss fehlschlagen: %v", err)
	}
	assertOutputUnchanged(t, before)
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
