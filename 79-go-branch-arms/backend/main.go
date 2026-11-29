// Sign-in: a net/http handler that takes one of several ways on local state (veoagents #468).
package main

import (
	"net/http"
	"strings"
)

// signin looks the user up; a failed lookup reports and returns early (the error path). A user
// the service knows signs in with the identity service; else the user is created. The plan
// grants pro or free. The portal session is made on every way that gets this far.
func signin(w http.ResponseWriter, r *http.Request) {
	email := r.FormValue("email")
	user, err := findUser(email)
	if err != nil {
		reportFailure(email)
		http.Error(w, "lookup failed", http.StatusBadGateway)
		return
	}
	if user != "" {
		_, _ = http.Post("https://identity.example.com/sessions", "application/json", strings.NewReader(user))
	} else {
		createUser(email)
	}
	switch r.FormValue("plan") {
	case "pro":
		grantPro(email)
	default:
		grantFree(email)
	}
	portalLogin(email)
	w.WriteHeader(http.StatusOK)
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("POST /api/signin", signin)
	_ = http.ListenAndServe(":8080", mux)
}
