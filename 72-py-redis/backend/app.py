"""Flask HTTP API for the drafts app."""

from datetime import date

from flask import Flask, request

import store

app = Flask(__name__)
drafts = store.DraftStore()


@app.route("/api/drafts/<draft_id>", methods=["PUT"])
def save_draft(draft_id):
    drafts.save(draft_id, request.get_data())
    return {"saved": draft_id}


@app.route("/api/drafts/<draft_id>")
def load_draft(draft_id):
    body = drafts.load(draft_id)
    store.count_view(date.today().isoformat())
    return {"body": body.decode() if body else None}


@app.route("/api/drafts/<draft_id>", methods=["DELETE"])
def discard_draft(draft_id):
    drafts.discard(draft_id)
    return {"discarded": draft_id}


@app.route("/api/stats")
def stats():
    return store.stats(date.today().isoformat())


@app.route("/api/cache/<key>")
def peek(key):
    return {"value": store.peek(key)}


if __name__ == "__main__":
    app.run(port=8000)
