"""Flask HTTP API for documents."""

from flask import Flask, request

import storage

app = Flask(__name__)


@app.route("/api/documents/<name>", methods=["PUT"])
def upload(name):
    body = request.get_data()
    storage.put_document(name, body)
    storage.archive_document(name, body)
    return {"stored": name}


@app.route("/api/documents/<name>")
def download(name):
    return storage.get_document(name)


if __name__ == "__main__":
    app.run(port=8000)
