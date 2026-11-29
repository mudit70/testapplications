// Files: an axum API that stores uploads in S3 (aws-sdk-s3) and serves them back.
use aws_sdk_s3::{primitives::ByteStream, Client};
use axum::{
    body::Bytes,
    extract::{Path, State},
    routing::{get, post},
    Router,
};

const BUCKET: &str = "user-files";

// upload writes the request body to the bucket.
async fn upload(State(client): State<Client>, body: Bytes) -> &'static str {
    let _ = client
        .put_object()
        .bucket(BUCKET)
        .key("latest")
        .body(ByteStream::from(body))
        .send()
        .await;
    "stored"
}

// download reads an object back.
async fn download(State(client): State<Client>, Path(name): Path<String>) -> Vec<u8> {
    let out = client.get_object().bucket(BUCKET).key(name).send().await;
    match out {
        Ok(o) => o.body.collect().await.map(|b| b.to_vec()).unwrap_or_default(),
        Err(_) => Vec::new(),
    }
}

#[tokio::main]
async fn main() {
    let shared = aws_config::load_from_env().await;
    let client = Client::new(&shared);
    let app = Router::new()
        .route("/api/files", post(upload))
        .route("/api/files/:name", get(download))
        .with_state(client);
    let listener = tokio::net::TcpListener::bind("0.0.0.0:8080").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
