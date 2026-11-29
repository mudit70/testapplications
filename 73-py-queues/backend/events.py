"""RabbitMQ (pika) publishers."""

import pika

ORDERS = "orders"


def _channel():
    return pika.BlockingConnection(pika.ConnectionParameters("localhost")).channel()


def order_placed(order_id: int):
    channel = pika.BlockingConnection().channel()
    channel.basic_publish(exchange=ORDERS, routing_key="order.placed", body=str(order_id).encode())


def audit(line: str):
    channel = _channel()
    # The default exchange: delivered to the queue named audit.
    channel.basic_publish("", "audit", line.encode())
