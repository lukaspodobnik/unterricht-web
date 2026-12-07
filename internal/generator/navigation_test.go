package generator

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestNewLessonsAppearInTheirAreaAndOrder(t *testing.T) {
	root := exampleProject(t)
	// Dateinamen und Titel laufen absichtlich gegen die gewünschte Reihenfolge.
	for _, entry := range []struct{ file, id, title, area, order string }{
		{"datenbanken/aaa", "zweite-db-einheit", "AAA", "datenbanken", "20"},
		{"datenbanken/zzz", "erste-db-einheit", "ZZZ", "datenbanken", "5"},
		{"funktionen/start", "erste-funktionen-einheit", "Funktionenaufgabe", "funktionen", "10"},
	} {
		writeTestFile(t, root, "content/informatik/09/"+entry.file+".md", "---\nid: "+entry.id+
			"\ntitle: "+entry.title+"\ndescription: Beispiel\ncourse: informatik-09-ntg\narea: "+entry.area+
			"\norder: "+entry.order+"\n---\n\nEine Aufgabe.\n")
	}
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	output := readTestFile(t, root, "web/informatik/09/index.html")
	assertInOrder(t, output, []string{
		`id="funktionen"`, `<h3>Funktionenaufgabe</h3>`, `id="datenbanken"`,
		`href="datenbanken/zzz/"`, `href="datenbanken/einfuehrung/"`, `href="datenbanken/aaa/"`,
		`id="programmierung"`,
	})
	// Eine Änderung an genau einer Quelle aktualisiert auch den Überblick.
	replaceTestText(t, root, lessonSource, "title: Einführung in Datenbanken", "title: Neuer Titel")
	replaceTestText(t, root, lessonSource, "summary: Grundbegriffe, Tabellen und eine erste SQL-Abfrage.", "summary: Neue Zusammenfassung.")
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	for _, file := range []string{lessonOutput, "web/informatik/09/index.html"} {
		output := readTestFile(t, root, file)
		if !strings.Contains(output, "Neuer Titel") || strings.Contains(output, "Einführung in Datenbanken") {
			t.Errorf("Titeländerung fehlt in %s", file)
		}
	}
	if !strings.Contains(readTestFile(t, root, "web/informatik/09/index.html"), "Neue Zusammenfassung.") {
		t.Fatal("Zusammenfassung nicht aktualisiert")
	}
}

func TestHomeUsesCatalogOrderAndIncludesEmptyCourses(t *testing.T) {
	root := exampleProject(t)
	// Beide Varianten tauschen ihre Position, unabhängig von Map-Schlüsseln.
	editCatalog(t, root, func(courses map[string]course) {
		ntg := courses["informatik-11-ntg"]
		late := courses["informatik-11-spaet-beginnend"]
		ntg.Order, late.Order = late.Order, ntg.Order
		courses[ntg.ID], courses[late.ID] = ntg, late
	})
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	output := readTestFile(t, root, "web/index.html")
	assertInOrder(t, output, []string{
		`href="informatik/06/"`, `href="informatik/07/"`, `href="informatik/09/"`,
		`href="informatik/10/"`, `href="informatik/11/spaet-beginnend/"`, `href="informatik/11/ntg/"`,
		`href="informatik/12/grundlegend/"`, `href="informatik/12/leistungsfach/"`,
		`href="informatik/12/spaet-beginnend/"`, `href="informatik/13/grundlegend/"`,
		`href="informatik/13/leistungsfach/"`,
	})
	if strings.Count(output, `class="course-link"`) != 11 || strings.Count(output, `class="grade-group"`) != 7 {
		t.Fatal("Jahrgänge oder Kursvarianten fehlen auf der Startseite")
	}
	emptyCourse := readTestFile(t, root, "web/informatik/06/index.html")
	for _, expected := range []string{
		"Lernbereich 2.1", "Noch keine Unterrichtseinheiten vorhanden.",
		`href="../../#jahrgang-6"`,
		`href="https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/6/nt_gym"`,
	} {
		if !strings.Contains(emptyCourse, expected) {
			t.Errorf("Leerer Kurs enthält nicht %q", expected)
		}
	}
}

func TestBuildWithoutLessonsAndAfterRemovingLesson(t *testing.T) {
	for _, existingOutput := range []bool{false, true} {
		root := exampleProject(t)
		if existingOutput {
			if _, err := Build(root); err != nil {
				t.Fatal(err)
			}
		}
		for _, source := range []string{lessonSource, theorySource, summarySource, presentationSource} {
			if err := os.Remove(filepath.Join(root, source)); err != nil {
				t.Fatal(err)
			}
		}
		files, err := Build(root)
		if err != nil {
			t.Fatal(err)
		}
		if len(files) != 12 {
			t.Fatalf("Startseite und 11 Kurse erwartet, erhalten: %d", len(files))
		}
		output := readTestFile(t, root, "web/informatik/09/index.html")
		if strings.Contains(output, "datenbanken/einfuehrung/") ||
			!strings.Contains(output, "Noch keine Unterrichtseinheiten vorhanden.") {
			t.Fatal("Kursübersicht enthält keine korrekte Darstellung ohne Einheiten")
		}
	}
}

func assertInOrder(t *testing.T, output string, parts []string) {
	t.Helper()
	previous := -1
	for _, part := range parts {
		position := strings.Index(output, part)
		if position <= previous {
			t.Fatalf("%q fehlt oder steht nicht in der vorgesehenen Reihenfolge", part)
		}
		previous = position
	}
}
