package generator

import (
	"io/fs"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"testing"

	"go.yaml.in/yaml/v4"
)

// Startseite, Trainerübersicht, zwei Trainer und elf Kurse.
const pagesWithoutLessons = 1 + 1 + 2 + 11

const lessonSource = "content/informatik/09/datenbanken/einfuehrung.html"
const practiceSource = "content/informatik/09/datenbanken/einfuehrung/uebung.html"
const practiceOutput = "web/informatik/09/datenbanken/einfuehrung/uebung/index.html"
const lessonOutput = "web/informatik/09/datenbanken/einfuehrung/index.html"

// Die echte Beispielseite prüft das Zusammenspiel aus HTML-Inhalt, Daten
// und unseren Vorlagen. Jeder Test arbeitet ausschließlich in t.TempDir().
func TestBuildExistingLesson(t *testing.T) {
	root := exampleProject(t)
	files, err := Build(root)
	if err != nil {
		t.Fatal(err)
	}
	if len(files) != pagesWithoutLessons+8 || !slices.Contains(files, filepath.Join(root, lessonOutput)) {
		t.Fatalf("unerwartete Ausgabedateien: %v", files)
	}
	output := readTestFile(t, root, lessonOutput)
	for _, expected := range []string{
		`<h1>Grundlagen von Datenbanken</h1>`,
		`data-unit-id="db-einfuehrung"`,
		`data-result-task`,
		`data-library-app`,
		`data-task-id="db-abenteuer-auswahl"`,
		`data-columns="Titel,Autor"`,
		`id="meaning-select"`,
		`data-print-summary="sicherung/"`,
		`src="../../../../js/lesson-work.js?v=`,
		`href="../../../../css/site.css?v=`,
		`href="../../../../#jahrgang-9"`,
		`href="../../#datenbanken"`,
		`href="#zeilen"`,
		`href="../../theorie/datenbanken/"`,
	} {
		if !strings.Contains(output, expected) {
			t.Errorf("Ausgabe enthält nicht %q", expected)
		}
	}
	before := outputSnapshot(t, files)
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	assertOutputUnchanged(t, before)
	if asset := readTestFile(t, root, "web/material/anhang.txt"); asset != "Material bleibt erhalten" {
		t.Fatal("Material wurde überschrieben")
	}
}

func TestBuildMultipleCourses(t *testing.T) {
	root := exampleProject(t)
	writeTestFile(t, root, "content/informatik/12/spaet-beginnend/graphen/einstieg.md", `---
id: graphen-einstieg
title: 'Alice & <Bob>'
description: Eine zweite Einheit
course: informatik-12-spaet-beginnend
area: graphen
order: 10
---

## Ein Graph

Ein **Knoten** und eine Kante.
`)
	files, err := Build(root)
	if err != nil {
		t.Fatal(err)
	}
	if len(files) != pagesWithoutLessons+9 {
		t.Fatalf("%d Dateien erwartet, erhalten: %d", pagesWithoutLessons+9, len(files))
	}
	output := readTestFile(t, root, "web/informatik/12/spaet-beginnend/graphen/einstieg/index.html")
	for _, expected := range []string{
		`<h1>Alice &amp; &lt;Bob&gt;</h1>`,
		`<h2>Ein Graph</h2>`,
		`<strong>Knoten</strong>`,
		`href="../../../../../css/site.css?v=`,
		`href="../../../../../#jahrgang-12"`,
		`href="../../#graphen"`,
	} {
		if !strings.Contains(output, expected) {
			t.Errorf("Ausgabe enthält nicht %q", expected)
		}
	}
	if strings.Contains(output, "<script") || strings.Contains(output, `aria-label="Auf dieser Seite"`) {
		t.Fatal("optionale Skripte oder Abschnittsnavigation trotz fehlender Metadaten eingebunden")
	}
	for _, path := range []string{"web/informatik/12/spaet-beginnend/index.html", "web/informatik/12/leistungsfach/index.html"} {
		hasLesson := strings.Contains(readTestFile(t, root, path), "Alice &amp; &lt;Bob&gt;")
		if hasLesson != strings.Contains(path, "spaet-beginnend") {
			t.Errorf("Einheit dem falschen Kurs zugeordnet: %s", path)
		}
	}
}

