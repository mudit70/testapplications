pub fn check_account(email: &str) -> Result<(), String> {
    if email.is_empty() {
        return Err("no email".to_string());
    }
    Ok(())
}

pub fn find_user(email: &str) -> Option<String> {
    Some(email.to_string())
}

pub fn create_user(_email: &str) {}

pub fn grant(_plan: &str) {}

/// The old portal's session.
pub async fn portal_login(email: &str) {
    let _ = reqwest::Client::new()
        .post("https://portal.example.com/login")
        .body(email.to_string())
        .send()
        .await;
}
