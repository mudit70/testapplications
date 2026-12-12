# 82-rust-s3 — uploads in S3 (React + axum + aws-sdk-s3)

A written fixture for veoagents (#484): its answers are in `expected.yaml`, written from the code.

| UI action | Request | S3 |
| --- | --- | --- |
| Upload | POST /api/files | writes user-files (put_object) |
| Download | GET /api/files/{name} | reads user-files (get_object) |
