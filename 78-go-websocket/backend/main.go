// Feeds: a net/http API that relays price ticks over WebSockets (gorilla/websocket). It serves
// its own feed at GET /ws/prices, relays an outside feed (wss://stream.example.com/ticks), and
// mirrors its own feed by dialling it on localhost.
package main

import (
	"context"
	"net/http"

	"github.com/gorilla/websocket"
)

var upgrader = websocket.Upgrader{}

// prices serves the price feed: the request upgrades to a WebSocket.
func prices(w http.ResponseWriter, r *http.Request) {
	conn, err := upgrader.Upgrade(w, r, nil)
	if err != nil {
		return
	}
	defer conn.Close()
	_ = conn.WriteMessage(websocket.TextMessage, []byte(`{"price":1}`))
}

// relay dials the outside ticker and reads one tick.
func relay(w http.ResponseWriter, r *http.Request) {
	conn, _, err := websocket.DefaultDialer.Dial("wss://stream.example.com/ticks", nil)
	if err != nil {
		http.Error(w, "ticker down", http.StatusBadGateway)
		return
	}
	defer conn.Close()
	_, _, _ = conn.ReadMessage()
	w.WriteHeader(http.StatusAccepted)
}

// mirror dials this service's own price feed.
func mirror(w http.ResponseWriter, r *http.Request) {
	dialer := websocket.Dialer{}
	conn, _, err := dialer.DialContext(context.Background(), "ws://localhost:8090/ws/prices", nil)
	if err != nil {
		http.Error(w, "feed down", http.StatusBadGateway)
		return
	}
	defer conn.Close()
	w.WriteHeader(http.StatusAccepted)
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /ws/prices", prices)
	mux.HandleFunc("POST /api/relay", relay)
	mux.HandleFunc("POST /api/mirror", mirror)
	_ = http.ListenAndServe(":8090", mux)
}
