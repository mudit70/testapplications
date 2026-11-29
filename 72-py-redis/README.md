# 72-py-redis — redis-py key families as data (React + Flask + redis-py)

A written fixture for veoagents (#353): its answers are in `expected.yaml`, written from the code.
Drafts are kept in redis through redis-py. A draft's key is built by a helper
(`f"{DRAFTS}:{draft_id}"`), the views counter's by `"drafts:views:%s" % day` and by
`"drafts:views:" + str(day)`, and the index is a constant.

| UI action | Requests | Data |
| --- | --- | --- |
| Save | PUT /api/drafts/{draft_id} | writes drafts:{draft_id} (set), drafts:index (sadd) |
| Load | GET /api/drafts/{draft_id} | reads drafts:{draft_id} (get), writes it (expire), writes drafts:views:{day} (incr) |
| Discard | DELETE /api/drafts/{draft_id} | writes drafts:{draft_id} (delete), drafts:index (srem), in a pipeline |
| Stats | GET /api/stats | reads drafts:index (scard), drafts:views:{day} (get) |

`GET /api/cache/{key}` reads a key the request gives: an Unknown, with no UI action.
