package generator

import (
	"cmp"
	"slices"
)

// Diese Struktur enthält die vollständige, sortierte Website im Speicher.
// Sie enthält noch keine gerenderten HTML-Seiten und keine Schülerantworten.
type site struct {
	Years []yearGroup
	ByID  map[string]document
}

type yearGroup struct {
	Number  int
	Courses []courseContents
}

type courseContents struct {
	Course     course
	Areas      []areaContents
	HasLessons bool
	HasTheory  bool
	Documents  []document
}

type areaContents struct {
	Area     area
	Lessons  []document
	Theories []document
}

type areaKey struct {
	Course string
	Area   string
	Type   string
}

func organizeSite(catalog map[string]course, lessons []document) site {
	byArea := make(map[areaKey][]document)
	for _, unit := range lessons {
		key := areaKey{unit.Metadata.Course, unit.Metadata.Area, unit.Metadata.Type}
		byArea[key] = append(byArea[key], unit)
	}
	for _, units := range byArea {
		slices.SortFunc(units, func(a, b document) int {
			return cmp.Compare(a.Metadata.Order, b.Metadata.Order)
		})
	}

	// Maps haben keine definierte Iterationsreihenfolge. Für die Navigation
	// sortieren wir die Kurse daher ausdrücklich nach Jahrgang und order.
	courses := make([]course, 0, len(catalog))
	for _, entry := range catalog {
		courses = append(courses, entry)
	}
	slices.SortFunc(courses, func(a, b course) int {
		if a.Year != b.Year {
			return cmp.Compare(a.Year, b.Year)
		}
		return cmp.Compare(a.Order, b.Order)
	})

	result := site{ByID: make(map[string]document)}
	for _, doc := range lessons {
		result.ByID[doc.Metadata.ID] = doc
	}
	for _, entry := range courses {
		contents := courseContents{Course: entry}
		// Lernbereiche bleiben in der ausdrücklich festgelegten YAML-Reihenfolge.
		for _, area := range entry.Areas {
			units := byArea[areaKey{entry.ID, area.ID, "lesson"}]
			theories := byArea[areaKey{entry.ID, area.ID, "theory"}]
			contents.Areas = append(contents.Areas, areaContents{Area: area, Lessons: units, Theories: theories})
			contents.HasLessons = contents.HasLessons || len(units) > 0
			contents.HasTheory = contents.HasTheory || len(theories) > 0
		}
		for _, doc := range lessons {
			if doc.Metadata.Course == entry.ID {
				contents.Documents = append(contents.Documents, doc)
			}
		}
		last := len(result.Years) - 1
		if last < 0 || result.Years[last].Number != entry.Year {
			result.Years = append(result.Years, yearGroup{Number: entry.Year})
			last++
		}
		result.Years[last].Courses = append(result.Years[last].Courses, contents)
	}
	return result
}
