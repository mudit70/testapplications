"""The catalog's gRPC server (grpcio)."""

from concurrent import futures

import grpc

import catalog_pb2_grpc
import stores


class Catalog(catalog_pb2_grpc.CatalogServicer):
    def Lookup(self, request, context):
        return stores.find_product(request.sku)

    def Publish(self, request, context):
        stores.save_product(request.sku, {"name": request.name})
        stores.save_image(request.sku, request.image)
        return None


def serve():
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=4))
    catalog_pb2_grpc.add_CatalogServicer_to_server(Catalog(), server)
    server.add_insecure_port("[::]:50051")
    server.start()
    server.wait_for_termination()
