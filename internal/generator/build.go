// Package generator erzeugt die statische Website aus Kurskatalog, Markdown/HTML, Beispieldaten und Vorlagen.
package generator

import (
	"fmt"
	"os"
	"path"
	"path/filepath"
	"regexp"
)

type outputFile struct {
	Filename string
	Data     []byte
}

// Build liest erst alle Quellen, ordnet sie und rendert sämtliche Seiten im
// Speicher. Erst danach schreibt es die Ergebnisse und gibt ihre Pfade zurück.
func Build(root string) ([]string, error) {
	catalogFile := filepath.Join(root, "content", "courses.yaml")
	courses, err := readCatalog(catalogFile)
	if err != nil {
		return nil, fmt.Errorf("%s: %w", catalogFile, err)
	}
	documents, err := collectDocuments(root, courses)
	if err != nil {
		return nil, err
	}
	var sqlFiles []outputFile
	for i := range documents {
		files, err := prepareSQL(root, &documents[i])
		if err != nil {
			return nil, err
		}
		sqlFiles = append(sqlFiles, files...)
	}
	site := organizeSite(courses, documents)

	templates, err := loadTemplates(root)
	if err != nil {
		return nil, err
	}
	pages, err := renderSite(templates, site, filepath.Join(root, "web"))
	if err != nil {
		return nil, err
	}
	pages = append(pages, sqlFiles...)
	// Auch ein Kurs und eine Einheit dürfen nicht dieselbe Zieldatei haben.
	if err := validateOutputPaths(pages); err != nil {
		return nil, err
	}

	var files []string
	for _, page := range pages {
		if err := writeOutput(page); err != nil {
			return nil, fmt.Errorf("%s schreiben: %w", page.Filename, err)
		}
		files = append(files, page.Filename)
	}
	return files, nil
}

func validateOutputPaths(pages []outputFile) error {
	seen := make(map[string]bool)
	for _, page := range pages {
		if seen[page.Filename] {
			return fmt.Errorf("mehrere Seiten verwenden dieselbe Ausgabedatei %s", page.Filename)
		}
		seen[page.Filename] = true
	}
	return nil
}

var assetPathPattern = regexp.MustCompile(`^[a-zA-Z0-9_-][a-zA-Z0-9_./-]*$`)

func checkScript(webDir, script string) error {
	return checkAsset(webDir, script, ".js")
}

func checkAsset(baseDir, filename, extension string) error {
	if !assetPathPattern.MatchString(filename) || path.Clean(filename) != filename || path.Ext(filename) != extension {
		return fmt.Errorf("Datei %q muss ein relativer %s-Pfad innerhalb von %s/ sein", filename, extension, filepath.Base(baseDir))
	}
	return requireFile(filepath.Join(baseDir, filepath.FromSlash(filename)))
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
func writeOutput(page outputFile) error {
	dir := filepath.Dir(page.Filename)
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return err
	}
	file, err := os.CreateTemp(dir, ".output-*")
	if err != nil {
		return err
	}
	defer os.Remove(file.Name())
	defer file.Close()
	if err := file.Chmod(0o644); err != nil {
		return err
	}
	if _, err := file.Write(page.Data); err != nil {
		return err
	}
	if err := file.Close(); err != nil {
		return err
	}
	return os.Rename(file.Name(), page.Filename)
}
