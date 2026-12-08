package generator

import (
	"database/sql"
	"fmt"
	"strconv"
	"strings"
)

// Theoriebeispiele enthalten vertrauenswürdiges Autoren-SQL. Ihre Ergebnisse
// entstehen beim Build, ohne Browser-Datenbanken oder Schülerantworten.
type sqlExample struct {
	Name   string
	SQL    string
	Source dataTable
	Result dataTable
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
