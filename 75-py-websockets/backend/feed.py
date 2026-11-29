"""A price feed over WebSockets: a websockets server, and the clients that read it."""

import asyncio

import websockets
from websockets.asyncio.server import serve

FEED_PORT = 9100


async def prices(ws):
    async for msg in ws:
        await ws.send(f"price:{msg}")


async def run_feed():
    async with serve(prices, "localhost", FEED_PORT):
        await asyncio.Future()


async def read_local():
    # Our own feed, on its port: the Linker links it to the server.
    async with websockets.connect("ws://localhost:9100/prices/btc") as ws:
        await ws.send("btc")
        return await ws.recv()


async def read_exchange():
    # An outside exchange's feed.
    async with websockets.connect("wss://stream.exchange.example/ws/btcusdt") as ws:
        return await ws.recv()
