package generator

import (
	"os"
	"path/filepath"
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
	if strings.Count(presentation, `class="slide"`) != 11 || strings.Contains(presentation, `class="sidebar"`) {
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
	if !strings.Contains(output, `href="../#reihenfolge"`) {
		t.Fatal("Inhaltslink folgt nicht der verschobenen Einheit")
	}
	if !strings.Contains(readTestFile(t, root, "web/informatik/09/datenbanken/start/index.html"), `href="praesentation/"`) {
		t.Fatal("Präsentationslink folgt nicht der Einheit")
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
