"""The identity helpers the sign-in handler calls."""

import httpx


def find_user(email: str) -> str:
    return email


def report_failure(email: str) -> None:
    pass


def create_user(email: str) -> None:
    pass


def grant_pro(email: str) -> None:
    pass


def grant_free(email: str) -> None:
    pass


def portal_login(email: str) -> None:
    """The old portal's session."""
    httpx.post("https://portal.example.com/login", content=email)
