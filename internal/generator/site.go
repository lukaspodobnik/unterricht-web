package generator

import (
	"cmp"
	"slices"
)

// Diese Struktur enthält die vollständige, sortierte Website im Speicher.
// Sie enthält noch keine gerenderten HTML-Seiten und keine Schülerantworten.
type site struct {
	Years []yearGroup
}

type yearGroup struct {
	Number  int
	Courses []courseContents
}

type courseContents struct {
	Course     course
	Areas      []areaContents
	HasLessons bool
}

type areaContents struct {
	Area    area
	Lessons []lesson
}

type areaKey struct {
	Course string
	Area   string
}

func organizeSite(catalog map[string]course, lessons []lesson) site {
	byArea := make(map[areaKey][]lesson)
	for _, unit := range lessons {
		key := areaKey{unit.Metadata.Course, unit.Metadata.Area}
		byArea[key] = append(byArea[key], unit)
	}
	for _, units := range byArea {
		slices.SortFunc(units, func(a, b lesson) int {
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

	var result site
	for _, entry := range courses {
		contents := courseContents{Course: entry}
		// Lernbereiche bleiben in der ausdrücklich festgelegten YAML-Reihenfolge.
		for _, area := range entry.Areas {
			units := byArea[areaKey{entry.ID, area.ID}]
			contents.Areas = append(contents.Areas, areaContents{Area: area, Lessons: units})
			contents.HasLessons = contents.HasLessons || len(units) > 0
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
