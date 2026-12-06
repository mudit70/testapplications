"""Settings fetched from the config service when the module is imported."""

import httpx

REMOTE = httpx.get("https://config.example.com/settings").json()
