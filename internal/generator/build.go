// Package generator erzeugt statische Unterrichtsseiten aus Markdown und HTML-Vorlagen.
package generator

import (
	"errors"
	"fmt"
	"html/template"
	"io/fs"
	"os"
	"path"
	"path/filepath"
	"regexp"
	"slices"
	"strings"
)

type outputPage struct {
	Filename string
	HTML     []byte
}

// Build liest das Projekt unter root und gibt die erzeugten Dateipfade zurück.
// Erst wenn alle Quellen und die Vorlage erfolgreich verarbeitet wurden, werden
// Ausgabedateien geschrieben. Andere Dateien unter web/ bleiben erhalten.
func Build(root string) ([]string, error) {
	contentDir := filepath.Join(root, "content")
	webDir := filepath.Join(root, "web")
	catalogFile := filepath.Join(contentDir, "courses.yaml")
	courses, err := readCatalog(catalogFile)

	if err != nil {
		return nil, fmt.Errorf("%s: %w", catalogFile, err)
	}

	templateFile := filepath.Join(root, "templates", "lesson.html")
	tmpl, err := template.New("lesson.html").Option("missingkey=error").ParseFiles(templateFile)
	if err != nil {
		return nil, fmt.Errorf("%s: %w", templateFile, err)
	}

	var pages []outputPage
	seenIDs := make(map[string]string)
	// WalkDir besucht Unterordner rekursiv und Dateien in sortierter Reihenfolge.
	err = filepath.WalkDir(contentDir, func(filename string, entry fs.DirEntry, walkErr error) error {
		if walkErr != nil {
			return walkErr
		}
		if entry.IsDir() || filepath.Ext(filename) != ".md" {
			return nil
		}
		if !entry.Type().IsRegular() {
			return fmt.Errorf("%s: eine reguläre Markdown-Datei wird erwartet", filename)
		}
		unit, err := readLesson(filename)
		if err != nil {
			return fmt.Errorf("%s: %w", filename, err)
		}
		if previous, exists := seenIDs[unit.Metadata.ID]; exists {
			return fmt.Errorf("%s: Einheiten-ID %q bereits in %s vergeben", filename, unit.Metadata.ID, previous)
		}
		seenIDs[unit.Metadata.ID] = filename

		// content/a/b.md wird zu web/a/b/index.html.
		relative, err := filepath.Rel(contentDir, filename)
		if err != nil {
			return err
		}
		outputDir := strings.TrimSuffix(filepath.ToSlash(relative), ".md")
		if !validContentPath(outputDir) {
			return fmt.Errorf("%s: im Inhaltspfad nur Kleinbuchstaben, Ziffern und Bindestriche verwenden", filename)
		}
		course, exists := courses[unit.Metadata.Course]
		if !exists {
			return fmt.Errorf("%s: unbekannter Kurs %q", filename, unit.Metadata.Course)
		}
		if !slices.Contains(course.Areas, unit.Metadata.Area) {
			return fmt.Errorf("%s: unbekannter Lernbereich %q im Kurs %q", filename, unit.Metadata.Area, unit.Metadata.Course)
		}
		expectedPrefix := course.Path + "/" + unit.Metadata.Area + "/"
		if !strings.HasPrefix(outputDir, expectedPrefix) {
			return fmt.Errorf("%s: die Einheit muss unter content/%s liegen", filename, expectedPrefix)
		}
		if err := requireFile(filepath.Join(webDir, filepath.FromSlash(course.Path), "index.html")); err != nil {
			return fmt.Errorf("%s: Kursübersicht: %w", filename, err)
		}
		for _, script := range unit.Metadata.Scripts {
			if err := checkScript(webDir, script); err != nil {
				return fmt.Errorf("%s: %w", filename, err)
			}
		}
		html, err := renderLesson(tmpl, unit, course, outputDir)
		if err != nil {
			return fmt.Errorf("%s: %w", filename, err)
		}
		pages = append(pages, outputPage{
			Filename: filepath.Join(webDir, filepath.FromSlash(outputDir), "index.html"),
			HTML:     html,
		})
		return nil
	})
	if err != nil {
		return nil, err
	}
	if len(pages) == 0 {
		return nil, errors.New("keine Markdown-Einheiten unter content/ gefunden")
	}

	var files []string
	for _, page := range pages {
		if err := writePage(page); err != nil {
			return nil, fmt.Errorf("%s schreiben: %w", page.Filename, err)
		}
		files = append(files, page.Filename)
	}
	return files, nil
}

var scriptPathPattern = regexp.MustCompile(`^[a-zA-Z0-9_-][a-zA-Z0-9_./-]*\.js$`)

func checkScript(webDir, script string) error {
	if !scriptPathPattern.MatchString(script) || path.Clean(script) != script {
		return fmt.Errorf("Skript %q muss ein relativer .js-Pfad innerhalb von web/ sein", script)
	}
	return requireFile(filepath.Join(webDir, filepath.FromSlash(script)))
}

func requireFile(filename string) error {
	info, err := os.Stat(filename)
	if err != nil {
		return err
	}
	if !info.Mode().IsRegular() {
		return fmt.Errorf("%s ist keine reguläre Datei", filename)
	}
	return nil
}

// Jede fertige Seite ersetzt ihre bisherige Version in einem Schritt. So kann
// der Vorschau-Server beim Schreiben keine halbe HTML-Datei ausliefern.
func writePage(page outputPage) error {
	dir := filepath.Dir(page.Filename)
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return err
	}
	file, err := os.CreateTemp(dir, ".lesson-*.html")
	if err != nil {
		return err
	}
	defer os.Remove(file.Name())
	defer file.Close()
	if err := file.Chmod(0o644); err != nil {
		return err
	}
	if _, err := file.Write(page.HTML); err != nil {
		return err
	}
	if err := file.Close(); err != nil {
		return err
	}
	return os.Rename(file.Name(), page.Filename)
}
