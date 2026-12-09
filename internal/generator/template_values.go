package generator

import "fmt"

// templateDict bündelt benannte Argumente für gemeinsame HTML-Bausteine.
// Werte bleiben normale Daten und werden von html/template maskiert.
func templateDict(pairs ...any) (map[string]any, error) {
	if len(pairs)%2 != 0 {
		return nil, fmt.Errorf("dict erwartet Schlüssel-Wert-Paare")
	}
	result := make(map[string]any, len(pairs)/2)
	for i := 0; i < len(pairs); i += 2 {
		key, ok := pairs[i].(string)
		if !ok || key == "" {
			return nil, fmt.Errorf("dict erwartet nichtleere Zeichenketten als Schlüssel")
		}
		if _, exists := result[key]; exists {
			return nil, fmt.Errorf("dict: doppelter Schlüssel %q", key)
		}
		result[key] = pairs[i+1]
	}
	return result, nil
}

func templateList(values ...any) []any { return values }
