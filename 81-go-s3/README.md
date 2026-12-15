# 81-go-s3 — uploads in S3 (React + net/http + aws-sdk-go-v2)

A written fixture for veoagents (#484): its answers are in `expected.yaml`, written from the code.
The bucket `user-files` lives on an S3-compatible endpoint the environment gives (`S3_ENDPOINT`).

| UI action | Request | S3 |
| --- | --- | --- |
| Upload | POST /api/files | writes user-files (transfer manager Upload) |
| Download | GET /api/files/{name} | reads user-files (GetObject) |
