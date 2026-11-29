"""Sign-in: a Flask handler that takes one of several ways on local state (veoagents #468)."""

import httpx
from flask import Flask, request

from identity import create_user, find_user, grant_free, grant_pro, portal_login, report_failure

app = Flask(__name__)


@app.route("/api/signin", methods=["POST"])
def signin():
    """
    Looks the user up; a failed lookup reports and returns early (the except way). A user the
    service knows signs in with the identity service; else the user is created. The plan grants
    pro or free. The portal session is made on every way that gets this far.
    """
    email = request.form["email"]
    try:
        user = find_user(email)
    except LookupError:
        report_failure(email)
        return {"error": "lookup failed"}, 502
    if user:
        httpx.post("https://identity.example.com/sessions", content=user)
    else:
        create_user(email)
    match request.form.get("plan"):
        case "pro":
            grant_pro(email)
        case _:
            grant_free(email)
    portal_login(email)
    return {"ok": True}


if __name__ == "__main__":
    app.run(port=8080)
