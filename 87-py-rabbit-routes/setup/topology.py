"""The broker's topology: exchanges, queues and their bindings (pika)."""

import pika
from pika.exchange_type import ExchangeType


def declare():
    channel = pika.BlockingConnection(pika.ConnectionParameters("rabbitmq")).channel()
    channel.exchange_declare(exchange="orders", exchange_type=ExchangeType.topic)
    channel.exchange_declare(exchange="audit", exchange_type="fanout")
    channel.queue_declare(queue="billing")
    channel.queue_bind(queue="billing", exchange="orders", routing_key="order.placed")
    channel.queue_declare(queue="eu-orders")
    channel.queue_bind(queue="eu-orders", exchange="orders", routing_key="order.*.eu")
    channel.queue_declare(queue="audit-log")
    channel.queue_bind(queue="audit-log", exchange="audit", routing_key="")


if __name__ == "__main__":
    declare()
