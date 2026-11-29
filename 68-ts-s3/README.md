# 68-ts-s3

Amazon S3 through the AWS SDK v3, for veoagents #484: an Express API (api/) that keeps documents
in an AWS bucket and thumbnails in a MinIO (an S3-compatible endpoint, a store of its own), and a
React page (web/) that calls it.

- `@aws-sdk/lib-storage`'s `Upload`, `PutObjectCommand`, `ListObjectsV2Command`,
  `DeleteObjectCommand`, and a presigned `GetObjectCommand` (`getSignedUrl`).
- A bucket named per tenant at run time: a `data_target` Unknown.
