package generator

import (
	"database/sql"
	"path/filepath"
	"reflect"
	"testing"
)

func TestTheoryNullIsNeitherZeroNorEmptyText(t *testing.T) {
	tables, err := readData(filepath.Join("..", "..", "data"), "datenbanken-theorie.json")
	if err != nil {
		t.Fatal(err)
	}
	db, err := sql.Open("sqlite", ":memory:")
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	db.SetMaxOpenConns(1)
	if err := fillSQLDatabase(db, tables); err != nil {
		t.Fatal(err)
	}
	for _, tc := range []struct {
		query string
		want  [][]any
	}{
		{"SELECT COUNT(*), COUNT(Sitzplaetze), SUM(Sitzplaetze), AVG(Sitzplaetze) FROM Raum WHERE Beamer = 'ja'", [][]any{{int64(3), int64(2), int64(48), float64(24)}}},
		{"SELECT Titel FROM Zeitschrift WHERE Ausleihfrist IS NULL", [][]any{{"Forscherzeit"}}},
		{"SELECT Titel FROM Zeitschrift WHERE Ausleihfrist = 0", [][]any{{"Schulblick"}}},
		{"SELECT Titel FROM Zeitschrift WHERE Ausleihfrist = ''", [][]any{}},
	} {
		got, err := expectedSQLResult(db, tc.query)
		if err != nil {
			t.Fatal(err)
		}
		if !reflect.DeepEqual(got.Values, tc.want) {
			t.Errorf("%s: %v statt %v", tc.query, got.Values, tc.want)
		}
	}
	// Auch die HTML-Vorbereitung muss NULL erhalten, statt es als leeren Text
	// oder als die Zeichenkette "<nil>" auszugeben.
	got, err := queryTable(tables["Zeitschrift"], "Zeitschrift", "SELECT Ausleihfrist FROM Zeitschrift WHERE Ausleihfrist IS NULL")
	if err != nil {
		t.Fatal(err)
	}
	if len(got.Rows) != 1 || got.Rows[0]["Ausleihfrist"] != nil {
		t.Fatalf("NULL ging verloren: %+v", got)
	}
}

func TestTheorySequenceExecutesChangesInIsolation(t *testing.T) {
	const create = "CREATE TABLE Spiel (ID TEXT PRIMARY KEY NOT NULL, Dauer INTEGER NOT NULL) STRICT;"
	frames, err := makeSQLSequence("Spiel", create,
		"INSERT INTO Spiel VALUES ('S01', 30), ('S02', 20);",
		"UPDATE Spiel SET Dauer = 25 WHERE ID = 'S02';",
		"SELECT ID FROM Spiel WHERE Dauer <= 25;")
	if err != nil {
		t.Fatal(err)
	}
	if frames[0].SQL != create || frames[0].SQLForTeaching() != "CREATE TABLE Spiel (ID TEXT PRIMARY KEY NOT NULL, Dauer INTEGER NOT NULL);" {
		t.Fatal("nur die Anzeige darf STRICT ausblenden; die ausgeführte Anweisung muss erhalten bleiben")
	}
	if len(frames[0].Result.Rows) != 0 {
		t.Fatal("CREATE muss eine leere Tabelle ergeben")
	}
	if frames[1].Result.Rows[1]["Dauer"] != int64(20) || frames[2].Result.Rows[1]["Dauer"] != int64(25) || frames[2].Result.Rows[0]["Dauer"] != int64(30) {
		t.Fatalf("Änderung oder Ausgangszustand falsch: %+v", frames)
	}
	if !reflect.DeepEqual(frames[3].Result.Rows, []map[string]any{{"ID": "S02"}}) {
		t.Fatal("SELECT muss das Abfrageergebnis zeigen")
	}
	if _, err := makeSQLSequence("Spiel", "SELECT * FROM Spiel"); err == nil {
		t.Fatal("neue Folge darf vorherige Tabelle nicht übernehmen")
	}
	if _, err := makeSQLSequence("Spiel", create, "INSERT INTO Spiel VALUES ('S01', 'keine Zahl')"); err == nil {
		t.Fatal("STRICT muss ungültigen Wert abweisen")
	}
	if _, err := makeSQLSequence("Spiel", create, "INSERT INTO Spiel VALUES ('S01', 20), ('S01', 30)"); err == nil {
		t.Fatal("Primärschlüssel muss eindeutig bleiben")
	}
}

func TestInsertExamplePreservesQuotesAndNulls(t *testing.T) {
	source := dataTable{Columns: []string{"Titel", "Zahl"}, Types: map[string]string{"Zahl": "INTEGER"}, Rows: []map[string]any{{"Titel": "Alice's Spiel", "Zahl": nil}, {"Titel": "Bob", "Zahl": "0"}}}
	insert, err := insertSQL(source, "Spiel")
	if err != nil {
		t.Fatal(err)
	}
	frames, err := makeSQLSequence("Spiel", "CREATE TABLE Spiel (Titel TEXT, Zahl INTEGER) STRICT", insert)
	if err != nil {
		t.Fatal(err)
	}
	if !reflect.DeepEqual(frames[1].Result.Rows, []map[string]any{{"Titel": "Alice's Spiel", "Zahl": nil}, {"Titel": "Bob", "Zahl": int64(0)}}) {
		t.Fatalf("INSERT-Werte verfälscht: %+v", frames[1])
	}
}
