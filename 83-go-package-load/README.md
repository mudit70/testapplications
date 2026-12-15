# 83-go-package-load — requests made when a Go package loads (React + net/http)

A written fixture for veoagents (#480): its answers are in `expected.yaml`, written from the code.

| Code | When it runs | What the graph says |
| --- | --- | --- |
| `config`: `var Flags = fetchFlags()`, which GETs `https://flags.example.com/v1/flags` | when the package loads, before `main` | `backend/config#<package>` calls `fetchFlags`; the main package's load calls it via import |
| `metrics`: `init()` POSTs `https://metrics.example.com/register` | when the package loads (`import _`) | `backend/metrics#<package>` calls `init`; the main package's load calls it via import |
| `main` | after its imports have loaded | `backend#<package>` calls `main` |
| the status action | reads `config.Flags` | no load-time step: the package loaded before the click |
