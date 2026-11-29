"""Flask HTTP API for the shop."""

from flask import Flask, request

import events
import tasks

app = Flask(__name__)


@app.route("/api/orders", methods=["POST"])
def place_order():
    order_id = request.get_json()["id"]
    tasks.charge.delay(order_id)
    tasks.send_receipt.apply_async(args=[order_id], countdown=60)
    events.order_placed(order_id)
    return {"placed": order_id}


@app.route("/api/audit", methods=["POST"])
def audit():
    events.audit(request.get_data(as_text=True))
    return {"ok": True}


@app.route("/api/reports", methods=["POST"])
def build_report():
    tasks.celery_app.send_task("reports.build", args=[request.get_json()["month"]])
    return {"queued": True}


if __name__ == "__main__":
    app.run(port=8000)
