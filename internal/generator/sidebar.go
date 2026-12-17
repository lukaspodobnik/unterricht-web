package generator

// Die Seitentypen liefern die Linkziele. Reihenfolge und Auszeichnung der
// Navigation stehen gemeinsam in der Sidebar-Vorlage.
type sidebar struct {
	ExercisesURL string
	RootPath     string
	Course       courseLinks
	SectionLabel string
	Sections     []navigationItem
	Home         bool
}

func (s site) Sidebar() sidebar {
	return sidebar{RootPath: "./", ExercisesURL: "uebungen/", Home: true}
}

func (p coursePage) Sidebar() sidebar {
	nav := sidebar{
		RootPath:     p.RootPath,
		Course:       courseLinks{Title: p.Course.Title, Variant: p.Course.Variant, URL: p.CourseURL, YearURL: p.YearURL},
		SectionLabel: "Lernbereiche",
	}
	for _, area := range p.Areas {
		nav.Sections = append(nav.Sections, navigationItem{ID: area.Area.ID, Label: area.Area.NavigationLabel})
	}
	return nav
}

func (p contentPage) Sidebar() sidebar {
	return sidebar{
		RootPath: p.RootPath, Course: p.Course,
		SectionLabel: "Auf dieser Seite", Sections: p.Navigation,
	}
}
