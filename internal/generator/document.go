package generator

import (
	"bytes"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"regexp"
	"strings"

	"go.yaml.in/yaml/v4"
)

type navigationItem struct {
	ID    string `yaml:"id"`
	Label string `yaml:"label"`
}

type lessonOpening struct {
	Title   string `yaml:"title"`
	Context string `yaml:"context"`
	Prompt  string `yaml:"prompt"`
}

// Die yaml-Tags ordnen die Namen im Dateikopf den Go-Feldern zu.
type pageMetadata struct {
	ID           string           `yaml:"id"`
	Type         string           `yaml:"type"` // lesson (Standard), practice, theory, summary oder presentation
	Title        string           `yaml:"title"`
	Description  string           `yaml:"description"`
	Summary      string           `yaml:"summary"`
	Course       string           `yaml:"course"`
	Area         string           `yaml:"area"`
	Order        int              `yaml:"order"`
	Context      string           `yaml:"context"`
	Theory       string           `yaml:"theory"`        // stabile ID des zugehörigen Theoriekapitels
	Lesson       string           `yaml:"lesson"`        // Einheit einer Übung, Sicherung oder Präsentation
	Data         string           `yaml:"data"`          // JSON-Datei relativ zu data/
	SQLExercises string           `yaml:"sql_exercises"` // Aufgaben relativ zu data/; Daten stammen aus data.
	Styles       []string         `yaml:"styles"`
	Scripts      []string         `yaml:"scripts"`
	Navigation   []navigationItem `yaml:"navigation"`
	Opening      *lessonOpening   `yaml:"opening"`
}

type document struct {
	Metadata  pageMetadata
	Body      []byte
	Source    string // Quelldatei für Fehlermeldungen
	OutputDir string // Ausgabeordner relativ zu web/, mit / als Trenner
	Format    string // .md oder .html; HTML enthält nur den Inhalt, keine Seitenhülle
	Data      map[string]dataTable
	SQL       *sqlExercises
}

var idPattern = regexp.MustCompile(`^[a-z0-9][a-z0-9-]*$`)

func readDocument(filename string) (document, error) {
	source, err := os.ReadFile(filename)
	if err != nil {
		return document{}, err
	}
	result, err := parseDocument(source)
	result.Format = filepath.Ext(filename)
	return result, err
}

func parseDocument(source []byte) (document, error) {
	// Auch Dateien mit Windows-Zeilenenden oder UTF-8-BOM lassen sich einlesen.
	text := strings.TrimPrefix(string(source), "\ufeff")
	lines := strings.Split(strings.ReplaceAll(text, "\r\n", "\n"), "\n")
	if lines[0] != "---" {
		return document{}, errors.New("YAML-Dateikopf muss mit einer eigenen --- Zeile beginnen")
	}
	for end := 1; end < len(lines); end++ {
		if lines[end] != "---" {
			continue
		}
		var result document
		if err := decodeYAML([]byte(strings.Join(lines[1:end], "\n")), &result.Metadata); err != nil {
			return document{}, fmt.Errorf("Dateikopf: %w", err)
		}
		if result.Metadata.Type == "" {
			result.Metadata.Type = "lesson"
		}
		if result.Metadata.Type == "practice" {
			for i, item := range result.Metadata.Navigation {
				if item.Label == "" {
					label, err := practiceLevelLabel(item.ID)
					if err != nil {
						return document{}, err
					}
					result.Metadata.Navigation[i].Label = label
				}
			}
		}
		if err := result.Metadata.validate(); err != nil {
			return document{}, err
		}
		result.Body = []byte(strings.Join(lines[end+1:], "\n"))
		if len(bytes.TrimSpace(result.Body)) == 0 {
			return document{}, errors.New("Unterrichtstext fehlt")
		}
		return result, nil
	}
	return document{}, errors.New("abschließende --- Zeile des YAML-Dateikopfs fehlt")
}

func (meta pageMetadata) validate() error {
	for _, field := range []struct{ name, value string }{
		{"id", meta.ID}, {"title", meta.Title}, {"description", meta.Description},
		{"course", meta.Course}, {"area", meta.Area},
	} {
		if strings.TrimSpace(field.value) == "" {
			return fmt.Errorf("Pflichtfeld %q fehlt", field.name)
		}
	}
	if !idPattern.MatchString(meta.ID) {
		return fmt.Errorf("ungültige Seiten-ID %q: Kleinbuchstaben, Ziffern und Bindestriche verwenden", meta.ID)
	}
	if meta.Opening != nil && (meta.Type != "lesson" || strings.TrimSpace(meta.Opening.Title) == "" || strings.TrimSpace(meta.Opening.Prompt) == "") {
		return errors.New("opening gehört zur Unterrichtseinheit und benötigt title und prompt")
	}
	switch meta.Type {
	case "lesson":
		if meta.Lesson != "" {
			return errors.New("lesson ist nur bei einer Übung, Sicherung oder Präsentation erlaubt")
		}
	case "theory":
		if meta.Lesson != "" || meta.Theory != "" {
			return errors.New("Theoriekapitel werden von Unterrichtseinheiten über theory zugeordnet")
		}
	case "summary":
		if !idPattern.MatchString(meta.Lesson) || meta.Theory != "" {
			return errors.New("Sicherung benötigt lesson als Einheiten-ID; theory wird aus dieser Einheit übernommen")
		}
		if meta.Order != 0 {
			return errors.New("Sicherungen benötigen kein order")
		}
	case "practice":
		if !idPattern.MatchString(meta.Lesson) || meta.Theory != "" {
			return errors.New("Übung benötigt lesson als Einheiten-ID; theory wird aus dieser Einheit übernommen")
		}
		if meta.Order != 0 || meta.SQLExercises != "" {
			return errors.New("Übung übernimmt Reihenfolge und SQL-Aufgaben aus ihrer Einheit")
		}
	case "presentation":
		if !idPattern.MatchString(meta.Lesson) || meta.Theory != "" {
			return errors.New("Präsentation benötigt lesson als Einheiten-ID; theory wird aus dieser Einheit übernommen")
		}
		if meta.Order != 0 {
			return errors.New("Präsentationen benötigen kein order")
		}
	default:
		return fmt.Errorf("unbekannter Seitentyp %q", meta.Type)
	}
	if (meta.Type == "lesson" || meta.Type == "theory") && meta.Order <= 0 {
		return errors.New("order muss eine positive ganze Zahl sein")
	}
	seen := make(map[string]bool)
	for _, item := range meta.Navigation {
		if !idPattern.MatchString(item.ID) || item.ID == "inhalt" || strings.TrimSpace(item.Label) == "" {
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