func TestBuildErrorsLeavePreviousOutputIntact(t *testing.T) {
	tests := []struct {
		name   string
		change func(t *testing.T, root string)
		want   string
	}{
		{"doppelte Einheiten-ID", func(t *testing.T, root string) {
			writeTestFile(t, root, "content/informatik/09/datenbanken/zweitens.md", readTestFile(t, root, lessonSource))
		}, "bereits in"},
		{"unbekannter Kurs", func(t *testing.T, root string) {
			replaceTestText(t, root, lessonSource, "course: informatik-09-ntg", "course: unbekannt")
		}, "unbekannter Kurs"},
		{"unbekannter Lernbereich", func(t *testing.T, root string) {
			replaceTestText(t, root, lessonSource, "area: datenbanken", "area: unbekannt")
		}, "unbekannter Lernbereich"},
		{"falscher Ablageort", func(t *testing.T, root string) {
			writeTestFile(t, root, "content/falsch.md", strings.ReplaceAll(readTestFile(t, root, lessonSource), "db-einfuehrung", "zweite-einheit"))
		}, "muss unter content/"},
		{"fehlendes Skript", func(t *testing.T, root string) {
			replaceTestText(t, root, lessonSource, "js/lesson-work.js", "js/fehlt.js")
		}, "fehlt.js"},
		{"Skript außerhalb von web", func(t *testing.T, root string) {
			replaceTestText(t, root, lessonSource, "js/lesson-work.js", "../geheim.js")
		}, "innerhalb von web/"},
		{"unbekanntes YAML-Feld", func(t *testing.T, root string) {
			replaceTestText(t, root, lessonSource, "scripts:", "scriptz:")
		}, "scriptz"},
		{"Vorlagenfehler", func(t *testing.T, root string) {
			replaceTestText(t, root, "templates/document.html", "{{ .Title }}", "{{ .Unbekannt }}")
		}, "HTML-Vorlage document.html ausführen"},
		{"ungültiger Katalogpfad", func(t *testing.T, root string) {
			editCatalog(t, root, func(courses map[string]course) {
				c := courses["informatik-09-ntg"]
				c.Path = "../falsch"
				courses[c.ID] = c
			})
		}, "ungültiger Pfad"},
		{"doppelte Einheitenposition", func(t *testing.T, root string) {
			writeTestFile(t, root, "content/informatik/09/datenbanken/zweitens.md", strings.ReplaceAll(readTestFile(t, root, lessonSource), "db-einfuehrung", "zweite-einheit"))
		}, "doppeltes order"},
		{"doppelte Kurspfade", func(t *testing.T, root string) {
			editCatalog(t, root, func(courses map[string]course) {
				c := courses["informatik-10-ntg"]
				c.Path = "informatik/09"
				courses[c.ID] = c
			})
		}, "denselben Pfad"},
		{"doppelte Kursposition", func(t *testing.T, root string) {
			editCatalog(t, root, func(courses map[string]course) {
				c := courses["informatik-11-spaet-beginnend"]
				c.Order = 10
				courses[c.ID] = c
			})
		}, "doppeltes order"},
		{"Kurs und Einheit mit gleicher Ausgabe", func(t *testing.T, root string) {
			editCatalog(t, root, func(courses map[string]course) {
				c := courses["informatik-10-ntg"]
				c.Path = "informatik/09/datenbanken/einfuehrung"
				courses[c.ID] = c
			})
		}, "dieselbe Ausgabedatei"},
		{"Fehler in Kursvorlage", func(t *testing.T, root string) {
			replaceTestText(t, root, "templates/course.html", "{{ .Course.Title }}", "{{ .Unbekannt }}")
		}, "HTML-Vorlage course.html ausführen"},
		{"Fehler in Startseitenvorlage", func(t *testing.T, root string) {
			replaceTestText(t, root, "templates/home.html", "{{ .Course.Topics }}", "{{ .Unbekannt }}")
		}, "HTML-Vorlage home.html ausführen"},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			root := exampleProject(t)
			files, err := Build(root)
			if err != nil {
				t.Fatal(err)
			}
			before := outputSnapshot(t, files)
			// Eine gültige Änderung darf bei einem späteren Fehler ebenfalls
			// noch nicht auf der Website landen.
			replaceTestText(t, root, lessonSource, "title: Grundlagen von Datenbanken", "title: Neuer Titel")
			test.change(t, root)
			_, err = Build(root)
			if err == nil || !strings.Contains(err.Error(), test.want) {
				t.Fatalf("Fehler mit %q erwartet, erhalten: %v", test.want, err)
			}
			assertOutputUnchanged(t, before)
		})
	}
}

