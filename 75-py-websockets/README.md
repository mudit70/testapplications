# 75-py-websockets — a websockets server and its clients (Python)

A written fixture for veoagents (#358): its answers are in `expected.yaml`, written from the code.

| Code | What it is |
| --- | --- |
| `serve(prices, "localhost", FEED_PORT)` | the endpoint GET /{*} on port 9100, handled by `prices` |
| `websockets.connect("ws://localhost:9100/prices/btc")` | a GET linked to that server by its port |
| `websockets.connect("wss://stream.exchange.example/ws/btcusdt")` | a GET to an outside host |
