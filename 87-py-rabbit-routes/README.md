# 87-py-rabbit-routes — RabbitMQ bindings across three Python repositories (pika)

A written fixture for veoagents (#477): its answers are in `expected.yaml`, written from the
code. Three repositories, analysed as one system:

| Repository | Code | Facts |
| --- | --- | --- |
| setup | `queue_bind` of billing (order.placed), eu-orders (order.*.eu), audit-log (fanout) | ROUTES_MESSAGES from each binding's channel to its queue |
| shop | `basic_publish` to orders/order.placed, orders/order.shipped.eu, audit/shop | PUBLISHES |
| worker | `basic_consume` of the three queues | CONSUMES of each queue, and (by the Linker, across repositories) of the publishes its bindings route to it |
