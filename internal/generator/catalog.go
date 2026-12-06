package generator

import (
	"errors"
	"fmt"
	"os"
	"slices"
	"strings"
)

type course struct {
	Title   string   `yaml:"title"`
	Variant string   `yaml:"variant"`
	Year    int      `yaml:"year"`
	Path    string   `yaml:"path"`
	Areas   []string `yaml:"areas"`
}

func readCatalog(filename string) (map[string]course, error) {
	source, err := os.ReadFile(filename)
	if err != nil {
		return nil, err
	}
	var courses map[string]course
	if err := decodeYAML(source, &courses); err != nil {
		return nil, err
	}
	if len(courses) == 0 {
		return nil, errors.New("Kurskatalog ist leer")
	}
	// Sortierte Schlüssel halten auch Fehlermeldungen reproduzierbar.
	ids := make([]string, 0, len(courses))
	for id := range courses {
		ids = append(ids, id)
	}
	slices.Sort(ids)
	for _, id := range ids {
		entry := courses[id]
		if !idPattern.MatchString(id) || strings.TrimSpace(entry.Title) == "" || entry.Year < 1 {
			return nil, fmt.Errorf("Kurs %q: gültige ID, Titel und Jahrgangsstufe erforderlich", id)
		}
		if !validContentPath(entry.Path) {
			return nil, fmt.Errorf("Kurs %q: ungültiger Pfad %q", id, entry.Path)
		}
		if len(entry.Areas) == 0 {
			return nil, fmt.Errorf("Kurs %q: Lernbereiche fehlen", id)
		}
		seen := make(map[string]bool)
		for _, area := range entry.Areas {
			if !idPattern.MatchString(area) || seen[area] {
				return nil, fmt.Errorf("Kurs %q: ungültiger oder doppelter Lernbereich %q", id, area)
			}
			seen[area] = true
		}
	}
	return courses, nil
}

// Einfache URL-Bestandteile vermeiden Leerzeichen, Sonderzeichen und ../.
func validContentPath(value string) bool {
	for _, segment := range strings.Split(value, "/") {
		if !idPattern.MatchString(segment) {
			return false
		}
	}
	return true
}
