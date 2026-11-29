// Sign-in: an axum handler that takes one of several ways on local state (veoagents #468).
use axum::{routing::post, Json, Router};
use serde::Deserialize;

mod identity;

#[derive(Deserialize)]
struct SignIn {
    email: String,
    plan: Option<String>,
}

// signin checks the account (? returns early on its error); a user the service knows signs in
// with the identity service, else the user is created; a plan given grants it. The portal
// session is made on every way that gets this far.
async fn signin(Json(body): Json<SignIn>) -> Result<&'static str, String> {
    identity::check_account(&body.email)?;
    match identity::find_user(&body.email) {
        Some(user) => {
            let _ = reqwest::Client::new()
                .post("https://identity.example.com/sessions")
                .body(user)
                .send()
                .await;
        }
        None => identity::create_user(&body.email),
    }
    if let Some(plan) = body.plan {
        identity::grant(&plan);
    }
    identity::portal_login(&body.email).await;
    Ok("ok")
}

#[tokio::main]
async fn main() {
    let app = Router::new().route("/api/signin", post(signin));
    let listener = tokio::net::TcpListener::bind("0.0.0.0:8080").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
