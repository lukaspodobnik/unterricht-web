// Das Kommando wird vom Projektverzeichnis aus mit go run ./cmd/build gestartet.
package main

import (
	"fmt"
	"log"

	"github.com/lukaspodobnik/unterricht-web/internal/generator"
)

func main() {
	log.SetFlags(0)
	log.SetPrefix("build: ")

	files, err := generator.Build(".")
	if err != nil {
		log.Fatal(err)
	}
	for _, file := range files {
		fmt.Println(file)
	}
	fmt.Printf("%d Unterrichtseinheit(en) erzeugt.\n", len(files))
}
