"""Documents kept in S3 (boto3), the archive through its resource API."""

import os

import boto3

DOCUMENTS = os.environ.get("DOCUMENTS_BUCKET", "documents")

s3 = boto3.client("s3", endpoint_url="http://localhost:9000")
archive = boto3.resource("s3", endpoint_url="http://localhost:9000").Bucket("archive")


def put_document(name: str, body: bytes):
    s3.put_object(Bucket="documents", Key=name, Body=body)


def get_document(name: str) -> bytes:
    return s3.get_object(Bucket="documents", Key=name)["Body"].read()


def archive_document(name: str, body: bytes):
    archive.put_object(Key=name, Body=body)


def configured_put(name: str, body: bytes):
    # The bucket comes from the environment: not known from the code.
    s3.put_object(Bucket=DOCUMENTS, Key=name, Body=body)
