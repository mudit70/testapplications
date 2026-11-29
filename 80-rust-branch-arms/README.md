# 80-rust-branch-arms — a Rust handler's ways on local state (React + axum)

A written fixture for veoagents (#468): its answers are in `expected.yaml`, written from the code.
The Rust counterpart of 65-ts-branch-arms. `backend/src/main.rs`'s `signin` takes one of several
ways:

| Way | Steps |
| --- | --- |
| account check fails (`?` returns early) | none |
| known user (`match` arm `Some(user)`) | POST https://identity.example.com/sessions |
| `None` | create_user |
| a plan given (`if let Some(plan)`) | grant |
| every way that gets that far | check_account (before), portal_login (after) |
