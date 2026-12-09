package generator

import (
	"database/sql"
	"fmt"
	"regexp"
	"strconv"
	"strings"
)

// Die hier verwendeten Klassen besitzen einfache Bezeichner. Dieselbe
// Tabellenanlage dient als Muster in Unterricht und Präsentation.
func createSQL(table dataTable, name, key string) (string, error) {
	identifier := regexp.MustCompile(`^[A-Za-z_][A-Za-z_0-9]*$`)
	if !identifier.MatchString(name) {
		return "", fmt.Errorf("ungültiger Tabellenname %q", name)
	}
	var columns []string
	foundKey := false
	for _, column := range table.Columns {
		if !identifier.MatchString(column) {
			return "", fmt.Errorf("ungültiger Spaltenname %q", column)
		}
		kind := table.Types[column]
		if kind == "" {
			kind = "TEXT"
		}
		if kind != "TEXT" && kind != "INTEGER" {
			return "", fmt.Errorf("ungültiger Datentyp %q", kind)
		}
		definition := "  " + column + " " + kind
		if column == key {
			definition += " PRIMARY KEY"
			foundKey = true
		}
		columns = append(columns, definition+" NOT NULL")
	}
	if !foundKey {
		return "", fmt.Errorf("Primärschlüssel %q fehlt", key)
	}
	return "CREATE TABLE " + name + " (\n" + strings.Join(columns, ",\n") + "\n) STRICT;", nil
}

// Theoriebeispiele enthalten vertrauenswürdiges Autoren-SQL. Ihre Ergebnisse
// entstehen beim Build, ohne Browser-Datenbanken oder Schülerantworten.
type sqlExample struct {
	Name   string
	SQL    string
	Source dataTable
	Result dataTable
}

func (table dataTable) Values() [][]any {
	values := make([][]any, 0, len(table.Rows))
	for _, row := range table.Rows {
		var record []any
		for _, column := range table.Columns {
			record = append(record, row[column])
		}
		values = append(values, record)
	}
	return values
}

func makeSQLExample(source dataTable, name, statement string) (sqlExample, error) {
	result, err := queryTable(source, name, statement)
	return sqlExample{Name: name, SQL: statement, Source: source, Result: result}, err
}

// Eine abgeschlossene Folge zeigt Tabellenanlage und Änderungen. Jede Folge
// hat ihre eigene temporäre Datenbank; kein Zugriff auf Unterrichtsdaten.
func makeSQLSequence(name string, statements ...string) ([]sqlExample, error) {
	db, err := sql.Open("sqlite", ":memory:")
	if err != nil {
		return nil, err
	}
	defer db.Close()
	db.SetMaxOpenConns(1)
	var frames []sqlExample
	for _, statement := range statements {
		query := "SELECT * FROM " + quoteIdentifier(name)
		if strings.HasPrefix(strings.ToUpper(strings.TrimSpace(statement)), "SELECT ") {
			query = statement
		} else if _, err := db.Exec(statement); err != nil {
			return nil, fmt.Errorf("SQL-Beispiel: %w", err)
		}
		result, err := expectedSQLResult(db, query)
		if err != nil {
			return nil, err
		}
		table := dataTable{Columns: result.Columns}
		for _, values := range result.Values {
			row := make(map[string]any)
			for i, value := range values {
				row[result.Columns[i]] = value
			}
			table.Rows = append(table.Rows, row)
		}
		frames = append(frames, sqlExample{Name: name, SQL: statement, Result: table})
	}
	return frames, nil
}

// Die Beispieldatensätze bleiben gemeinsam unter data/; die lesbare Anweisung
// wird daraus erzeugt und anschließend wie jedes andere Beispiel ausgeführt.
func insertSQL(table dataTable, name string) (string, error) {
	columns := make([]string, len(table.Columns))
	for i, column := range table.Columns {
		columns[i] = quoteIdentifier(column)
	}
	var records []string
	for _, row := range table.Rows {
		values := make([]string, len(table.Columns))
		for i, column := range table.Columns {
			value := row[column]
			if value == nil {
				values[i] = "NULL"
				continue
			}
			text := fmt.Sprint(value)
			if table.Types[column] == "INTEGER" {
				if _, err := strconv.ParseInt(text, 10, 64); err != nil {
					return "", err
				}
				values[i] = text
			} else {
				values[i] = "'" + strings.ReplaceAll(text, "'", "''") + "'"
			}
		}
		records = append(records, "  ("+strings.Join(values, ", ")+")")
	}
	if len(records) == 0 {
		return "", fmt.Errorf("INSERT-Beispiel benötigt mindestens einen Datensatz")
	}
	return "INSERT INTO " + quoteIdentifier(name) + "\n  (" + strings.Join(columns, ", ") + ")\nVALUES\n" + strings.Join(records, ",\n") + ";", nil
}

// STRICT ist hier eine Einstellung unserer Lernumgebung, kein Lerninhalt.
// Die Autorenanweisung bleibt unverändert und wird oben vollständig ausgeführt.
// Nur der bekannte abschließende Zusatz einer CREATE-TABLE-Anweisung entfällt
// in der Anzeige; dies ist kein Umschreiber für beliebige Schülereingaben.
func (example sqlExample) SQLForTeaching() string {
	statement := strings.TrimSpace(example.SQL)
	if strings.HasPrefix(statement, "CREATE TABLE ") && strings.HasSuffix(statement, ") STRICT;") {
		return strings.TrimSuffix(statement, " STRICT;") + ";"
	}
	return example.SQL
}
