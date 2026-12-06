package generator

import (
	"errors"
	"fmt"
	"net/url"
	"os"
	"slices"
	"strings"
)

type area struct {
	ID              string `yaml:"id"`
	Number          string `yaml:"number"`
	Title           string `yaml:"title"`
	NavigationLabel string `yaml:"navigation_label"`
}

type course struct {
	ID              string `yaml:"-"` // Aus dem Schlüssel im Kurskatalog übernommen.
	Title           string `yaml:"title"`
	Variant         string `yaml:"variant"`
	Year            int    `yaml:"year"`
	Order           int    `yaml:"order"`
	Path            string `yaml:"path"`
	Subtitle        string `yaml:"subtitle"`
	Description     string `yaml:"description"`
	HomeLabel       string `yaml:"home_label"`
	Topics          string `yaml:"topics"`
	CurriculumURL   string `yaml:"curriculum_url"`
	CurriculumLabel string `yaml:"curriculum_label"`
	Areas           []area `yaml:"areas"`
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
	seenPaths := make(map[string]string)
	seenOrders := make(map[[2]int]string) // Schlüssel: Jahrgang und Position.
	for _, id := range ids {
		entry := courses[id]
		entry.ID = id
		if err := entry.validate(); err != nil {
			return nil, fmt.Errorf("Kurs %q: %w", id, err)
		}
		if previous, exists := seenPaths[entry.Path]; exists {
			return nil, fmt.Errorf("Kurse %q und %q verwenden denselben Pfad %q", previous, id, entry.Path)
		}
		position := [2]int{entry.Year, entry.Order}
		if previous, exists := seenOrders[position]; exists {
			return nil, fmt.Errorf("Kurse %q und %q: doppeltes order %d in Jahrgang %d", previous, id, entry.Order, entry.Year)
		}
		seenPaths[entry.Path] = id
		seenOrders[position] = id
		courses[id] = entry
	}
	return courses, nil
}

func (entry course) validate() error {
	if !idPattern.MatchString(entry.ID) || entry.Year < 1 || entry.Order < 1 {
		return errors.New("gültige ID, positive Jahrgangsstufe und positives order erforderlich")
	}
	for _, field := range []struct{ name, value string }{
		{"title", entry.Title}, {"description", entry.Description},
		{"home_label", entry.HomeLabel}, {"topics", entry.Topics},
		{"curriculum_label", entry.CurriculumLabel},
	} {
		if strings.TrimSpace(field.value) == "" {
			return fmt.Errorf("Pflichtfeld %q fehlt", field.name)
		}
	}
	if !validContentPath(entry.Path) {
		return fmt.Errorf("ungültiger Pfad %q", entry.Path)
	}
	link, err := url.Parse(entry.CurriculumURL)
	if err != nil || link.Host == "" || (link.Scheme != "https" && link.Scheme != "http") {
		return errors.New("curriculum_url muss ein vollständiger HTTP(S)-Link sein")
	}
	if len(entry.Areas) == 0 {
		return errors.New("Lernbereiche fehlen")
	}
	seenIDs := make(map[string]bool)
	seenNumbers := make(map[string]bool)
	for _, area := range entry.Areas {
		if !idPattern.MatchString(area.ID) || area.ID == "inhalt" || seenIDs[area.ID] {
			return fmt.Errorf("ungültige, reservierte oder doppelte Lernbereichs-ID %q", area.ID)
		}
		if strings.TrimSpace(area.Number) == "" || seenNumbers[area.Number] ||
			strings.TrimSpace(area.Title) == "" || strings.TrimSpace(area.NavigationLabel) == "" {
			return fmt.Errorf("Lernbereich %q: eindeutige Nummer, Titel und navigation_label erforderlich", area.ID)
		}
		seenIDs[area.ID] = true
		seenNumbers[area.Number] = true
	}
	return nil
}

func (entry course) hasArea(id string) bool {
	for _, area := range entry.Areas {
		if area.ID == id {
			return true
		}
	}
	return false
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
