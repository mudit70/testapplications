# 78-go-websocket — WebSocket dials as requests (React + net/http + gorilla/websocket)

A written fixture for veoagents (#358): its answers are in `expected.yaml`, written from the code.
A WebSocket client's dial is a GET to its URL, which upgrades it, so it is a request like any
other: to an outside host, or to the route of the code that serves it.

| UI action | Requests | WebSocket |
| --- | --- | --- |
| Relay | POST /api/relay | dials wss://stream.example.com/ticks (outside) |
| Mirror | POST /api/mirror | dials ws://localhost:8090/ws/prices, served by GET /ws/prices |
