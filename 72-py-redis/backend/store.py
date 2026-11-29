"""Drafts kept in redis through redis-py."""

import os

import redis

from keys import draft_key, views_key

r = redis.Redis.from_url(os.environ.get("REDIS_URL", "redis://localhost:6379/0"))

INDEX = "drafts:index"


class DraftStore:
    def __init__(self):
        self.client = r

    def save(self, draft_id, body):
        self.client.set(draft_key(draft_id), body, ex=3600)
        self.client.sadd(INDEX, draft_id)

    def load(self, draft_id):
        body = self.client.get(draft_key(draft_id))
        if body is not None:
            self.client.expire(draft_key(draft_id), 3600)
        return body

    def discard(self, draft_id):
        pipe = self.client.pipeline()
        pipe.delete(draft_key(draft_id))
        pipe.srem(INDEX, draft_id)
        pipe.execute()


def count_view(day):
    return r.incr(views_key(day))


def stats(day):
    return {"drafts": r.scard(INDEX), "views": r.get("drafts:views:" + str(day))}


def peek(key):
    return r.get(key)
