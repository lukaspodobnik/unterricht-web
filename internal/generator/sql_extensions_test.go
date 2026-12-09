package generator

import (
	"path/filepath"
	"reflect"
	"regexp"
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
	units := []string{"sql-verfeinern", "sql-auswerten", "modellieren", "umsetzen"}
	for _, unit := range units {
		for _, folder := range []string{"datenbanken", "theorie"} {
			file := "content/informatik/09/" + folder + "/" + unit + ".html"
			writeTestFile(t, root, file, readTestFile(t, "../..", file))
		}
		file := "content/informatik/09/datenbanken/" + unit + "/praesentation.html"
		writeTestFile(t, root, file, readTestFile(t, "../..", file))
		file = "content/informatik/09/datenbanken/" + unit + "/uebung.html"
		writeTestFile(t, root, file, readTestFile(t, "../..", file))
	}
	files, err := Build(root)
	if err != nil {
		t.Fatal(err)
	}
	for _, unit := range units {
		lesson := readTestFile(t, root, "web/informatik/09/datenbanken/"+unit+"/index.html")
		practice := readTestFile(t, root, "web/informatik/09/datenbanken/"+unit+"/uebung/index.html")
		if (strings.HasPrefix(unit, "sql-") && strings.Count(practice, `class="sql-task"`) != 18) || !strings.Contains(lesson, `href="../../theorie/`+unit+`/"`) {
			t.Errorf("%s: Übungen oder Theorieverweis fehlen", unit)
		}
		course := readTestFile(t, root, "web/informatik/09/index.html")
		if !strings.Contains(course, `href="datenbanken/`+unit+`/"`) {
			t.Errorf("%s: Kursverweis fehlt", unit)
		}
		if !strings.Contains(lesson, `class="presentation-link" href="praesentation/"`) {
			t.Errorf("%s: Präsentation ist nicht über die Einheit erreichbar", unit)
		}
		deck := readTestFile(t, root, "web/informatik/09/datenbanken/"+unit+"/praesentation/index.html")
		ids := map[string]bool{}
		for _, match := range regexp.MustCompile(`\bid="([^"]+)"`).FindAllStringSubmatch(deck, -1) {
			if ids[match[1]] {
				t.Errorf("%s: doppelte Folien-/Baustein-ID %s", unit, match[1])
			}
			ids[match[1]] = true
		}
	}
	before := outputSnapshot(t, files)
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	assertOutputUnchanged(t, before)
}
