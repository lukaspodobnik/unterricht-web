package generator

import (
	"bytes"
	"errors"
	"fmt"
	"io"
	"os"
	"regexp"
	"strings"

	"go.yaml.in/yaml/v4"
)

type navigationItem struct {
	ID    string `yaml:"id"`
	Label string `yaml:"label"`
}

// Die yaml-Tags ordnen die Namen im Dateikopf den Go-Feldern zu.
type lessonMetadata struct {
	ID          string           `yaml:"id"`
	Title       string           `yaml:"title"`
	Description string           `yaml:"description"`
	Summary     string           `yaml:"summary"`
	Course      string           `yaml:"course"`
	Area        string           `yaml:"area"`
	Order       int              `yaml:"order"`
	Scripts     []string         `yaml:"scripts"`
	Navigation  []navigationItem `yaml:"navigation"`
}

type lesson struct {
	Metadata  lessonMetadata
	Markdown  []byte
	Source    string // Quelldatei für Fehlermeldungen
	OutputDir string // Ausgabeordner relativ zu web/, mit / als Trenner
}

var idPattern = regexp.MustCompile(`^[a-z0-9][a-z0-9-]*$`)

func readLesson(filename string) (lesson, error) {
	source, err := os.ReadFile(filename)
	if err != nil {
		return lesson{}, err
	}
	return parseLesson(source)
}

func parseLesson(source []byte) (lesson, error) {
	// Auch Dateien mit Windows-Zeilenenden oder UTF-8-BOM lassen sich einlesen.
	text := strings.TrimPrefix(string(source), "\ufeff")
	lines := strings.Split(strings.ReplaceAll(text, "\r\n", "\n"), "\n")
	if lines[0] != "---" {
		return lesson{}, errors.New("YAML-Dateikopf muss mit einer eigenen --- Zeile beginnen")
	}
	for end := 1; end < len(lines); end++ {
		if lines[end] != "---" {
			continue
		}
		var result lesson
		if err := decodeYAML([]byte(strings.Join(lines[1:end], "\n")), &result.Metadata); err != nil {
			return lesson{}, fmt.Errorf("Dateikopf: %w", err)
		}
		if err := result.Metadata.validate(); err != nil {
			return lesson{}, err
		}
		result.Markdown = []byte(strings.Join(lines[end+1:], "\n"))
		if len(bytes.TrimSpace(result.Markdown)) == 0 {
			return lesson{}, errors.New("Unterrichtstext fehlt")
		}
		return result, nil
	}
	return lesson{}, errors.New("abschließende --- Zeile des YAML-Dateikopfs fehlt")
}

func (meta lessonMetadata) validate() error {
	for _, field := range []struct{ name, value string }{
		{"id", meta.ID}, {"title", meta.Title}, {"description", meta.Description},
		{"course", meta.Course}, {"area", meta.Area},
	} {
		if strings.TrimSpace(field.value) == "" {
			return fmt.Errorf("Pflichtfeld %q fehlt", field.name)
		}
	}
	if !idPattern.MatchString(meta.ID) {
		return fmt.Errorf("ungültige Einheiten-ID %q: Kleinbuchstaben, Ziffern und Bindestriche verwenden", meta.ID)
	}
	if meta.Order <= 0 {
		return errors.New("order muss eine positive ganze Zahl sein")
	}
	seen := make(map[string]bool)
	for _, item := range meta.Navigation {
		if !idPattern.MatchString(item.ID) || strings.TrimSpace(item.Label) == "" {
			return fmt.Errorf("ungültiger Navigationseintrag: %+v", item)
		}
		if seen[item.ID] {
			return fmt.Errorf("doppelter Navigationseintrag %q", item.ID)
		}
		seen[item.ID] = true
	}
	return nil
}

// Unbekannte Felder gelten als Fehler, damit etwa ein Tippfehler in "scripts"
// nicht unbemerkt bleibt. Jede Datei bzw. jeder Dateikopf enthält ein Dokument.
func decodeYAML(source []byte, target any) error {
	decoder := yaml.NewDecoder(bytes.NewReader(source))
	decoder.KnownFields(true)
	if err := decoder.Decode(target); err != nil {
		return err
	}
	var extra any
	if err := decoder.Decode(&extra); !errors.Is(err, io.EOF) {
		if err != nil {
			return err
		}
		return errors.New("nur ein YAML-Dokument ist erlaubt")
	}
	return nil
}
