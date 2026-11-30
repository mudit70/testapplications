"""Flask HTTP API: settings load when the app starts; the plugin loads on first use."""

from flask import Flask

import settings

app = Flask(__name__)


@app.route("/api/status")
def status():
    return {"ok": True, "remote": settings.REMOTE}


@app.route("/api/plugins/run", methods=["POST"])
def run_plugin():
    # Imported here: the request that loads it runs the plugin's registration.
    import plugin

    return plugin.run()


if __name__ == "__main__":
    app.run(port=8000)
