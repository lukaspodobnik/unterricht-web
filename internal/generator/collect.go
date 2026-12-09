package generator

import (
	"fmt"
	"io/fs"
	"path/filepath"
	"strings"
)

// Die Position gilt nur innerhalb eines Lernbereichs eines bestimmten Kurses.
type contentPosition struct {
	Course string
	Area   string
	Type   string
	Order  int
}

func collectDocuments(root string, courses map[string]course) ([]document, error) {
	contentDir := filepath.Join(root, "content")
	webDir := filepath.Join(root, "web")
	var documents []document
	seenIDs := make(map[string]string)
	seenOrders := make(map[contentPosition]string)
	// WalkDir besucht Unterordner rekursiv und Dateien in sortierter Reihenfolge.
	err := filepath.WalkDir(contentDir, func(filename string, entry fs.DirEntry, walkErr error) error {
		if walkErr != nil {
			return walkErr
		}
		ext := filepath.Ext(filename)
		if entry.IsDir() || (ext != ".md" && ext != ".html") {
			return nil
		}
		if !entry.Type().IsRegular() {
			return fmt.Errorf("%s: eine reguläre Inhaltsdatei wird erwartet", filename)
		}
		unit, err := readDocument(filename)
		if err != nil {
			return fmt.Errorf("%s: %w", filename, err)
		}
		unit.Source = filename
		if previous, exists := seenIDs[unit.Metadata.ID]; exists {
			return fmt.Errorf("%s: Seiten-ID %q bereits in %s vergeben", filename, unit.Metadata.ID, previous)
		}
		seenIDs[unit.Metadata.ID] = filename

		// content/a/b.md oder .html wird zu web/a/b/index.html.
		relative, err := filepath.Rel(contentDir, filename)
		if err != nil {
			return err
		}
		unit.OutputDir = strings.TrimSuffix(filepath.ToSlash(relative), ext)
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
		if unit.Metadata.Type == "theory" {
			expectedPrefix = course.Path + "/theorie/"
		}
		if !strings.HasPrefix(unit.OutputDir, expectedPrefix) {
			return fmt.Errorf("%s: die Einheit muss unter content/%s liegen", filename, expectedPrefix)
		}
		position := contentPosition{unit.Metadata.Course, unit.Metadata.Area, unit.Metadata.Type, unit.Metadata.Order}
		if unit.Metadata.Type == "lesson" || unit.Metadata.Type == "theory" {
			if previous, exists := seenOrders[position]; exists {
				return fmt.Errorf("%s: doppeltes order %d für %s im Lernbereich %q von Kurs %q (auch in %s)", filename, position.Order, position.Type, position.Area, position.Course, previous)
			}
			seenOrders[position] = filename
		}
		for _, script := range unit.Metadata.Scripts {
			if err := checkScript(webDir, script); err != nil {
				return fmt.Errorf("%s: %w", filename, err)
			}
		}
		for _, style := range unit.Metadata.Styles {
			if err := checkAsset(webDir, style, ".css"); err != nil {
				return fmt.Errorf("%s: %w", filename, err)
			}
		}
		if unit.Metadata.Data != "" {
			unit.Data, err = readData(filepath.Join(root, "data"), unit.Metadata.Data)
			if err != nil {
				return fmt.Errorf("%s: %w", filename, err)
			}
		}
		documents = append(documents, unit)
		return nil
	})
	if err != nil {
		return nil, err
	}
	if err := validateReferences(documents); err != nil {
		return nil, err
	}
	return documents, nil
}

// Referenzen werden erst geprüft, wenn alle Dateien bekannt sind. Die
// Zuordnung hängt weder von Dateinamen noch von der Lesereihenfolge ab.
func validateReferences(documents []document) error {
	byID := make(map[string]document)
	for _, doc := range documents {
		byID[doc.Metadata.ID] = doc
	}
	summaries := make(map[string]string)
	presentations := make(map[string]string)
	practices := make(map[string]string)
	for _, doc := range documents {
		id, kind := doc.Metadata.Theory, "theory"
		if doc.Metadata.Type == "summary" || doc.Metadata.Type == "presentation" || doc.Metadata.Type == "practice" {
			id, kind = doc.Metadata.Lesson, "lesson"
		}
		if id == "" {
			continue
		}
		target, exists := byID[id]
		if !exists || target.Metadata.Type != kind {
			return fmt.Errorf("%s: Referenz %q muss auf eine vorhandene Seite vom Typ %s zeigen", doc.Source, id, kind)
		}
		if target.Metadata.Course != doc.Metadata.Course || target.Metadata.Area != doc.Metadata.Area {
			return fmt.Errorf("%s: Referenz %q muss zum selben Kurs und Lernbereich gehören", doc.Source, id)
		}
		if doc.Metadata.Type == "summary" {
			if previous, exists := summaries[id]; exists {
				return fmt.Errorf("%s: mehrere Sicherungen für %q (auch in %s)", doc.Source, id, previous)
			}
			summaries[id] = doc.Source
			if doc.OutputDir != target.OutputDir+"/sicherung" {
				return fmt.Errorf("%s: Sicherung muss unter content/%s/sicherung.md oder .html liegen", doc.Source, target.OutputDir)
			}
		}
		if doc.Metadata.Type == "practice" {
			if previous, exists := practices[id]; exists {
				return fmt.Errorf("%s: mehrere Übungsseiten für %q (auch in %s)", doc.Source, id, previous)
			}
			practices[id] = doc.Source
			if doc.OutputDir != target.OutputDir+"/uebung" {
				return fmt.Errorf("%s: Übung muss unter content/%s/uebung.md oder .html liegen", doc.Source, target.OutputDir)
			}
		}
		if doc.Metadata.Type == "presentation" {
			if previous, exists := presentations[id]; exists {
				return fmt.Errorf("%s: mehrere Präsentationen für %q (auch in %s)", doc.Source, id, previous)
			}
			presentations[id] = doc.Source
			if doc.OutputDir != target.OutputDir+"/praesentation" {
				return fmt.Errorf("%s: Präsentation muss unter content/%s/praesentation.md oder .html liegen", doc.Source, target.OutputDir)
			}
		}
	}
	return nil
}
