// Flags: an axum API whose lazy statics fetch what they hold the first time they are read.
use axum::{routing::get, Router};
use once_cell::sync::Lazy;

mod region;

// Fetched the first time a request reads it, not when the server starts.
static FLAGS: Lazy<String> = Lazy::new(|| {
    reqwest::blocking::get("https://flags.example.com/v1/flags")
        .and_then(|r| r.text())
        .unwrap_or_default()
});

// A compiled pattern: no step.
static NAME: Lazy<regex::Regex> = Lazy::new(|| regex::Regex::new("^[a-z]+$").unwrap());

async fn flags() -> String {
    FLAGS.clone()
}

async fn current_region() -> String {
    region::REGION.clone()
}

async fn health() -> &'static str {
    if NAME.is_match("ok") {
        "ok"
    } else {
        "unexpected"
    }
}

#[tokio::main]
async fn main() {
    let app = Router::new()
        .route("/api/flags", get(flags))
        .route("/api/region", get(current_region))
        .route("/api/health", get(health));
    let listener = tokio::net::TcpListener::bind("0.0.0.0:8080").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
