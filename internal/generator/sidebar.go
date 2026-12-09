package generator

// Die Seitentypen liefern die Linkziele. Reihenfolge und Auszeichnung der
// Navigation stehen gemeinsam in der Sidebar-Vorlage.
type sidebar struct {
	RootPath     string
	Course       courseLinks
	TheoryURL    string
	SectionLabel string
	Sections     []navigationItem
	Years        []yearGroup
}

func (s site) Sidebar() sidebar {
	return sidebar{RootPath: "./", Years: s.Years}
}

func (p coursePage) Sidebar() sidebar {
	nav := sidebar{
		RootPath:     p.RootPath,
		Course:       courseLinks{Title: p.Course.Title, Variant: p.Course.Variant, URL: p.CourseURL, YearURL: p.YearURL},
		SectionLabel: "Lernbereiche",
	}
	if p.TheoryIndex {
		nav.TheoryURL = "./"
		nav.SectionLabel = "Auf dieser Seite"
	}
	for _, area := range p.Areas {
		nav.Sections = append(nav.Sections, navigationItem{ID: area.Area.ID, Label: area.Area.NavigationLabel})
	}
	return nav
}

func (p contentPage) Sidebar() sidebar {
	return sidebar{
		RootPath: p.RootPath, Course: p.Course, TheoryURL: p.TheoryOverviewURL,
		SectionLabel: "Auf dieser Seite", Sections: p.Navigation,
	}
}
