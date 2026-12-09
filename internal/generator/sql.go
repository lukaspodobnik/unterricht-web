package generator

import (
	"crypto/sha256"
	"database/sql"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"slices"
	"strconv"
	"strings"

	_ "modernc.org/sqlite"
)

// Aufgaben und Musterlösungen kommen aus den Autorenquellen. Die Lösung wird
// aufklappbar angezeigt; für die Prüfung werden ihre Ergebnisse bereitgestellt.
type sqlTask struct {
	ID          string    `yaml:"id"`
	Title       string    `yaml:"title"`
	Table       string    `yaml:"table"`
	Prompt      string    `yaml:"prompt"`
	Note        string    `yaml:"note"`
	Solution    string    `yaml:"solution"`
	Requires    []string  `yaml:"requires"`
	Ordered     bool      `yaml:"ordered"`
	Number      int       `yaml:"number"`
	PreviewRows int       `yaml:"preview_rows"`
	Source      dataTable `yaml:"-"`
	Preview     dataTable `yaml:"-"`
}
type sqlGroup struct {
	Title      string    `yaml:"title"`
	Difficulty string    `yaml:"difficulty"`
	Tasks      []sqlTask `yaml:"tasks"`
}
type sqlExercises struct {
	PracticeCount int        `yaml:"-"`
	Guided        []sqlTask  `yaml:"guided"`
	Groups        []sqlGroup `yaml:"groups"`
	DatabaseURL   string     `yaml:"-"`
	ChecksURL     string     `yaml:"-"`
	WorkerURL     string     `yaml:"-"`
	DatabaseKey   string     `yaml:"-"`
	ChecksKey     string     `yaml:"-"`
}

type sqlLevel struct {
	ID     string
	Title  string
	Groups []sqlGroup
}

func (exercises *sqlExercises) Levels() []sqlLevel {
	var result []sqlLevel
	for _, level := range []sqlLevel{{ID: "basis", Title: "Basis"}, {ID: "standard", Title: "Standard"}, {ID: "vertiefung", Title: "Vertiefung"}} {
		for _, group := range exercises.Groups {
			if group.Difficulty == level.ID || (group.Difficulty == "" && level.ID == "standard") {
				level.Groups = append(level.Groups, group)
			}
		}
		if len(level.Groups) > 0 {
			result = append(result, level)
		}
	}
	return result
}

type sqlResult struct {
	Columns []string `json:"columns"`
	Values  [][]any  `json:"values"`
	Ordered bool     `json:"ordered,omitempty"`
}

func (task sqlTask) PrintPrompt() string {
	return strings.TrimPrefix(task.Prompt, "Gib eine SQL-Abfrage an, die ")
}

// Unterricht und Präsentation verwenden dieselbe Musterlösung. Die Folie
// kann ihre Zeilen mit der vorhandenen Schrittsteuerung nacheinander zeigen.
type sqlSolutionStep struct {
	Step int
	Text string
}

func (task sqlTask) SolutionSteps() []sqlSolutionStep {
	var steps []sqlSolutionStep
	for i, line := range strings.Split(strings.TrimSpace(task.Solution), "\n") {
		steps = append(steps, sqlSolutionStep{i + 1, line})
	}
	return steps
}

func (exercises *sqlExercises) allTasks() []sqlTask {
	if exercises == nil {
		return nil
	}
	tasks := append([]sqlTask(nil), exercises.Guided...)
	for _, group := range exercises.Groups {
		tasks = append(tasks, group.Tasks...)
	}
	return tasks
}

func (exercises *sqlExercises) Task(id string) (sqlTask, error) {
	for _, task := range exercises.allTasks() {
		if task.ID == id {
			return task, nil
		}
	}
	return sqlTask{}, fmt.Errorf("unbekannte SQL-Aufgabe %q", id)
}

// Aus einem sichtbaren Tabellenausschnitt wird das passende Beispielergebnis
// berechnet. Ausschließlich vertrauenswürdige Autorenabfragen laufen beim Build.
func queryTable(source dataTable, name, query string) (dataTable, error) {
	db, err := sql.Open("sqlite", ":memory:")
	if err != nil {
		return dataTable{}, err
	}
	defer db.Close()
	db.SetMaxOpenConns(1)
	if err := fillSQLDatabase(db, map[string]dataTable{name: source}); err != nil {
		return dataTable{}, err
	}
	if _, err := db.Exec("PRAGMA query_only=ON"); err != nil {
		return dataTable{}, err
	}
	result, err := expectedSQLResult(db, query)
	if err != nil {
		return dataTable{}, err
	}
	table := dataTable{Columns: result.Columns}
	for _, values := range result.Values {
		row := make(map[string]any)
		for i, value := range values {
			if value == nil {
				row[result.Columns[i]] = nil
			} else {
				row[result.Columns[i]] = fmt.Sprint(value)
			}
		}
		table.Rows = append(table.Rows, row)
	}
	return table, nil
}

