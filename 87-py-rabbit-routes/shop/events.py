"""The shop's events, published to the orders and audit exchanges (pika)."""

import pika


def _channel():
    return pika.BlockingConnection(pika.ConnectionParameters("rabbitmq")).channel()


def order_placed(order_id: int):
    _channel().basic_publish(exchange="orders", routing_key="order.placed", body=str(order_id))


def order_shipped_eu(order_id: int):
    _channel().basic_publish(exchange="orders", routing_key="order.shipped.eu", body=str(order_id))


def audit(line: str):
    _channel().basic_publish(exchange="audit", routing_key="shop", body=line)