func exampleProject(t *testing.T) string {
	t.Helper()
	root := t.TempDir()
	// Die Tests verändern gezielt das Datenbankbeispiel und zählen dessen Seiten.
	// Weitere echte Unterrichtsinhalte dürfen diesen Testbestand nicht verändern.
	for _, dir := range []string{"content/courses.yaml", lessonSource, theorySource, summarySource, presentationSource, practiceSource, "templates", "data", "web/css", "web/js", "web/vendor"} {
		err := filepath.WalkDir(filepath.Join("../..", dir), func(file string, entry fs.DirEntry, err error) error {
			if err != nil {
				return err
			}
			if entry.IsDir() {
				return nil
			}
			relative, err := filepath.Rel("../..", file)
			if err != nil {
				return err
			}
			writeTestFile(t, root, relative, readTestFile(t, "", file))
			return nil
		})
		if err != nil {
			t.Fatal(err)
		}
	}
	writeTestFile(t, root, "web/material/anhang.txt", "Material bleibt erhalten")
	return root
}

func editCatalog(t *testing.T, root string, change func(map[string]course)) {
	t.Helper()
	catalog, err := readCatalog(filepath.Join(root, "content", "courses.yaml"))
	if err != nil {
		t.Fatal(err)
	}
	change(catalog)
	data, err := yaml.Marshal(catalog)
	if err != nil {
		t.Fatal(err)
	}
	writeTestFile(t, root, "content/courses.yaml", string(data))
}

func outputSnapshot(t *testing.T, files []string) map[string]string {
	t.Helper()
	result := make(map[string]string)
	for _, file := range files {
		result[file] = readTestFile(t, "", file)
	}
	return result
}

func assertOutputUnchanged(t *testing.T, before map[string]string) {
	t.Helper()
	for file, content := range before {
		if readTestFile(t, "", file) != content {
			t.Errorf("unerwartet veränderte Ausgabe: %s", file)
		}
	}
}

func readTestFile(t *testing.T, root, name string) string {
	t.Helper()
	data, err := os.ReadFile(filepath.Join(root, filepath.FromSlash(name)))
	if err != nil {
		t.Fatal(err)
	}
	return string(data)
}

func writeTestFile(t *testing.T, root, name, content string) {
	t.Helper()
	filename := filepath.Join(root, filepath.FromSlash(name))
	if err := os.MkdirAll(filepath.Dir(filename), 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filename, []byte(content), 0o644); err != nil {
		t.Fatal(err)
	}
}

func replaceTestText(t *testing.T, root, name, old, replacement string) {
	t.Helper()
	content := readTestFile(t, root, name)
	if !strings.Contains(content, old) {
		t.Fatalf("Testaufbau: %s enthält nicht %q", name, old)
	}
	writeTestFile(t, root, name, strings.ReplaceAll(content, old, replacement))
}
