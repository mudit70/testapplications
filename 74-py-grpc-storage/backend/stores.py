"""Where the catalog keeps things: an Elasticsearch index and a GCS bucket."""

import os

from elasticsearch import Elasticsearch
from google.cloud import storage

PRODUCTS = "products"
IMAGES = "catalog-images"

es = Elasticsearch(os.environ.get("ES_URL", "http://localhost:9200"))
gcs = storage.Client()


def find_product(sku: str):
    return es.get(index=PRODUCTS, id=sku)


def save_product(sku: str, doc: dict):
    es.index(index=PRODUCTS, id=sku, document=doc)


def save_image(sku: str, data: bytes):
    bucket = gcs.bucket(IMAGES)
    blob = bucket.blob(f"{sku}.png")
    blob.upload_from_string(data)


def search_in(index: str, text: str):
    # The index is the caller's: not known from the code.
    return es.search(index=index, query={"match": {"name": text}})
