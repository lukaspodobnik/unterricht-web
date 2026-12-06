package generator

import (
	"bytes"
	"fmt"
	"html/template"
	"path/filepath"

	"github.com/yuin/goldmark/v2/parser"
	"github.com/yuin/goldmark/v2/renderer/html"
)

// Seitenhülle und Unterrichtsinhalt treffen erst hier aufeinander.
type lessonPage struct {
	lessonMetadata
	Content     template.HTML
	RootPath    string
	Course      courseLinks
	OverviewURL string
}

type courseLinks struct {
	Title   string
	Variant string
	URL     string
	YearURL string
}

func renderLesson(tmpl *template.Template, unit lesson, course course, outputDir string) ([]byte, error) {
	var content bytes.Buffer
	markdownParser := parser.New()
	// Unsere lokalen Autoreninhalte enthalten absichtlich HTML, etwa Formulare.
	// Diesen Pfad niemals für ungeprüfte Schülerantworten verwenden.
	markdownRenderer := html.New(html.WithUnsafe())
	document := markdownParser.Parse(unit.Markdown)
	if err := markdownRenderer.Render(&content, unit.Markdown, document); err != nil {
		return nil, fmt.Errorf("Markdown umwandeln: %w", err)
	}

	rootURL, err := relativeDirectoryURL(outputDir, ".")
	if err != nil {
		return nil, err
	}
	courseURL, err := relativeDirectoryURL(outputDir, course.Path)
	if err != nil {
		return nil, err
	}
	page := lessonPage{
		lessonMetadata: unit.Metadata,
		// Nur das oben erzeugte HTML wird ausdrücklich als HTML eingesetzt.
		// Titel, Beschreibung usw. maskiert html/template weiterhin automatisch.
		Content:  template.HTML(content.String()),
		RootPath: rootURL,
		Course: courseLinks{
			Title: course.Title, Variant: course.Variant,
			URL: courseURL, YearURL: fmt.Sprintf("%s#jahrgang-%d", rootURL, course.Year),
		},
		OverviewURL: courseURL + "#" + unit.Metadata.Area,
	}
	var output bytes.Buffer
	if err := tmpl.Execute(&output, page); err != nil {
		return nil, fmt.Errorf("HTML-Vorlage ausführen: %w", err)
	}
	return output.Bytes(), nil
}

// Relative Links funktionieren auch, wenn die Website in einem Unterpfad liegt.
func relativeDirectoryURL(from, to string) (string, error) {
	relative, err := filepath.Rel(filepath.FromSlash(from), filepath.FromSlash(to))
	if err != nil {
		return "", err
	}
	return filepath.ToSlash(relative) + "/", nil
}
