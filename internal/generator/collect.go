package generator

import (
	"fmt"
	"io/fs"
	"path/filepath"
	"strings"
)

// Die Position gilt nur innerhalb eines Lernbereichs eines bestimmten Kurses.
type lessonPosition struct {
	Course string
	Area   string
	Order  int
}

func collectLessons(root string, courses map[string]course) ([]lesson, error) {
	contentDir := filepath.Join(root, "content")
	webDir := filepath.Join(root, "web")
	var lessons []lesson
	seenIDs := make(map[string]string)
	seenOrders := make(map[lessonPosition]string)
	// WalkDir besucht Unterordner rekursiv und Dateien in sortierter Reihenfolge.
	err := filepath.WalkDir(contentDir, func(filename string, entry fs.DirEntry, walkErr error) error {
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
		unit.Source = filename
		if previous, exists := seenIDs[unit.Metadata.ID]; exists {
			return fmt.Errorf("%s: Einheiten-ID %q bereits in %s vergeben", filename, unit.Metadata.ID, previous)
		}
		seenIDs[unit.Metadata.ID] = filename

		// content/a/b.md wird zu web/a/b/index.html.
		relative, err := filepath.Rel(contentDir, filename)
		if err != nil {
			return err
		}
		unit.OutputDir = strings.TrimSuffix(filepath.ToSlash(relative), ".md")
		if !validContentPath(unit.OutputDir) {
			return fmt.Errorf("%s: im Inhaltspfad nur Kleinbuchstaben, Ziffern und Bindestriche verwenden", filename)
		}
		course, exists := courses[unit.Metadata.Course]
		if !exists {
			return fmt.Errorf("%s: unbekannter Kurs %q", filename, unit.Metadata.Course)
		}
		if !course.hasArea(unit.Metadata.Area) {
			return fmt.Errorf("%s: unbekannter Lernbereich %q im Kurs %q", filename, unit.Metadata.Area, unit.Metadata.Course)
		}
		expectedPrefix := course.Path + "/" + unit.Metadata.Area + "/"
		if !strings.HasPrefix(unit.OutputDir, expectedPrefix) {
			return fmt.Errorf("%s: die Einheit muss unter content/%s liegen", filename, expectedPrefix)
		}
		position := lessonPosition{unit.Metadata.Course, unit.Metadata.Area, unit.Metadata.Order}
		if previous, exists := seenOrders[position]; exists {
			return fmt.Errorf("%s: doppeltes order %d im Lernbereich %q von Kurs %q (auch in %s)", filename, position.Order, position.Area, position.Course, previous)
		}
		seenOrders[position] = filename
		for _, script := range unit.Metadata.Scripts {
			if err := checkScript(webDir, script); err != nil {
				return fmt.Errorf("%s: %w", filename, err)
			}
		}
		lessons = append(lessons, unit)
		return nil
	})
	return lessons, err
}
