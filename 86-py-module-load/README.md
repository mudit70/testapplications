# 86-py-module-load — requests made when a module loads (React + Flask)

A written fixture for veoagents (#480): its answers are in `expected.yaml`, written from the code.

| Code | When it runs | What the graph says |
| --- | --- | --- |
| `settings.py`: `httpx.get("https://config.example.com/settings")` at its top level | when app.py imports it, at startup | `settings.py#<module>` makes the request; `app.py#<module>` calls it via import |
| `plugin.py`: `httpx.post("https://plugins.example.com/register")` at its top level | when `run_plugin` first runs `import plugin` | `run_plugin` calls `plugin.py#<module>` via import, so the run plugin flow reaches it |
| the status action | reads `settings.REMOTE` | no load-time step: the module loaded before the click |
