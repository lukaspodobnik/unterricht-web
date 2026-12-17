package generator

import (
	"strings"
	"testing"
)

func TestModelCardsKeepNotationAndInteractionBindings(t *testing.T) {
	root := exampleProject(t)
	for _, source := range []string{
		"content/informatik/09/theorie/modellieren.html",
		"content/informatik/09/theorie/umsetzen.html",
		"content/informatik/10/theorie/klassen-objekte.html",
	} {
		writeTestFile(t, root, source, readTestFile(t, "../..", source))
	}
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	database := readTestFile(t, root, "web/informatik/09/theorie/modellieren/index.html")
	oop := readTestFile(t, root, "web/informatik/10/theorie/klassen-objekte/index.html")
	for _, output := range []string{database, oop} {
		if !strings.Contains(output, "css/model-cards.css?v=") {
			t.Fatal("Gemeinsame Kartengestaltung fehlt")
		}
	}
	for _, binding := range []string{`data-object-card="0"`, `data-object-card="1" hidden`, `data-object-property="Titel"`, `data-model-class`, `data-class-attribute`, `data-model-object-value`} {
		if !strings.Contains(database, binding) {
			t.Errorf("Datenbankkarte verliert %s", binding)
		}
	}
	if strings.Count(database, `model-card--class model-card--database`) != 2 || strings.Contains(database, `model-card--oop`) {
		t.Error("Datenbank-Klassennotation fehlt oder wird durch OOP ersetzt")
	}
	for _, part := range []string{`helligkeit: int`, `heller(schritt: int): void`, `gibHelligkeit(): int`, `links : Scheinwerfer`, `helligkeit = 20`, `data-trace-present="links.helligkeit" hidden`, `data-trace-value="rechts.helligkeit"`} {
		if !strings.Contains(oop, part) {
			t.Errorf("OOP-Karte verliert %s", part)
		}
	}
	if strings.Count(oop, `model-card--object model-card--oop`) != 4 {
		t.Error("Statische und veränderliche Objekte verwenden nicht dieselbe Vorlage")
	}
}

func TestCardArgumentsAreEscapedAndOptionalMethodsCanBeOmitted(t *testing.T) {
	root := exampleProject(t)
	source := readTestFile(t, root, theorySource) + `
{{ template "components/oop-class-card" (dict "Name" "Alice & <Bob>" "Attributes" (list "wert: int")) }}
{{ template "components/oop-object-card" (dict "Name" "alice" "Class" "Beispiel" "Attributes" (list (dict "Name" "wert" "Value" "<script>alert(1)</script>"))) }}
`
	writeTestFile(t, root, theorySource, source)
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	output := readTestFile(t, root, theoryOutput)
	if !strings.Contains(output, `Alice &amp; &lt;Bob&gt;`) || !strings.Contains(output, `&lt;script&gt;alert(1)&lt;/script&gt;`) || strings.Contains(output, `<script>alert(1)</script>`) {
		t.Fatal("Kartenargumente werden nicht als Text maskiert")
	}
}

func TestTemplateDictRejectsInvalidArguments(t *testing.T) {
	for _, args := range [][]any{{"Name"}, {1, "Wert"}, {"", "Wert"}, {"Name", "Alice", "Name", "Bob"}} {
		if _, err := templateDict(args...); err == nil {
			t.Errorf("Ungültige Bausteinargumente akzeptiert: %v", args)
		}
	}
}

func TestOOPClassCardRevealStepsAreOptional(t *testing.T) {
	root := exampleProject(t)
	source := readTestFile(t, root, theorySource) + `
{{ template "components/oop-class-card" (dict "Name" "A" "Attributes" (list "wert: int") "Methods" (list "lesen(): int")) }}
{{ template "components/oop-class-card" (dict "Name" "B" "NameStep" 1 "AttributesStep" 2 "MethodsStep" 3 "Attributes" (list "wert: int") "Methods" (list "lesen(): int")) }}
`
	writeTestFile(t, root, theorySource, source)
	if _, err := Build(root); err != nil {
		t.Fatal(err)
	}
	output := readTestFile(t, root, theoryOutput)
	for _, fragment := range []string{
		`class="model-card-title">A</div>`,
		`class="model-card-section"><code>wert: int</code>`,
		`class="model-card-section"><code>lesen(): int</code>`,
		`class="model-card-title" data-reveal="1">B</div>`,
		`class="model-card-section" data-reveal="2"><code>wert: int</code>`,
		`class="model-card-section" data-reveal="3"><code>lesen(): int</code>`,
	} {
		if !strings.Contains(output, fragment) {
			t.Errorf("Unerwartete Einblendung der Klassenkarte, vermisse %s", fragment)
		}
	}
}
