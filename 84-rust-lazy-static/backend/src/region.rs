// The region this server runs in, asked of the metadata service the first time it is read.
use lazy_static::lazy_static;

lazy_static! {
    pub static ref REGION: String = fetch_region();
}

fn fetch_region() -> String {
    reqwest::blocking::get("https://meta.example.com/region")
        .and_then(|r| r.text())
        .unwrap_or_default()
}
