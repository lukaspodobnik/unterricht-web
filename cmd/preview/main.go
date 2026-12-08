package main

import (
	"flag"
	"log"
	"net/http"
	"strconv"
)

func main() {
	port := flag.Int("port", 8080, "Port der lokalen Vorschau")
	flag.Parse()
	if *port < 1 || *port > 65535 {
		log.Fatal("Der Port muss zwischen 1 und 65535 liegen.")
	}
	address := "127.0.0.1:" + strconv.Itoa(*port)
	directory := http.Dir("web")
	handler := http.FileServer(directory)

	log.Printf("Vorschau: http://%s", address)

	err := http.ListenAndServe(address, handler)

	if err != nil {
		log.Fatal(err)
	}
}
