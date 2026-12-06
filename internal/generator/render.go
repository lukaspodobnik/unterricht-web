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

func loadTemplates(root string) (*template.Template, error) {
	var files []string
	for _, name := range []string{"lesson.html", "course.html", "home.html"} {
		files = append(files, filepath.Join(root, "templates", name))
	}
	return template.New("lesson.html").Option("missingkey=error").ParseFiles(files...)
}

func renderSite(templates *template.Template, site site, webDir string) ([]outputPage, error) {
	homeHTML, err := executeTemplate(templates, "home.html", site)
	if err != nil {
		return nil, err
	}
	pages := []outputPage{{Filename: filepath.Join(webDir, "index.html"), HTML: homeHTML}}
	for _, year := range site.Years {
		for _, contents := range year.Courses {
			courseHTML, err := renderCourse(templates, contents)
			if err != nil {
				return nil, fmt.Errorf("Kurs %q: %w", contents.Course.ID, err)
			}
			pages = append(pages, outputPage{
				Filename: filepath.Join(webDir, filepath.FromSlash(contents.Course.Path), "index.html"),
				HTML:     courseHTML,
			})
			for _, area := range contents.Areas {
				for _, unit := range area.Lessons {
					lessonHTML, err := renderLesson(templates, unit, contents.Course, unit.OutputDir)
					if err != nil {
						return nil, fmt.Errorf("%s: %w", unit.Source, err)
					}
					pages = append(pages, outputPage{
						Filename: filepath.Join(webDir, filepath.FromSlash(unit.OutputDir), "index.html"),
						HTML:     lessonHTML,
					})
				}
			}
		}
	}
	return pages, nil
}

type coursePage struct {
	Course     course
	RootPath   string
	YearURL    string
	HasLessons bool
	Areas      []areaPage
}

type areaPage struct {
	Area    area
	Lessons []lessonLink
}

type lessonLink struct {
	Title   string
	Summary string
	URL     string
}

func renderCourse(templates *template.Template, contents courseContents) ([]byte, error) {
	rootURL, err := relativeDirectoryURL(contents.Course.Path, ".")
	if err != nil {
		return nil, err
	}
	page := coursePage{
		Course: contents.Course, RootPath: rootURL,
		YearURL:    fmt.Sprintf("%s#jahrgang-%d", rootURL, contents.Course.Year),
		HasLessons: contents.HasLessons,
	}
	for _, section := range contents.Areas {
		area := areaPage{Area: section.Area}
		for _, unit := range section.Lessons {
			url, err := relativeDirectoryURL(contents.Course.Path, unit.OutputDir)
			if err != nil {
				return nil, err
			}
			area.Lessons = append(area.Lessons, lessonLink{
				Title: unit.Metadata.Title, Summary: unit.Metadata.Summary, URL: url,
			})
		}
		page.Areas = append(page.Areas, area)
	}
	return executeTemplate(templates, "course.html", page)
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
	return executeTemplate(tmpl, "lesson.html", page)
}

func executeTemplate(templates *template.Template, name string, data any) ([]byte, error) {
	var output bytes.Buffer
	if err := templates.ExecuteTemplate(&output, name, data); err != nil {
		return nil, fmt.Errorf("HTML-Vorlage %s ausführen: %w", name, err)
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
