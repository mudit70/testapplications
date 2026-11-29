package main

import (
	"net/http"
	"strings"
)

func findUser(email string) (string, error) { return email, nil }

func reportFailure(email string) {}

func createUser(email string) {}

func grantPro(email string) {}

func grantFree(email string) {}

// portalLogin makes the old portal's session.
func portalLogin(email string) {
	_, _ = http.Post("https://portal.example.com/login", "text/plain", strings.NewReader(email))
}
