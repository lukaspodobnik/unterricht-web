package generator

// Ein Theoriekapitel kann zu mehreren Unterrichtseinheiten gehören. Die
// Rückverweise folgen derselben Reihenfolge wie die Kursübersicht.
func documentViews(doc document, course courseContents, byID map[string]document) ([]viewLink, string, error) {
	var units []document
	theoryID := doc.Metadata.Theory
	unitID := ""
	switch doc.Metadata.Type {
	case "lesson":
		units = append(units, doc)
		unitID = doc.Metadata.ID
	case "summary":
		unit := byID[doc.Metadata.Lesson]
		units = append(units, unit)
		unitID = unit.Metadata.ID
		theoryID = unit.Metadata.Theory
	case "theory":
		theoryID = doc.Metadata.ID
		for _, area := range course.Areas {
			for _, unit := range area.Lessons {
				if unit.Metadata.Theory == theoryID {
					units = append(units, unit)
				}
			}
		}
	}
	var links []viewLink
	appendLink := func(target document, label string) error {
		url, err := relativeDirectoryURL(doc.OutputDir, target.OutputDir)
		if err != nil {
			return err
		}
		links = append(links, viewLink{
			Label: label, URL: url, Current: target.Metadata.ID == doc.Metadata.ID,
			Summary: target.Metadata.Type == "summary",
		})
		return nil
	}
	for _, unit := range units {
		label := "Unterricht"
		if len(units) > 1 {
			label += " · " + unit.Metadata.Title
		}
		if err := appendLink(unit, label); err != nil {
			return nil, "", err
		}
	}
	if theoryID != "" {
		if err := appendLink(byID[theoryID], "Theorie"); err != nil {
			return nil, "", err
		}
	}
	for _, unit := range units {
		for _, candidate := range course.Documents {
			if candidate.Metadata.Type != "summary" || candidate.Metadata.Lesson != unit.Metadata.ID {
				continue
			}
			label := "Sicherung"
			if len(units) > 1 {
				label += " · " + unit.Metadata.Title
			}
			if err := appendLink(candidate, label); err != nil {
				return nil, "", err
			}
		}
	}
	if len(links) < 2 {
		links = nil
	}
	return links, unitID, nil
}
