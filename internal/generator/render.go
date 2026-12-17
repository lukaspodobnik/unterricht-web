package generator

import (
	"bytes"
	"cmp"
	"fmt"
	"html/template"
	"path/filepath"
	"slices"
	"strings"

	"github.com/yuin/goldmark/v2/parser"
	"github.com/yuin/goldmark/v2/renderer/html"
)

// Seitenhülle und Inhalt treffen erst beim Rendern aufeinander.
type contentPage struct {
	pageMetadata
	Content         template.HTML
	RootPath        string
	Course          courseLinks
	OverviewURL     string
	UnitNavigation  unitNavigation
	UnitID          string
	Views           []viewLink
	ViewGroups      []viewGroup
	PresentationURL string
	LessonURL       string
}

type courseLinks struct {
	Title   string
	Variant string
	URL     string
	YearURL string
}

type viewLink struct {
	Label   string
	URL     string
	Current bool
	Summary bool
	Group   string
}

type viewGroup struct {
	Work  bool
	Label string
	Links []viewLink
}

func groupViews(views []viewLink) []viewGroup {
	var groups []viewGroup
	for _, link := range views {
		if link.Summary {
			continue
		}
		if len(groups) == 0 || groups[len(groups)-1].Links[0].Group != link.Group {
			label := "Theorie"
			if link.Group != "theory" {
				label = "Unterricht und Übung"
			}
			groups = append(groups, viewGroup{Work: link.Group != "theory", Label: label})
		}
		groups[len(groups)-1].Links = append(groups[len(groups)-1].Links, link)
	}
	return groups
}

func loadTemplates(root string) (*template.Template, error) {
	var files []string
	for _, name := range []string{"document.html", "course.html", "home.html", "theory-index.html", "presentation.html", "summary.html",
		"exercises.html", "zehnfingertrainer.html", "maustrainer.html"} {
		files = append(files, filepath.Join(root, "templates", name))
	}
	components, err := filepath.Glob(filepath.Join(root, "templates", "components", "*.html"))
	if err != nil {
		return nil, err
	}
	files = append(files, components...)
	return template.New("document.html").Funcs(template.FuncMap{
		"asset":      assetVersions(filepath.Join(root, "web")),
		"dict":       templateDict,
		"table":      tableExcerpt,
		"sqlExample": makeSQLExample,
		"list":       templateList,
	}).Option("missingkey=error").ParseFiles(files...)
}

func renderSite(templates *template.Template, site site, webDir string) ([]outputFile, error) {
	homeHTML, err := executeTemplate(templates, "home.html", site)
	if err != nil {
		return nil, err
	}
	pages := []outputFile{{Filename: filepath.Join(webDir, "index.html"), Data: homeHTML}}
	for _, page := range []struct {
		dir, template string
		nav           sidebar
	}{
		{"uebungen", "exercises.html", sidebar{RootPath: "../", ExercisesURL: "./"}},
		{"uebungen/zehnfingertrainer", "zehnfingertrainer.html", sidebar{RootPath: "../../", ExercisesURL: "../"}},
		{"uebungen/maustrainer", "maustrainer.html", sidebar{RootPath: "../../", ExercisesURL: "../"}},
	} {
		html, err := executeTemplate(templates, page.template, page.nav)
		if err != nil {
			return nil, err
		}
		pages = append(pages, outputFile{Filename: filepath.Join(webDir, page.dir, "index.html"), Data: html})
	}
	for _, year := range site.Years {
		for _, contents := range year.Courses {
			courseHTML, err := renderCourse(templates, contents, false)
			if err != nil {
				return nil, fmt.Errorf("Kurs %q: %w", contents.Course.ID, err)
			}
			pages = append(pages, outputFile{Filename: filepath.Join(webDir, filepath.FromSlash(contents.Course.Path), "index.html"), Data: courseHTML})
			if contents.HasTheory {
				theoryHTML, err := renderCourse(templates, contents, true)
				if err != nil {
					return nil, fmt.Errorf("Theorieübersicht %q: %w", contents.Course.ID, err)
				}
				pages = append(pages, outputFile{Filename: filepath.Join(webDir, filepath.FromSlash(contents.Course.Path), "theorie", "index.html"), Data: theoryHTML})
			}
			for _, doc := range contents.Documents {
				contentHTML, err := renderDocument(templates, doc, contents, site)
				if err != nil {
					return nil, fmt.Errorf("%s: %w", doc.Source, err)
				}
				pages = append(pages, outputFile{Filename: filepath.Join(webDir, filepath.FromSlash(doc.OutputDir), "index.html"), Data: contentHTML})
			}
		}
	}
	return pages, nil
}

