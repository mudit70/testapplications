"""A plugin that registers itself with the plugin registry when it is imported."""

import httpx

httpx.post("https://plugins.example.com/register", json={"name": "reports"})


def run() -> dict:
    return {"ran": True}