func prepareSQL(root string, doc *document) ([]outputFile, error) {
	if doc.Metadata.SQLExercises == "" {
		return nil, nil
	}
	if doc.Metadata.Type != "lesson" || len(doc.Data) == 0 {
		return nil, fmt.Errorf("%s: SQL-Aufgaben benötigen eine Unterrichtsseite mit data", doc.Source)
	}
	filename := doc.Metadata.SQLExercises
	if err := checkAsset(filepath.Join(root, "data"), filename, ".yaml"); err != nil {
		return nil, err
	}
	raw, err := os.ReadFile(filepath.Join(root, "data", filename))
	if err != nil {
		return nil, err
	}
	var exercises sqlExercises
	if err := decodeYAML(raw, &exercises); err != nil {
		return nil, fmt.Errorf("%s: %w", filename, err)
	}
	seen := make(map[string]bool)
	if len(exercises.Groups) == 0 {
		return nil, fmt.Errorf("%s: SQL-Aufgabengruppen fehlen", filename)
	}
	var tasks []*sqlTask
	for i := range exercises.Guided {
		tasks = append(tasks, &exercises.Guided[i])
	}
	for _, group := range exercises.Groups {
		if group.Title == "" || len(group.Tasks) == 0 {
			return nil, fmt.Errorf("%s: leere Aufgabengruppe", filename)
		}
		if !slices.Contains([]string{"", "basis", "standard", "vertiefung"}, group.Difficulty) {
			return nil, fmt.Errorf("%s: unbekannte Schwierigkeitsstufe %q", filename, group.Difficulty)
		}
	}
	// In derselben Reihenfolge nummerieren, in der die Übungsseite die Gruppen zeigt.
	for _, level := range exercises.Levels() {
		for _, group := range level.Groups {
			for i := range group.Tasks {
				task := &group.Tasks[i]
				exercises.PracticeCount++
				task.Number = exercises.PracticeCount
				tasks = append(tasks, task)
			}
		}
	}
	for _, task := range tasks {
		source, exists := doc.Data[task.Table]
		if !idPattern.MatchString(task.ID) || seen[task.ID] || task.Title == "" || task.Prompt == "" || !exists || task.Number < 1 || task.PreviewRows < 0 {
			return nil, fmt.Errorf("%s: ungültige oder doppelte SQL-Aufgabe %q", filename, task.ID)
		}
		if !strings.HasPrefix(strings.ToUpper(strings.TrimSpace(task.Solution)), "SELECT ") {
			return nil, fmt.Errorf("%s: Musterlösung für %s muss eine SELECT-Abfrage sein", filename, task.ID)
		}
		for _, requirement := range task.Requires {
			if !slices.Contains([]string{"NOT", "AND", "OR", "*", "(", "LIKE", "DISTINCT", "ORDER", "BY", "AS", "IS", "NULL", "COUNT", "SUM", "AVG", "MIN", "MAX"}, requirement) {
				return nil, fmt.Errorf("%s: unbekannte SQL-Anforderung %q", filename, requirement)
			}
		}
		seen[task.ID] = true
		task.Source = source
		task.Preview = source
		rows := task.PreviewRows
		if rows == 0 {
			rows = 3
		}
		task.Preview.Rows = source.Rows[:min(rows, len(source.Rows))]
	}
	temporary, err := os.MkdirTemp("", "unterricht-sql-*")
	if err != nil {
		return nil, err
	}
	defer os.RemoveAll(temporary)
	databasePath := filepath.Join(temporary, "exercise.sqlite")
	db, err := sql.Open("sqlite", databasePath)
	if err != nil {
		return nil, err
	}
	defer db.Close()
	db.SetMaxOpenConns(1)
	if err := fillSQLDatabase(db, doc.Data); err != nil {
		return nil, err
	}
	if _, err := db.Exec("PRAGMA query_only=ON"); err != nil {
		return nil, err
	}
	checks := make(map[string]sqlResult)
	for _, task := range exercises.allTasks() {
		result, err := expectedSQLResult(db, task.Solution)
		if err != nil {
			return nil, fmt.Errorf("%s, Aufgabe %s: %w", filename, task.ID, err)
		}
		if len(result.Values) == 0 {
			return nil, fmt.Errorf("%s: Musterlösung für %s liefert keine Datensätze", filename, task.ID)
		}
		result.Ordered = task.Ordered
		checks[task.ID] = result
	}
	if err := db.Close(); err != nil {
		return nil, err
	}
	database, err := os.ReadFile(databasePath)
	if err != nil {
		return nil, err
	}
	checkData, err := json.Marshal(checks)
	if err != nil {
		return nil, err
	}
	webDir := filepath.Join(root, "web")
	rootURL, err := relativeDirectoryURL(doc.OutputDir, ".")
	if err != nil {
		return nil, err
	}
	databaseName := "data/" + doc.Metadata.ID + ".sqlite"
	checksName := "data/" + doc.Metadata.ID + "-sql.json"
	exercises.DatabaseURL = rootURL + versionedBytes(databaseName, database)
	exercises.ChecksURL = rootURL + versionedBytes(checksName, checkData)
	exercises.DatabaseKey = exercises.DatabaseURL
	exercises.ChecksKey = exercises.ChecksURL
	workerURL, err := assetVersions(webDir)("js/sql-worker.js")
	if err != nil {
		return nil, err
	}
	exercises.WorkerURL = rootURL + workerURL
	for name, extension := range map[string]string{"vendor/sql.js-1.17.0/sql-wasm.js": ".js", "vendor/sql.js-1.17.0/sql-wasm.wasm": ".wasm"} {
		if err := checkAsset(webDir, name, extension); err != nil {
			return nil, err
		}
	}
	doc.SQL = &exercises
	return []outputFile{
		{Filename: filepath.Join(webDir, filepath.FromSlash(databaseName)), Data: database},
		{Filename: filepath.Join(webDir, filepath.FromSlash(checksName)), Data: checkData},
	}, nil
}

