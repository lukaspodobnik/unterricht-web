package generator

import (
	"fmt"
	"html"
	"html/template"
	"strings"
)

var practiceLevels = []navigationItem{
	{ID: "basis", Label: "Stufe I"},
	{ID: "standard", Label: "Stufe II"},
	{ID: "vertiefung", Label: "Stufe III"},
}

func practiceLevelLabel(id string) (string, error) {
	for _, level := range practiceLevels {
		if level.ID == id {
			return level.Label, nil
		}
	}
	return "", fmt.Errorf("unbekannte Übungsstufe %q", id)
}

type practiceTask struct {
	ID     string
	Title  string
	Number int
	Body   template.HTML
}

// Der Zähler gehört genau einer Inhaltsdatei. Eine stabile ID benennt darin
// zugleich die Inhaltsvorlage und die Schlüssel für Antworten der Schüler.
type practiceTasks struct {
	templates *template.Template
	seen      map[string]bool
}

func (tasks *practiceTasks) next(id, title string) (practiceTask, error) {
	if !idPattern.MatchString(id) || tasks.seen[id] || strings.TrimSpace(title) == "" {
		return practiceTask{}, fmt.Errorf("ungültige oder doppelte Übungsaufgabe %q", id)
	}
	tasks.seen[id] = true
	task := practiceTask{ID: id, Title: title, Number: len(tasks.seen)}
	body, err := executeTemplate(tasks.templates, "task/"+id, task)
	if err != nil {
		return practiceTask{}, err
	}
	// Nur das Ergebnis der bereits maskierten, lokalen Autorenvorlage einbetten.
	task.Body = template.HTML(body)
	return task, nil
}

// Eine Programmvorlage kann aus Hauptprogramm und Klasse bestehen. Die
// gemeinsamen Codebeispiele sind HTML-Text, der Editor erwartet Java-Text.
func javaSource(shared *template.Template, names ...string) (string, error) {
	var parts []string
	for _, name := range names {
		code, err := executeTemplate(shared, "components/"+name, nil)
		if err != nil {
			return "", err
		}
		parts = append(parts, html.UnescapeString(string(code)))
	}
	return strings.Join(parts, "\n\n"), nil
}
