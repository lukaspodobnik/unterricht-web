package generator

import (
	"fmt"
	"path/filepath"
	"regexp"
	"strings"
	"testing"
)

func TestPracticeUsesUnitStateAndSeparateGroupedNavigation(t *testing.T) {
	root := exampleProject(t)
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	practice := readTestFile(t, root, practiceOutput)
	lesson := readTestFile(t, root, lessonOutput)
	for _, path := range []string{lessonOutput, practiceOutput, presentationOutput} {
		if strings.Count(readTestFile(t, root, path), "data-storage-warning") != 1 {
			t.Errorf("%s muss genau eine Speicherwarnung enthalten", path)
		}
	}
	for _, part := range []string{`data-page-id="db-einfuehrung-uebung"`, `data-unit-id="db-einfuehrung"`, `href="../"`, `href="../../../theorie/datenbanken/"`, `data-print-summary="../sicherung/"`, `data-database-url="../../../../../data/db-einfuehrung.sqlite?v=`, `data-database-key="../../../../data/db-einfuehrung.sqlite?v=`, `data-task-id="db-sql-buchtitel"`, `id="basis"`, `id="standard"`, `id="vertiefung"`} {
		if !strings.Contains(practice, part) {
			t.Errorf("Übungsansicht verliert %s", part)
		}
	}
	if strings.Count(practice, `class="sql-task"`) != 12 || strings.Contains(lesson, `data-task-id="db-sql-buchtitel"`) {
		t.Error("Übungen sind nicht vollständig ausgelagert")
	}
	if strings.Contains(practice, `data-task-id="db-sql-erarbeitung-not"`) || !strings.Contains(lesson, `data-task-id="db-sql-erarbeitung-not"`) {
		t.Error("Erarbeitungsaufgabe wurde verschoben")
	}
	assertInOrder(t, practice, []string{`>Theorie</a>`, `class="view-group view-group--work"`, `>Unterricht</a>`, `>Übung</a>`})
	if !regexp.MustCompile(`view-group--work[^>]*>[\s\S]*?>Unterricht</a><a [^>]+>Übung</a></div>`).MatchString(practice) {
		t.Error("Unterricht und Übung gehören nicht zu einer gemeinsamen Gruppe")
	}
	if strings.Contains(readTestFile(t, root, "web/informatik/09/index.html"), `einfuehrung/uebung/`) {
		t.Error("Übung darf keinen eigenen Eintrag in der Kursliste erzeugen")
	}
	// Jeder Picker und jede Überschrift muss auch mit drei Stufen eindeutig bleiben.
	ids := map[string]bool{}
	for _, match := range regexp.MustCompile(`\sid="([^"]+)"`).FindAllStringSubmatch(practice, -1) {
		if ids[match[1]] {
			t.Errorf("Doppelte ID: %s", match[1])
		}
		ids[match[1]] = true
	}
}

func TestPracticeReferenceErrorsLeaveOutputUntouched(t *testing.T) {
	for _, tc := range []struct{ old, replacement, want string }{
		{"lesson: db-einfuehrung", "lesson: fehlt", "Referenz"},
		{"lesson: db-einfuehrung", "lesson: db-grundlagen", "vom Typ lesson"},
		{"area: datenbanken", "area: funktionen", "unter content"},
		{"type: practice", "type: practice\norder: 10", "übernimmt"},
		{"type: practice", "type: practice\nsql_exercises: datenbanken-sql.yaml", "übernimmt"},
	} {
		t.Run(tc.replacement, func(t *testing.T) {
			root := exampleProject(t)
			files, err := Build(root)
			if err != nil {
				t.Fatal(err)
			}
			before := outputSnapshot(t, files)
			replaceTestText(t, root, practiceSource, tc.old, tc.replacement)
			if _, err := Build(root); err == nil || !strings.Contains(err.Error(), tc.want) {
				t.Fatalf("Erwartet %s, erhalten %v", tc.want, err)
			}
			assertOutputUnchanged(t, before)
		})
	}
}

func TestSharedTheoryGroupsPracticeWithTheCorrectUnit(t *testing.T) {
	root := exampleProject(t)
	writeTestFile(t, root, "content/informatik/09/datenbanken/zweite.md", "---\nid: zweite\ntitle: Zweite Einheit\ndescription: Weitere Aufgaben\ncourse: informatik-09-ntg\narea: datenbanken\norder: 20\ntheory: db-grundlagen\n---\nAufgaben.")
	writeTestFile(t, root, "content/informatik/09/datenbanken/zweite/uebung.md", "---\nid: zweite-uebung\ntype: practice\ntitle: Zweite Einheit\ndescription: Übungen\ncourse: informatik-09-ntg\narea: datenbanken\nlesson: zweite\n---\nÜbungen.")
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	theory := readTestFile(t, root, theoryOutput)
	assertInOrder(t, theory, []string{`>Theorie</a>`, `>Unterricht · Grundlagen von Datenbanken</a>`, `>Übung · Grundlagen von Datenbanken</a>`, `>Unterricht · Zweite Einheit</a>`, `>Übung · Zweite Einheit</a>`})
	if strings.Count(theory, `class="view-group view-group--work"`) != 2 {
		t.Error("Einheiten wurden in der gemeinsamen Theorie vermischt")
	}
	// Ein zweiter Übungsordner darf nicht still eine weitere Übungsansicht anlegen.
	writeTestFile(t, root, filepath.ToSlash(filepath.Join("content/informatik/09/datenbanken/zweite", "weitere.html")), strings.Replace(readTestFile(t, root, "content/informatik/09/datenbanken/zweite/uebung.md"), "id: zweite-uebung", "id: andere-uebung", 1))
	if _, err := Build(root); err == nil {
		t.Error("Zweite Übungsansicht akzeptiert")
	}
}

func TestPracticeInsertionRenumbersToolsAndKeepsAnswerKeys(t *testing.T) {
	root := exampleProject(t)
	source := readTestFile(t, root, practiceSource)
	header, _, ok := strings.Cut(source, "\n---\n")
	if !ok {
		t.Fatal("Dateikopf fehlt")
	}
	calls := `{{ template "components/practice-task" (practiceTask "schluessel" "Primärschlüssel") }}
{{ define "task/schluessel" }}{{ template "components/sql-lab-task" (dict "ID" .ID "Number" .Number "Rows" 3) }}{{ end }}`
	build := func(calls string) string {
		t.Helper()
		writeTestFile(t, root, practiceSource, header+"\n---\n"+calls)
		if _, err := Build(root); err != nil {
			t.Fatal(err)
		}
		return readTestFile(t, root, practiceOutput)
	}
	for i, body := range []string{calls, `{{ template "components/practice-task" (practiceTask "attribute" "Attribute") }}
{{ define "task/attribute" }}Nenne zwei Attribute.{{ end }}` + calls} {
		page := build(body)
		if !strings.Contains(page, fmt.Sprintf(`aria-label="SQL-Befehl zu Aufgabe %d"`, i+1)) || !strings.Contains(page, `data-answer="schluessel:sql"`) {
			t.Fatal("Das Einfügen einer Aufgabe muss die Werkzeugbeschriftung aktualisieren und den Speicherschlüssel erhalten")
		}
	}
}
