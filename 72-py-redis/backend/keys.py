"""Key helpers for the drafts cache."""

DRAFTS = "drafts"


def draft_key(draft_id):
    return f"{DRAFTS}:{draft_id}"


def views_key(day):
    return "drafts:views:%s" % day
