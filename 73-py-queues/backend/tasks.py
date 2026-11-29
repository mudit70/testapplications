"""Celery tasks for orders."""

from celery import Celery

celery_app = Celery("shop", broker="amqp://localhost")


@celery_app.task
def charge(order_id: int):
    return {"charged": order_id}


@celery_app.task(name="orders.receipt")
def send_receipt(order_id: int):
    return {"sent": order_id}
