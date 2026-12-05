package main

import (
	"log"
	"net/http"
)

func main() {
	adress := "127.0.0.1:8080"
	directory := http.Dir("web")
	handler := http.FileServer(directory)

	log.Printf("Vorschau: http://%s", adress)

	err := http.ListenAndServe(adress, handler)

	if err != nil {
		log.Fatal(err)
	}
}
