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
	// Vorher/Nachher folgt der Kursreihenfolge, nicht Titel oder Dateipfad.
	// Übungen und eindeutig zugeordnete Theorie öffnen dieselbe Nachbareinheit.
	for _, tc := range []struct{ file, previous, next string }{
		{lessonOutput, "../zzz/", "../aaa/"},
		{practiceOutput, "../../zzz/", "../../aaa/"},
		{theoryOutput, "../../datenbanken/zzz/", "../../datenbanken/aaa/"},
		{"web/informatik/09/datenbanken/zzz/index.html", "", "../einfuehrung/"},
		{"web/informatik/09/datenbanken/aaa/index.html", "../einfuehrung/", ""},
		{"web/informatik/09/funktionen/start/index.html", "", ""},
	} {
		page := readTestFile(t, root, tc.file)
		for _, direction := range []struct{ rel, target string }{{"prev", tc.previous}, {"next", tc.next}} {
			marker := `rel="` + direction.rel + `"`
			if direction.target == "" {
				if strings.Contains(page, marker) {
					t.Errorf("%s: %s darf keine Lernbereichsgrenze überschreiten", tc.file, direction.rel)
				}
			} else if !strings.Contains(page, marker+` href="`+direction.target+`"`) {
				t.Errorf("%s: %s muss zu %s führen", tc.file, direction.rel, direction.target)
			}
		}
	}
	if !strings.Contains(readTestFile(t, root, lessonOutput), `aria-label="Nächste Einheit: AAA"`) {
		t.Fatal("Der Pfeil muss Ziel und Richtung für assistive Technik benennen")
	}
	// Eine Änderung an genau einer Quelle aktualisiert auch den Überblick.
	replaceTestText(t, root, lessonSource, "title: Grundlagen von Datenbanken", "title: Neuer Titel")
	replaceTestText(t, root, lessonSource, "summary: Grundbegriffe, Tabellen und eine erste SQL-Abfrage.", "summary: Neue Zusammenfassung.")
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	for _, file := range []string{lessonOutput, "web/informatik/09/index.html"} {
		output := readTestFile(t, root, file)
		if !strings.Contains(output, "Neuer Titel") || strings.Contains(output, "Grundlagen von Datenbanken") {
			t.Errorf("Titeländerung fehlt in %s", file)
		}
	}
	if !strings.Contains(readTestFile(t, root, "web/informatik/09/index.html"), "Neue Zusammenfassung.") {
		t.Fatal("Zusammenfassung nicht aktualisiert")
	}
}

func TestSimpleSidebarKeepsCourseAndYearLinks(t *testing.T) {
	root := exampleProject(t)
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	for _, path := range []string{lessonOutput, practiceOutput, theoryOutput, "web/informatik/09/index.html"} {
		page := readTestFile(t, root, path)
		if strings.Contains(page, "Theorieübersicht") || strings.Contains(page, "Jahrgang wechseln") {
			t.Errorf("%s enthält die alte übergeordnete Navigation", path)
		}
		assertInOrder(t, page, []string{`class="site-course-link"`, `class="site-years-link"`, `>Alle Jahrgänge</a>`})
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
		for _, source := range []string{lessonSource, theorySource, summarySource, presentationSource, practiceSource} {
			if err := os.Remove(filepath.Join(root, source)); err != nil {
				t.Fatal(err)
			}
		}
		files, err := Build(root)
		if err != nil {
			t.Fatal(err)
		}
		if len(files) != pagesWithoutLessons {
			t.Fatalf("Startseite, Trainerübersicht, zwei Trainer und 11 Kurse erwartet, erhalten: %d", len(files))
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

func TestScreenNavigation(t *testing.T) {
	root := exampleProject(t)
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	home := readTestFile(t, root, "web/index.html")
	assertInOrder(t, home, []string{
		"<h1>Unterrichtsmaterialien</h1>", `href="uebungen/">Trainer &amp; Spiele`,
		`<h2 id="subject-title">Informatik</h2>`, `<details class="home-help">`,
		`<summary>So arbeitest du hier</summary>`, "Theorie</dt>", "Unterricht</dt>",
		"Übung</dt>", "Sicherung</dt>", "</details>", `id="jahrgang-9"`, `href="informatik/09/"`,
	})
	if strings.Contains(home, "grade-navigation") || strings.Contains(home, "zehnfingertrainer/") ||
		strings.Contains(home, "maustrainer/") {
		t.Error("Doppelte Jahrgangsauswahl oder direkter Trainerlink auf der Startseite")
	}
	trainers := readTestFile(t, root, "web/uebungen/index.html")
	assertInOrder(t, trainers, []string{`href="zehnfingertrainer/"`, `href="maustrainer/"`})
	for _, file := range []string{"web/index.html", "web/uebungen/index.html",
		"web/uebungen/zehnfingertrainer/index.html", "web/uebungen/maustrainer/index.html",
		"web/informatik/09/index.html", lessonOutput, practiceOutput, theoryOutput, summaryOutput, presentationOutput} {
		out := readTestFile(t, root, file)
		screen := file != summaryOutput && file != presentationOutput
		if strings.Contains(out, "css/sonnengelb-palette.css?v=") != (screen || file == presentationOutput) {
			t.Errorf("Unerwartete Einbindung der gemeinsamen Farbpalette in %s", file)
		}
		if strings.Contains(out, "css/sonnengelb.css?v=") != screen {
			t.Errorf("Unerwartete Einbindung des Bildschirmstils in %s", file)
		}
		if strings.Contains(out, "js/section-navigation.js?v=") != strings.Contains(out, `class="section-links"`) {
			t.Errorf("Abschnittsmarkierung stimmt nicht mit Navigation überein in %s", file)
		}
	}
}