func versionedBytes(name string, data []byte) string {
	hash := sha256.Sum256(data)
	return fmt.Sprintf("%s?v=%x", name, hash[:6])
}
func quoteIdentifier(name string) string { return `"` + strings.ReplaceAll(name, `"`, `""`) + `"` }

// Explizite Typen verhindern lexikographische Zahlenvergleiche. Sortierte
// Tabellen und feste Einfügereihenfolgen ergeben reproduzierbare Dateien.
func fillSQLDatabase(db *sql.DB, tables map[string]dataTable) error {
	names := make([]string, 0, len(tables))
	for name := range tables {
		names = append(names, name)
	}
	slices.Sort(names)
	tx, err := db.Begin()
	if err != nil {
		return err
	}
	defer tx.Rollback()
	for _, name := range names {
		table := tables[name]
		columns := make([]string, len(table.Columns))
		placeholders := make([]string, len(table.Columns))
		for i, column := range table.Columns {
			kind := table.Types[column]
			if kind == "" {
				kind = "TEXT"
			}
			constraint := " NOT NULL"
			for _, row := range table.Rows {
				if row[column] == nil {
					constraint = ""
					break
				}
			}
			columns[i] = quoteIdentifier(column) + " " + kind + constraint
			placeholders[i] = "?"
		}
		if _, err = tx.Exec("CREATE TABLE " + quoteIdentifier(name) + " (" + strings.Join(columns, ",") + ") STRICT"); err != nil {
			return err
		}
		insert, err := tx.Prepare("INSERT INTO " + quoteIdentifier(name) + " VALUES (" + strings.Join(placeholders, ",") + ")")
		if err != nil {
			return err
		}
		for rowIndex, row := range table.Rows {
			values := make([]any, len(table.Columns))
			for i, column := range table.Columns {
				values[i] = row[column]
				if table.Types[column] == "INTEGER" && row[column] != nil {
					number, err := strconv.ParseInt(fmt.Sprint(row[column]), 10, 64)
					if err != nil {
						insert.Close()
						return fmt.Errorf("%s, Zeile %d, %s: ganze Zahl erwartet", name, rowIndex+1, column)
					}
					values[i] = number
				}
			}
			if _, err = insert.Exec(values...); err != nil {
				insert.Close()
				return err
			}
		}
		if err := insert.Close(); err != nil {
			return err
		}
	}
	return tx.Commit()
}
func expectedSQLResult(db *sql.DB, query string) (sqlResult, error) {
	rows, err := db.Query(query)
	if err != nil {
		return sqlResult{}, err
	}
	defer rows.Close()
	columns, err := rows.Columns()
	if err != nil {
		return sqlResult{}, err
	}
	result := sqlResult{Columns: columns, Values: make([][]any, 0)}
	for rows.Next() {
		values := make([]any, len(columns))
		targets := make([]any, len(columns))
		for i := range values {
			targets[i] = &values[i]
		}
		if err := rows.Scan(targets...); err != nil {
			return result, err
		}
		result.Values = append(result.Values, values)
	}
	return result, rows.Err()
}
