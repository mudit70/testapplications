// Package metrics registers this service with the metrics collector when it loads.
package metrics

import "net/http"

func init() {
	resp, err := http.Post("https://metrics.example.com/register", "text/plain", nil)
	if err == nil {
		resp.Body.Close()
	}
}
