"""Gemeinsame Testvoraussetzungen, vorher in test_todo_series.py."""

import datetime
from unittest.mock import patch as mock_patch

from tests.vorrat.todos import create, patch, url

UTC = datetime.UTC


def start(api, owner, org, *, day="2032-01-31", **rule):
    todo = create(api, owner, org, due_date=day)
    response = api(owner).patch(
        url(org, todo["id"]) + "series/",
        {
            "version": todo["version"],
            "repeat": "monthly",
            **rule,
        },
        content_type="application/json",
    )
    assert response.status_code == 200, response.content
    return api(owner).get(url(org, todo["id"])).json()


def complete(api, owner, org, todo, day="2032-01-31"):
    at = datetime.datetime.fromisoformat(day).replace(hour=12, tzinfo=UTC)
    with mock_patch("todos.views.timezone.now", return_value=at):
        response = patch(api, owner, org, todo, status="done")
    assert response.status_code == 200, response.content
    return response
