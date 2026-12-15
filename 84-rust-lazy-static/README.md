# 84-rust-lazy-static — requests made by lazy statics on first use (React + axum)

A written fixture for veoagents (#480): its answers are in `expected.yaml`, written from the code.

| Code | When it runs | What the graph says |
| --- | --- | --- |
| `FLAGS: Lazy<String>` GETs `https://flags.example.com/v1/flags` | the first time `flags` reads it | `main.rs#static FLAGS` makes the request; `flags` calls it via lazy |
| `lazy_static! { static ref REGION = fetch_region() }` | the first time `current_region` reads it | `region.rs#static REGION` calls `fetch_region`; `current_region` calls it via lazy |
| `NAME: Lazy<Regex>` | the first time `health` reads it | no step, so no function and no call |
