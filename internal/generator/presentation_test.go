package generator

import (
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"testing"
)

const presentationSource = "content/informatik/09/datenbanken/einfuehrung/praesentation.html"
const presentationOutput = "web/informatik/09/datenbanken/einfuehrung/praesentation/index.html"

func TestPresentationUsesOwnLayoutAndDiscreetLessonLink(t *testing.T) {
	root := exampleProject(t)
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	lesson := readTestFile(t, root, lessonOutput)
	if !strings.Contains(lesson, `class="presentation-link" href="praesentation/"`) {
		t.Fatal("Präsentationslink im Seitenfuß fehlt")
	}
	presentation := readTestFile(t, root, presentationOutput)
	for _, expected := range []string{`class="presentation-page"`, `data-work-role="teacher"`, `data-unit-id="db-einfuehrung"`, `href="../"`, `href="../../../../../css/presentation.css?v=`, `src="../../../../../js/presentation.js?v=`, `id="meaning-select"`, `Die Insel hinter dem Nebel`} {
		if !strings.Contains(presentation, expected) {
			t.Errorf("Präsentation enthält nicht %q", expected)
		}
	}
	if len(regexp.MustCompile(`<section class="slide(?: |")`).FindAllString(presentation, -1)) != 10 || strings.Contains(presentation, `class="sidebar"`) {
		t.Fatal("Folien oder eigene Seitenhülle fehlen")
	}
	for _, output := range []string{"web/informatik/09/index.html", "web/informatik/09/theorie/index.html", theoryOutput, summaryOutput} {
		if strings.Contains(readTestFile(t, root, output), `praesentation/`) {
			t.Errorf("Präsentation unerwartet in Navigation von %s", output)
		}
	}
}

func TestPresentationFollowsMovedLesson(t *testing.T) {
	root := exampleProject(t)
	base := "content/informatik/09/datenbanken/"
	for _, names := range [][2]string{{"einfuehrung.html", "start.html"}, {"einfuehrung", "start"}} {
		if err := os.Rename(filepath.Join(root, base, names[0]), filepath.Join(root, base, names[1])); err != nil {
			t.Fatal(err)
		}
	}
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	output := readTestFile(t, root, "web/informatik/09/datenbanken/start/praesentation/index.html")
	if !strings.Contains(output, `href="../#abfrage-schreiben"`) {
		t.Fatal("Inhaltslink folgt nicht der verschobenen Einheit")
	}
	if !strings.Contains(readTestFile(t, root, "web/informatik/09/datenbanken/start/index.html"), `href="praesentation/"`) {
		t.Fatal("Präsentationslink folgt nicht der Einheit")
	}
}

func TestGuidedSQLTaskUsesSharedSourceOutsideExercisePicker(t *testing.T) {
	root := exampleProject(t)
	replaceTestText(t, root, "data/datenbanken-sql.yaml", "title: Eine SQL-Abfrage schreiben", "title: Verfügbare Bücher suchen")
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	lesson := readTestFile(t, root, lessonOutput)
	presentation := readTestFile(t, root, presentationOutput)
	for _, output := range []string{lesson, presentation} {
		if !strings.Contains(output, "Verfügbare Bücher suchen") || !strings.Contains(output, "Verwende AND und NOT.") {
			t.Fatal("Unterricht und Präsentation müssen denselben Auftrag verwenden")
		}
		if strings.Contains(output, `id="reihenfolge"`) || strings.Contains(output, "db-sql-reihenfolge") {
			t.Fatal("entfallene Reihenfolgeaufgabe noch enthalten")
		}
	}
	if !strings.Contains(lesson, `data-task-id="db-sql-erarbeitung-not"`) || !strings.Contains(lesson, `data-task-id="db-filterablauf"`) {
		t.Fatal("SQL-Erarbeitung oder weiterhin benötigte Filteraufgabe fehlt")
	}
	start := strings.Index(lesson, `<section id="abfrage-schreiben"`)
	if start < 0 {
		t.Fatal("SQL-Schreibaufgabe fehlt")
	}
	guided := strings.SplitN(lesson[start:], "</section>", 2)[0]
	if strings.Contains(guided, `class="sql-solution"`) || !strings.Contains(guided, `aria-label="Lösungsbeispiel"`) || !strings.Contains(guided, "NOT Kategorie") {
		t.Fatal("Schreibaufgabe braucht ein separates Beispiel statt ihrer eigenen Lösung")
	}
	if strings.Count(lesson, `class="sql-solution"`) != 12 {
		t.Fatal("Die zwölf Übungen müssen ihre aufklappbaren Lösungen behalten")
	}
	if strings.Contains(presentation, `id="spalten-beispiel"`) || strings.Count(presentation, "data-function-flow") != 1 {
		t.Fatal("Es muss genau ein zentrales Funktionsbeispiel geben")
	}
	pickerStart := strings.Index(lesson, `<select id="sql-aufgabenauswahl"`)
	if pickerStart < 0 {
		t.Fatal("SQL-Aufgabenpicker fehlt")
	}
	picker := strings.SplitN(lesson[pickerStart:], "</select>", 2)[0]
	if strings.Contains(picker, "db-sql-erarbeitung-not") || strings.Count(picker, "<option ") != 12 {
		t.Fatal("Erarbeitung muss außerhalb der zwölf Übungen stehen")
	}
}

func TestInvalidPresentationsLeaveOutputUntouched(t *testing.T) {
	tests := []struct{ name, old, replacement, want string }{
		{"fehlende Einheit", "lesson: db-einfuehrung", "lesson: fehlt", "Referenz"},
		{"falscher Referenztyp", "lesson: db-einfuehrung", "lesson: db-grundlagen", "vom Typ lesson"},
		{"fehlende Zuordnung", "lesson: db-einfuehrung", "", "benötigt lesson"},
		{"eigene Position", "lesson: db-einfuehrung", "lesson: db-einfuehrung\norder: 10", "kein order"},
		{"falscher Pfad", "lesson: db-einfuehrung", "lesson: andere-einheit", "Präsentation muss unter"},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			root := exampleProject(t)
			files, err := Build(root)
			if err != nil {
				t.Fatal(err)
			}
			before := outputSnapshot(t, files)
			if test.name == "falscher Pfad" {
				unit := strings.ReplaceAll(readTestFile(t, root, lessonSource), "db-einfuehrung", "andere-einheit")
				unit = strings.ReplaceAll(unit, "order: 10", "order: 20")
				writeTestFile(t, root, "content/informatik/09/datenbanken/andere.html", unit)
			}
			replaceTestText(t, root, presentationSource, test.old, test.replacement)
			if _, err := Build(root); err == nil || !strings.Contains(err.Error(), test.want) {
				t.Fatalf("%q erwartet, erhalten %v", test.want, err)
			}
			assertOutputUnchanged(t, before)
		})
	}
}
