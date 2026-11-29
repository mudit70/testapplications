# 74-py-grpc-storage — a gRPC servicer, an Elasticsearch index and a GCS bucket (grpcio)

A written fixture for veoagents (#355): its answers are in `expected.yaml`, written from the code.

| Endpoint | Handler | Data |
| --- | --- | --- |
| POST /shop.catalog.v1.Catalog/Lookup | Catalog.Lookup | reads products (Elasticsearch) |
| POST /shop.catalog.v1.Catalog/Publish | Catalog.Publish | writes products, writes catalog-images (GCS) |

The service's full name comes from the generated `catalog_pb2_grpc.py`. `stores.search_in` takes
its index from its caller: an Unknown.
