# 76-py-s3 — S3 buckets through boto3 (React + Flask)

A written fixture for veoagents (#484): its answers are in `expected.yaml`, written from the code.

| UI action | Request | Data |
| --- | --- | --- |
| Upload | PUT /api/documents/{name} | writes documents (put_object), writes archive (resource Bucket.put_object) |
| Download | GET /api/documents/{name} | reads documents (get_object) |

The store is S3-compatible at http://localhost:9000 (endpoint_url). `configured_put` takes its
bucket from the environment: an Unknown.
