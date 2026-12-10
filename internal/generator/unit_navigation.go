package generator

type unitLink struct {
	Title string
	URL   string
}

type unitNavigation struct {
	Previous *unitLink
	Next     *unitLink
}

// Die Nachbarn sind Unterrichtseinheiten desselben Lernbereichs in der bereits
// sortierten Kursreihenfolge. Übungen übernehmen die Zuordnung ihrer Einheit.
// Bei gemeinsam genutzter Theorie gibt es keine eindeutige aktuelle Einheit.
func neighborUnits(doc document, course courseContents) (unitNavigation, error) {
	unitID := ""
	switch doc.Metadata.Type {
	case "lesson":
		unitID = doc.Metadata.ID
	case "practice":
		unitID = doc.Metadata.Lesson
	case "theory":
		for _, area := range course.Areas {
			for _, unit := range area.Lessons {
				if unit.Metadata.Theory == doc.Metadata.ID {
					if unitID != "" {
						return unitNavigation{}, nil
					}
					unitID = unit.Metadata.ID
				}
			}
		}
	default:
		return unitNavigation{}, nil
	}
	link := func(unit document) (*unitLink, error) {
		url, err := relativeDirectoryURL(doc.OutputDir, unit.OutputDir)
		if err != nil {
			return nil, err
		}
		return &unitLink{Title: unit.Metadata.Title, URL: url}, nil
	}
	for _, area := range course.Areas {
		for i, unit := range area.Lessons {
			if unit.Metadata.ID != unitID {
				continue
			}
			var nav unitNavigation
			var err error
			if i > 0 {
				nav.Previous, err = link(area.Lessons[i-1])
				if err != nil {
					return unitNavigation{}, err
				}
			}
			if i+1 < len(area.Lessons) {
				nav.Next, err = link(area.Lessons[i+1])
				if err != nil {
					return unitNavigation{}, err
				}
			}
			return nav, nil
		}
	}
	return unitNavigation{}, nil
}
