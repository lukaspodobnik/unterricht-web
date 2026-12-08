package generator

import (
	"path/filepath"
	"reflect"
	"strings"
	"testing"
)

func TestSQLExtensionsUseTheoryExamplesAndGenerateLinkedLessons(t *testing.T) {
	dataDir := filepath.Join("..", "..", "data")
	theory, err := readData(dataDir, "datenbanken-theorie.json")
	if err != nil {
		t.Fatal(err)
	}
	practice, err := readData(dataDir, "datenbanken-sql-erweiterungen.json")
	if err != nil {
		t.Fatal(err)
	}
	for _, name := range []string{"Buch", "Raum", "Zeitschrift"} {
		want, got := theory[name], practice[name]
		if !reflect.DeepEqual(got.Columns, want.Columns) || len(got.Rows) < len(want.Rows) || !reflect.DeepEqual(got.Rows[:len(want.Rows)], want.Rows) {
			t.Errorf("%s: Erarbeitungsausschnitt und Theoriebeispiel unterscheiden sich", name)
		}
	}
	root := exampleProject(t)
	for _, unit := range []string{"sql-verfeinern", "sql-auswerten"} {
		for _, folder := range []string{"datenbanken", "theorie"} {
			file := "content/informatik/09/" + folder + "/" + unit + ".html"
			writeTestFile(t, root, file, readTestFile(t, "../..", file))
		}
	}
	files, err := Build(root)
	if err != nil {
		t.Fatal(err)
	}
	for _, unit := range []string{"sql-verfeinern", "sql-auswerten"} {
		lesson := readTestFile(t, root, "web/informatik/09/datenbanken/"+unit+"/index.html")
		if strings.Count(lesson, `class="sql-task"`) != 18 || !strings.Contains(lesson, `href="../../theorie/`+unit+`/"`) {
			t.Errorf("%s: Übungen oder Theorieverweis fehlen", unit)
		}
		course := readTestFile(t, root, "web/informatik/09/index.html")
		if !strings.Contains(course, `href="datenbanken/`+unit+`/"`) {
			t.Errorf("%s: Kursverweis fehlt", unit)
		}
	}
	before := outputSnapshot(t, files)
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	assertOutputUnchanged(t, before)
}
