package generator

import (
	"database/sql"
	"encoding/json"
	"path/filepath"
	"reflect"
	"strings"
	"testing"
)

func TestSQLDatabaseAndTeachingCounterexamples(t *testing.T) {
	root := exampleProject(t)
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	db, err := sql.Open("sqlite", filepath.Join(root, "web/data/db-einfuehrung.sqlite"))
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	for name, count := range map[string]int{"Buch": 240, "Zeitschrift": 6, "Raum": 24, "AG": 18, "Geraet": 32} {
		var got int
		if err := db.QueryRow("SELECT count(*) FROM " + quoteIdentifier(name)).Scan(&got); err != nil {
			t.Fatal(err)
		}
		if got != count {
			t.Errorf("%s: %d statt %d Datensätze", name, got, count)
		}
	}
	var kind string
	if err := db.QueryRow("SELECT typeof(Sitzplaetze) FROM Raum LIMIT 1").Scan(&kind); err != nil {
		t.Fatal(err)
	}
	if kind != "integer" {
		t.Fatalf("numerische Spalten müssen INTEGER sein, erhalten: %s", kind)
	}
	var exercises sqlExercises
	if err := decodeYAML([]byte(readTestFile(t, root, "data/datenbanken-sql.yaml")), &exercises); err != nil {
		t.Fatal(err)
	}
	var checks map[string]sqlResult
	if err := json.Unmarshal([]byte(readTestFile(t, root, "web/data/db-einfuehrung-sql.json")), &checks); err != nil {
		t.Fatal(err)
	}
	queries := make(map[string]string)
	for _, task := range exercises.allTasks() {
		queries[task.ID] = strings.Join(strings.Fields(task.Solution), " ")
	}
	if len(checks) != 13 || len(queries) != 13 || len(exercises.Guided) != 1 {
		t.Fatal("eine Erarbeitungsaufgabe und zwölf geprüfte Übungen erwartet")
	}
	// Jeder typische Fehler muss auf den Beispieldaten einen Unterschied
	// bewirken. Ein reiner Vergleich mit der Musterabfrage würde das nicht prüfen.
	for _, tc := range []struct{ id, before, after string }{
		{"db-sql-erarbeitung-not", "NOT ", ""},
		{"db-sql-erarbeitung-not", " AND ", " OR "},
		{"db-sql-erarbeitung-not", "Verfügbar = 'ja' AND ", ""},
		{"db-sql-raum-beamer", ">= 28", "> 28"},
		{"db-sql-raum-beamer", " AND ", " OR "},
		{"db-sql-ag-tage", " OR ", " AND "},
		{"db-sql-geraete-pruefen", "NOT ", ""},
		{"db-sql-abenteuer-verfuegbar", " AND ", " OR "},
		{"db-sql-ag-neunte", " AND FreiePlaetze > 0", ""},
		{"db-sql-geraete-ausleihbar", "NOT ", ""},
		{"db-sql-buecher-klammern", "(Kategorie = 'Abenteuer' OR Kategorie = 'Fantasy')", "Kategorie = 'Abenteuer' OR Kategorie = 'Fantasy'"},
		{"db-sql-raeume-klammern", "(Gebaeude = 'Hauptbau' OR Gebaeude = 'Neubau')", "Gebaeude = 'Hauptbau' OR Gebaeude = 'Neubau'"},
		{"db-sql-ag-ausschliessen", "NOT (Wochentag = 'Montag' OR Wochentag = 'Freitag')", "NOT Wochentag = 'Montag' OR Wochentag = 'Freitag'"},
		{"db-sql-geraete-klammern", "(Geraeteart = 'Tablet' OR Geraeteart = 'Notebook')", "Geraeteart = 'Tablet' OR Geraeteart = 'Notebook'"},
		{"db-sql-geraete-klammern", "(Anschaffungsjahr >= 2023 OR Zustand = 'einsatzbereit')", "Anschaffungsjahr >= 2023 OR Zustand = 'einsatzbereit'"},
	} {
		t.Run(tc.id+"/"+tc.before, func(t *testing.T) {
			query := queries[tc.id]
			if !strings.Contains(query, tc.before) {
				t.Fatal("Teständerung fehlt in Musterlösung")
			}
			correct, err := expectedSQLResult(db, query)
			if err != nil {
				t.Fatal(err)
			}
			wrong, err := expectedSQLResult(db, strings.Replace(query, tc.before, tc.after, 1))
			if err != nil {
				t.Fatal(err)
			}
			if reflect.DeepEqual(correct, wrong) {
				t.Fatal("Beispieldaten erkennen diesen typischen Fehler nicht")
			}
		})
	}
}

func TestInvalidSQLSourcesLeaveOutputIntact(t *testing.T) {
	for _, tc := range []struct{ name, file, before, after, want string }{
		{"unbekannte Spalte", "data/datenbanken-sql.yaml", "SELECT Titel\n          FROM Buch;", "SELECT Fehlt\n          FROM Buch;", "Fehlt"},
		{"doppelte ID", "data/datenbanken-sql.yaml", "id: db-sql-alle-zeitschriften", "id: db-sql-buchtitel", "doppelte SQL-Aufgabe"},
		{"doppelte ID zwischen Erarbeitung und Übung", "data/datenbanken-sql.yaml", "id: db-sql-buchtitel", "id: db-sql-erarbeitung-not", "doppelte SQL-Aufgabe"},
		{"fehlende Aufgabennummer", "data/datenbanken-sql.yaml", "number: 2", "number: 0", "ungültige"},
		{"falsche Zahl", "data/bibliothek.json", `"BuchID": "101"`, `"BuchID": "keine Zahl"`, "ganze Zahl erwartet"},
		{"falscher Datentyp", "data/bibliothek.json", `"BuchID": "INTEGER"`, `"BuchID": "INTEGR"`, "ungültiger SQL-Typ"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			root := exampleProject(t)
			files, err := Build(root)
			if err != nil {
				t.Fatal(err)
			}
			before := outputSnapshot(t, files)
			replaceTestText(t, root, tc.file, tc.before, tc.after)
			if _, err := Build(root); err == nil || !strings.Contains(err.Error(), tc.want) {
				t.Fatalf("Fehler mit %q erwartet, erhalten %v", tc.want, err)
			}
			assertOutputUnchanged(t, before)
		})
	}
}
