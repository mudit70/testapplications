"""The worker: bills placed orders, ships EU orders, keeps the audit log (pika)."""

import pika


def on_billing(ch, method, properties, body):
    print("bill", body)


def on_eu(ch, method, properties, body):
    print("eu", body)


def on_audit(ch, method, properties, body):
    print("audit", body)


def run():
    channel = pika.BlockingConnection(pika.ConnectionParameters("rabbitmq")).channel()
    channel.basic_consume(queue="billing", on_message_callback=on_billing)
    channel.basic_consume(queue="eu-orders", on_message_callback=on_eu)
    channel.basic_consume(queue="audit-log", on_message_callback=on_audit)
    channel.start_consuming()
