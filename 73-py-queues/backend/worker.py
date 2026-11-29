"""RabbitMQ (pika) consumers."""

import pika


def on_order(ch, method, properties, body):
    print("billing", body)


def on_audit(ch, method, properties, body):
    print("audit", body)


def start():
    channel = pika.BlockingConnection().channel()
    channel.queue_declare(queue="billing")
    channel.queue_bind(queue="billing", exchange="orders", routing_key="order.placed")
    channel.basic_consume(queue="billing", on_message_callback=on_order)
    channel.basic_consume(queue="audit", on_message_callback=on_audit)
    channel.start_consuming()
