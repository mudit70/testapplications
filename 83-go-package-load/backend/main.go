// Shop: a net/http API whose packages do work when they load.
package main

import (
	"encoding/json"
	"net/http"

	"example.com/shop/config"
	_ "example.com/shop/metrics"
)

func status(w http.ResponseWriter, r *http.Request) {
	// Reads what config fetched when it loaded: no request of its own.
	_ = json.NewEncoder(w).Encode(map[string]string{"flags": config.Flags})
}

func main() {
	http.HandleFunc("GET /api/status", status)
	_ = http.ListenAndServe(":8080", nil)
}
