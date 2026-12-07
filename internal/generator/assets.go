package generator

import (
	"crypto/sha256"
	"fmt"
	"os"
	"path"
	"path/filepath"
)

// Die Dateiversion ändert sich nur bei geändertem Inhalt. So verwenden frisch
// erzeugte HTML-Seiten keine alten CSS-/JS-Dateien aus dem Browsercache.
func assetVersions(webDir string) func(string) (string, error) {
	versions := make(map[string]string)
	return func(name string) (string, error) {
		if version, ok := versions[name]; ok {
			return version, nil
		}
		extension := path.Ext(name)
		if extension != ".css" && extension != ".js" {
			return "", fmt.Errorf("Dateiversion nur für CSS oder JavaScript: %q", name)
		}
		if err := checkAsset(webDir, name, extension); err != nil {
			return "", err
		}
		content, err := os.ReadFile(filepath.Join(webDir, filepath.FromSlash(name)))
		if err != nil {
			return "", err
		}
		sum := sha256.Sum256(content)
		version := fmt.Sprintf("%s?v=%x", name, sum[:6])
		versions[name] = version
		return version, nil
	}
}
