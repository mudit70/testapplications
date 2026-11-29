# 77-py-branch-arms — a Python handler's ways on local state (React + Flask)

A written fixture for veoagents (#468): its answers are in `expected.yaml`, written from the code.
The Python counterpart of 65-ts-branch-arms and 79-go-branch-arms. `backend/app.py`'s `signin`
takes one of several ways:

| Way | Steps |
| --- | --- |
| lookup failed (`except LookupError`, returns early) | report_failure |
| known user (`if user`) | POST https://identity.example.com/sessions |
| else | create_user |
| plan is "pro" (`match` / `case "pro"`) | grant_pro |
| `case _` | grant_free |
| every way that gets that far | find_user (in the try body), portal_login (after) |
