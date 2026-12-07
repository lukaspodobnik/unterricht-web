package generator

import (
	"regexp"
	"testing"
)

func TestAssetVersionsFollowContentChanges(t *testing.T) {
	root := exampleProject(t)
	buildLinks := func() map[string]string {
		t.Helper()
		if _, err := Build(root); err != nil {
			t.Fatal(err)
		}
		output := readTestFile(t, root, presentationOutput)
		links := make(map[string]string)
		for _, match := range regexp.MustCompile(`(?:href|src)="(\.{2}/){5}((?:css|js)/[^?" ]+)\?v=([a-f0-9]{12})"`).FindAllStringSubmatch(output, -1) {
			links[match[2]] = match[3]
		}
		for _, asset := range []string{"css/site.css", "css/presentation.css", "js/lesson-work.js", "js/presentation.js"} {
			if links[asset] == "" {
				t.Fatalf("Versionskennung oder relativer Pfad fehlt für %s", asset)
			}
		}
		return links
	}
	previous := buildLinks()
	for _, asset := range []string{"css/presentation.css", "js/lesson-work.js"} {
		filename := "web/" + asset
		writeTestFile(t, root, filename, readTestFile(t, root, filename)+"\n/* Änderung */\n")
		current := buildLinks()
		for name, version := range previous {
			if (version != current[name]) != (name == asset) {
				t.Errorf("Versionsänderung bei %s nach Änderung von %s unerwartet", name, asset)
			}
		}
		previous = current
	}
	for name, version := range buildLinks() {
		if previous[name] != version {
			t.Errorf("Versionskennung für %s ohne Änderung instabil", name)
		}
	}
}
