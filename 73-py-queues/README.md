# 73-py-queues — Celery tasks and RabbitMQ (pika) as channels (React + Flask)

A written fixture for veoagents (#354): its answers are in `expected.yaml`, written from the code.

| UI action | Request | Channels |
| --- | --- | --- |
| Order | POST /api/orders | celery:tasks.charge (.delay), celery:orders.receipt (.apply_async, name=), rabbitmq:orders/order.placed (basic_publish) |
| Audit | POST /api/audit | rabbitmq:audit (the default exchange delivers to the queue audit) |
| Report | POST /api/reports | celery:reports.build (send_task) |

The worker binds its billing queue to orders/order.placed (queue_bind), so on_order consumes both
rabbitmq:billing and rabbitmq:orders/order.placed.
