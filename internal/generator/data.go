package generator

import (
	"bytes"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"slices"
	"strings"
)

// Tabellen sind Autorenmaterial, unabhängig von HTML und Schülerantworten.
// Die Spaltenliste legt die Reihenfolge fest; Quellen enthalten Zeichenketten
// oder JSON-null. Fehlende Werte bleiben von leerem Text und 0 unterscheidbar.
type dataTable struct {
	Columns []string          `json:"columns"`
	Rows    []map[string]any  `json:"rows"`
	Types   map[string]string `json:"types,omitempty"` // Ohne Angabe: TEXT; Zahlen explizit als INTEGER.
}

func readData(dataDir, filename string) (map[string]dataTable, error) {
	if err := checkAsset(dataDir, filename, ".json"); err != nil {
		return nil, err
	}
	source, err := os.ReadFile(filepath.Join(dataDir, filepath.FromSlash(filename)))
	if err != nil {
		return nil, err
	}
	var tables map[string]dataTable
	decoder := json.NewDecoder(bytes.NewReader(source))
	decoder.DisallowUnknownFields()
	if err := decoder.Decode(&tables); err != nil {
		return nil, fmt.Errorf("%s: %w", filename, err)
	}
	var extra any
	if err := decoder.Decode(&extra); !errors.Is(err, io.EOF) {
		return nil, fmt.Errorf("%s: genau ein JSON-Dokument wird erwartet", filename)
	}
	if len(tables) == 0 {
		return nil, fmt.Errorf("%s: keine Tabellen enthalten", filename)
	}
	names := make([]string, 0, len(tables))
	for name := range tables {
		names = append(names, name)
	}
	slices.Sort(names)
	for _, name := range names {
		table := tables[name]
		if strings.TrimSpace(name) == "" || len(table.Columns) == 0 {
			return nil, fmt.Errorf("%s: Tabellenname und Spalten erforderlich", filename)
		}
		seen := make(map[string]bool)
		for _, column := range table.Columns {
			if strings.TrimSpace(column) == "" || seen[column] {
				return nil, fmt.Errorf("%s, %s: leere oder doppelte Spalte %q", filename, name, column)
			}
			seen[column] = true
		}
		for i, row := range table.Rows {
			if len(row) != len(table.Columns) {
				return nil, fmt.Errorf("%s, %s, Zeile %d: Werte passen nicht zu den Spalten", filename, name, i+1)
			}
			for _, column := range table.Columns {
				value, ok := row[column]
				if !ok {
					return nil, fmt.Errorf("%s, %s, Zeile %d: Spalte %q fehlt", filename, name, i+1, column)
				}
				if value != nil {
					if _, ok := value.(string); !ok {
						return nil, fmt.Errorf("%s, %s, Zeile %d: Text oder null für %q erwartet", filename, name, i+1, column)
					}
				}
			}
		}
		for column, kind := range table.Types {
			if !seen[column] || (kind != "TEXT" && kind != "INTEGER") {
				return nil, fmt.Errorf("%s, %s: ungültiger SQL-Typ für Spalte %q", filename, name, column)
			}
		}
	}
	return tables, nil
}

// tableExcerpt stellt einen Ausschnitt für HTML-Bausteine bereit. Eine leere
// Spaltenliste bzw. limit=0 bedeutet: alle Spalten bzw. alle Zeilen verwenden.
// Dies führt keine SQL-Abfrage aus und verändert die Ausgangsdaten nicht.
func tableExcerpt(table dataTable, columns string, limit int) (dataTable, error) {
	if columns != "" {
		selected := strings.Split(columns, ",")
		for i, column := range selected {
			selected[i] = strings.TrimSpace(column)
			if !slices.Contains(table.Columns, selected[i]) {
				return dataTable{}, fmt.Errorf("unbekannte Tabellenspalte %q", selected[i])
			}
		}
		table.Columns = selected
	}
	if limit < 0 || limit > len(table.Rows) {
		return dataTable{}, fmt.Errorf("Tabellenausschnitt mit %d Zeilen bei %d Datensätzen ungültig", limit, len(table.Rows))
	}
	if limit > 0 {
		table.Rows = table.Rows[:limit]
	}
	return table, nil
}
