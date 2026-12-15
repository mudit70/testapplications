// Package config fetches the feature flags once, when the package loads.
package config

import (
	"io"
	"net/http"
)

// Flags is fetched by the package's var initialiser, before main runs.
var Flags = fetchFlags()

// Region is a value the code states: no step.
var Region = "eu-west-1"

func fetchFlags() string {
	resp, err := http.Get("https://flags.example.com/v1/flags")
	if err != nil {
		return ""
	}
	defer resp.Body.Close()
	b, _ := io.ReadAll(resp.Body)
	return string(b)
}
