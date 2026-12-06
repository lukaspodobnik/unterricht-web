package generator

import (
	"strings"
	"testing"
)

const validLesson = `---
id: beispiel
title: Beispiel
description: Eine Beschreibung
course: informatik-09-ntg
area: datenbanken
order: 10
---

Ein **Absatz**.

---

Ein weiterer Absatz nach einer Markdown-Trennlinie.
`

func TestParseLesson(t *testing.T) {
	for _, source := range []string{validLesson, "\ufeff" + strings.ReplaceAll(validLesson, "\n", "\r\n")} {
		unit, err := parseLesson([]byte(source))
		if err != nil {
			t.Fatal(err)
		}
		if unit.Metadata.ID != "beispiel" || !strings.Contains(string(unit.Markdown), "\n---\n") {
			t.Fatal("Dateikopf oder Markdown-Trennlinie falsch verarbeitet")
		}
	}
}

func TestParseLessonErrors(t *testing.T) {
	tests := []struct{ name, source, want string }{
		{"ohne Dateikopf", "## Text", "beginnen"},
		{"ohne Abschluss", "---\nid: beispiel", "abschließende"},
		{"fehlende ID", strings.Replace(validLesson, "id: beispiel\n", "", 1), `Pflichtfeld "id"`},
		{"fehlende Reihenfolge", strings.Replace(validLesson, "order: 10\n", "", 1), "order muss"},
		{"negative Reihenfolge", strings.Replace(validLesson, "order: 10", "order: -1", 1), "order muss"},
		{"doppeltes Feld", strings.Replace(validLesson, "id: beispiel", "id: beispiel\nid: zweites", 1), "already"},
		{"leerer Unterrichtstext", strings.Split(validLesson, "Ein **Absatz**")[0], "Unterrichtstext fehlt"},
		{"doppelte Navigation", strings.Replace(validLesson, "area: datenbanken", "area: datenbanken\nnavigation:\n  - {id: test, label: Test}\n  - {id: test, label: Wiederholt}", 1), "doppelter Navigationseintrag"},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			_, err := parseLesson([]byte(test.source))
			if err == nil || !strings.Contains(err.Error(), test.want) {
				t.Fatalf("Fehler mit %q erwartet, erhalten: %v", test.want, err)
			}
		})
	}
}