type coursePage struct {
	Course     course
	RootPath   string
	YearURL    string
	CourseURL  string
	HasContent bool
	Areas      []areaPage
}

type areaPage struct {
	Area    area
	Lessons []lessonLink
}

type lessonLink struct {
	Title            string
	Summary          string
	URL              string
	Navigation       []navigationItem
	StandaloneTheory bool
}

// Alte Theorieübersichten leiten zur Kursübersicht weiter. Eigenständige
// Theoriekapitel bleiben dort direkt im zugehörigen Lernbereich erreichbar.
func renderCourse(templates *template.Template, contents courseContents, theory bool) ([]byte, error) {
	outputDir := contents.Course.Path
	templateName := "course.html"
	if theory {
		outputDir += "/theorie"
		templateName = "theory-index.html"
	}
	rootURL, err := relativeDirectoryURL(outputDir, ".")
	if err != nil {
		return nil, err
	}
	courseURL, err := relativeDirectoryURL(outputDir, contents.Course.Path)
	if err != nil {
		return nil, err
	}
	page := coursePage{
		Course: contents.Course, RootPath: rootURL,
		YearURL:   fmt.Sprintf("%s#jahrgang-%d", rootURL, contents.Course.Year),
		CourseURL: courseURL, HasContent: contents.HasLessons || contents.HasTheory,
	}
	if theory {
		return executeTemplate(templates, templateName, page)
	}
	for _, section := range contents.Areas {
		// Theorie entsteht mitunter vor der Unterrichtsseite. Bis diese
		// darauf verweist, muss das Kapitel direkt erreichbar bleiben.
		units := slices.Clone(section.Lessons)
		for _, chapter := range section.Theories {
			if !slices.ContainsFunc(section.Lessons, func(unit document) bool {
				return unit.Metadata.Theory == chapter.Metadata.ID
			}) {
				units = append(units, chapter)
			}
		}
		slices.SortStableFunc(units, func(a, b document) int {
			return cmp.Compare(a.Metadata.Order, b.Metadata.Order)
		})
		area := areaPage{Area: section.Area}
		for _, unit := range units {
			url, err := relativeDirectoryURL(outputDir, unit.OutputDir)
			if err != nil {
				return nil, err
			}
			area.Lessons = append(area.Lessons, lessonLink{
				Title: unit.Metadata.Title, Summary: cmp.Or(unit.Metadata.Summary, unit.Metadata.Description), URL: url, Navigation: unit.Metadata.Navigation,
				StandaloneTheory: unit.Metadata.Type == "theory",
			})
		}
		page.Areas = append(page.Areas, area)
	}
	return executeTemplate(templates, templateName, page)
}

