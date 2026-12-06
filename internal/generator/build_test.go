package generator

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

const lessonSource = "content/informatik/09/datenbanken/einfuehrung.md"
const lessonOutput = "web/informatik/09/datenbanken/einfuehrung/index.html"

// Die echte Beispielseite prüft das Zusammenspiel aus Markdown, eingebettetem
// HTML und unserer Vorlage. Jeder Test arbeitet ausschließlich in t.TempDir().
func TestBuildExistingLesson(t *testing.T) {
	root := exampleProject(t)
	files, err := Build(root)
	if err != nil {
		t.Fatal(err)
	}
	if len(files) != 1 || files[0] != filepath.Join(root, lessonOutput) {
		t.Fatalf("unerwartete Ausgabedateien: %v", files)
	}
	output := readTestFile(t, root, lessonOutput)
	for _, expected := range []string{
		`<h1>Einführung in Datenbanken</h1>`,
		`data-unit-id="db-einfuehrung"`,
		`<strong>Datenbank</strong>`,
		`<code>Buch</code>`,
		`data-task-id="db-tabellenbegriffe"`,
		`<form id="antwort-form"`,
		`id="db-tabellenbegriffe-antwort"`,
		`id="sicherung-antwort"`,
		`src="../../../../js/main.js"`,
		`href="../../../../css/site.css?v=7"`,
		`href="../../../../#jahrgang-9"`,
		`href="../../#datenbanken"`,
		`href="#einstieg"`,
	} {
		if !strings.Contains(output, expected) {
			t.Errorf("Ausgabe enthält nicht %q", expected)
		}
	}
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	if repeated := readTestFile(t, root, lessonOutput); repeated != output {
		t.Fatal("erneuter Build verändert die Ausgabe ohne Änderungen an der Quelle")
	}
	if home := readTestFile(t, root, "web/index.html"); home != "Startseite bleibt erhalten" {
		t.Fatal("Startseite wurde überschrieben")
	}
}

func TestBuildMultipleCourses(t *testing.T) {
	root := exampleProject(t)
	catalog := readTestFile(t, root, "content/courses.yaml") + `
informatik-12-leistungsfach:
  title: Informatik 12
  variant: Leistungsfach
  year: 12
  path: informatik/12/leistungsfach
  areas: [graphen]
`
	writeTestFile(t, root, "content/courses.yaml", catalog)
	writeTestFile(t, root, "web/informatik/12/leistungsfach/index.html", "Kursübersicht")
	writeTestFile(t, root, "content/informatik/12/leistungsfach/graphen/einstieg.md", `---
id: graphen-einstieg
title: 'Alice & <Bob>'
description: Eine zweite Einheit
course: informatik-12-leistungsfach
area: graphen
---

## Ein Graph

Ein **Knoten** und eine Kante.
`)
	files, err := Build(root)
	if err != nil {
		t.Fatal(err)
	}
	if len(files) != 2 {
		t.Fatalf("2 Seiten erwartet, erhalten: %d", len(files))
	}
	output := readTestFile(t, root, "web/informatik/12/leistungsfach/graphen/einstieg/index.html")
	for _, expected := range []string{
		`<h1>Alice &amp; &lt;Bob&gt;</h1>`,
		`<h2>Ein Graph</h2>`,
		`<strong>Knoten</strong>`,
		`href="../../../../../css/site.css?v=7"`,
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
			replaceTestText(t, root, lessonSource, "js/main.js", "js/fehlt.js")
		}, "fehlt.js"},
		{"Skript außerhalb von web", func(t *testing.T, root string) {
			replaceTestText(t, root, lessonSource, "js/main.js", "../geheim.js")
		}, "innerhalb von web/"},
		{"unbekanntes YAML-Feld", func(t *testing.T, root string) {
			replaceTestText(t, root, lessonSource, "scripts:", "scriptz:")
		}, "scriptz"},
		{"Vorlagenfehler", func(t *testing.T, root string) {
			replaceTestText(t, root, "templates/lesson.html", "{{ .Title }}", "{{ .Unbekannt }}")
		}, "HTML-Vorlage ausführen"},
		{"ungültiger Katalogpfad", func(t *testing.T, root string) {
			replaceTestText(t, root, "content/courses.yaml", "path: informatik/09", "path: ../falsch")
		}, "ungültiger Pfad"},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			root := exampleProject(t)
			if _, err := Build(root); err != nil {
				t.Fatal(err)
			}
			before := readTestFile(t, root, lessonOutput)
			// Eine gültige Änderung darf bei einem späteren Fehler ebenfalls
			// noch nicht auf der Website landen.
			replaceTestText(t, root, lessonSource, "title: Einführung in Datenbanken", "title: Neuer Titel")
			test.change(t, root)
			_, err := Build(root)
			if err == nil || !strings.Contains(err.Error(), test.want) {
				t.Fatalf("Fehler mit %q erwartet, erhalten: %v", test.want, err)
			}
			if after := readTestFile(t, root, lessonOutput); after != before {
				t.Fatal("fehlgeschlagener Build hat die bisherige Ausgabe verändert")
			}
		})
	}
}

func exampleProject(t *testing.T) string {
	t.Helper()
	root := t.TempDir()
	for _, file := range []string{
		lessonSource, "content/courses.yaml", "templates/lesson.html",
		"web/js/main.js", "web/informatik/09/index.html",
	} {
		writeTestFile(t, root, file, readTestFile(t, "../..", file))
	}
	writeTestFile(t, root, "web/index.html", "Startseite bleibt erhalten")
	return root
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