func renderDocument(tmpl *template.Template, doc document, contents courseContents, site site) ([]byte, error) {
	// Sicherungen und Präsentationen wählen Aufgaben aus der zugehörigen Einheit. Musterlösungen
	// und Prüfdaten werden nicht als zweite Quelle gepflegt.
	if doc.Metadata.Type == "summary" || doc.Metadata.Type == "presentation" || doc.Metadata.Type == "practice" {
		doc.SQL = site.ByID[doc.Metadata.Lesson].SQL
		if doc.Metadata.Type == "presentation" {
			doc.Metadata.Opening = site.ByID[doc.Metadata.Lesson].Metadata.Opening
		}
		if doc.Metadata.Type == "practice" && len(doc.Data) == 0 {
			doc.Data = site.ByID[doc.Metadata.Lesson].Data
		}
	}
	rootURL, err := relativeDirectoryURL(doc.OutputDir, ".")
	if err != nil {
		return nil, err
	}
	if doc.Metadata.Type == "practice" && doc.SQL != nil {
		// Die neue Seite liegt tiefer, verwendet aber dieselben Prüfdaten und
		// unveränderten Speicherkennungen wie die bisherige Unterrichtsseite.
		shared := *doc.SQL
		parentRoot, _ := relativeDirectoryURL(site.ByID[doc.Metadata.Lesson].OutputDir, ".")
		shared.DatabaseURL = rootURL + strings.TrimPrefix(shared.DatabaseURL, parentRoot)
		shared.ChecksURL = rootURL + strings.TrimPrefix(shared.ChecksURL, parentRoot)
		shared.WorkerURL = rootURL + strings.TrimPrefix(shared.WorkerURL, parentRoot)
		doc.SQL = &shared
	}
	courseURL, err := relativeDirectoryURL(doc.OutputDir, contents.Course.Path)
	if err != nil {
		return nil, err
	}
	views, unitID, err := documentViews(doc, contents, site.ByID)
	if err != nil {
		return nil, err
	}
	content, err := renderBody(tmpl, doc, site.ByID)
	if err != nil {
		return nil, err
	}
	page := contentPage{
		pageMetadata: doc.Metadata,
		// Nur lokale Autoreninhalte werden als HTML eingesetzt. Schülerantworten
		// laufen niemals durch den Generator; Metadaten bleiben maskierte Texte.
		Content: template.HTML(content), RootPath: rootURL,
		Course: courseLinks{
			Title: contents.Course.Title, Variant: contents.Course.Variant,
			URL: courseURL, YearURL: fmt.Sprintf("%s#jahrgang-%d", rootURL, contents.Course.Year),
		},
		OverviewURL: courseURL + "#" + doc.Metadata.Area,
		UnitID:      unitID, Views: views, ViewGroups: groupViews(views),
	}
	page.UnitNavigation, err = neighborUnits(doc, contents)
	if err != nil {
		return nil, err
	}
	if doc.Metadata.Type == "lesson" {
		for _, candidate := range contents.Documents {
			if candidate.Metadata.Type == "presentation" && candidate.Metadata.Lesson == doc.Metadata.ID {
				page.PresentationURL, err = relativeDirectoryURL(doc.OutputDir, candidate.OutputDir)
				if err != nil {
					return nil, err
				}
			}
		}
	}
	if doc.Metadata.Type == "presentation" {
		unit := site.ByID[doc.Metadata.Lesson]
		page.UnitID = unit.Metadata.ID
		page.LessonURL, err = relativeDirectoryURL(doc.OutputDir, unit.OutputDir)
		if err != nil {
			return nil, err
		}
		return executeTemplate(tmpl, "presentation.html", page)
	}
	if doc.Metadata.Type == "summary" {
		return executeTemplate(tmpl, "summary.html", page)
	}
	return executeTemplate(tmpl, "document.html", page)
}

func renderBody(shared *template.Template, doc document, byID map[string]document) (string, error) {
	if doc.Format == ".html" {
		// Jede HTML-Quelle bekommt einen eigenen Namensraum. Gemeinsame Bausteine
		// werden aus den Vorlagen übernommen, Inhalte können einander nicht ändern.
		tasks := practiceTasks{seen: make(map[string]bool)}
		tmpl := template.New("content").Option("missingkey=error").Funcs(template.FuncMap{
			"dict":               templateDict,
			"list":               templateList,
			"table":              tableExcerpt,
			"query":              queryTable,
			"sqlExample":         makeSQLExample,
			"sqlSequence":        makeSQLSequence,
			"insertSQL":          insertSQL,
			"createSQL":          createSQL,
			"practiceTask":       tasks.next,
			"practiceLevelLabel": practiceLevelLabel,
			"javaSource":         func(names ...string) (string, error) { return javaSource(shared, names...) },
			"pageURL": func(id string) (string, error) {
				target, ok := byID[id]
				if !ok {
					return "", fmt.Errorf("unbekannte Seiten-ID %q", id)
				}
				return relativeDirectoryURL(doc.OutputDir, target.OutputDir)
			},
		})
		// Nur Bausteine einbinden, keine vollständigen Seitenhüllen.
		for _, component := range shared.Templates() {
			if strings.HasPrefix(component.Name(), "components/") {
				if _, err := tmpl.AddParseTree(component.Name(), component.Tree); err != nil {
					return "", err
				}
			}
		}
		if _, err := tmpl.Parse(string(doc.Body)); err != nil {
			return "", fmt.Errorf("HTML-Inhalt lesen: %w", err)
		}
		tasks.templates = tmpl
		name := "content"
		if doc.Metadata.Type == "presentation" && tmpl.Lookup("presentation/slides") != nil {
			name = "components/presentation-deck"
		}
		output, err := executeTemplate(tmpl, name, doc)
		return strings.TrimSpace(string(output)), err
	}
	var content bytes.Buffer
	markdownParser := parser.New()
	// Vertrauenswürdige Markdown-Quellen dürfen eingebettetes HTML enthalten.
	markdownRenderer := html.New(html.WithUnsafe())
	node := markdownParser.Parse(doc.Body)
	if err := markdownRenderer.Render(&content, doc.Body, node); err != nil {
		return "", fmt.Errorf("Markdown umwandeln: %w", err)
	}
	return content.String(), nil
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
