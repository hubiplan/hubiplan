"""Gemeinsame Testvoraussetzungen, vorher in test_todo_sharing.py."""

import pytest

from tests.factories import give_role, make_user
from tests.vorrat.todos import patch as change


@pytest.fixture
def reader(orgs):
    user = make_user("aufgaben-lesen@example.org")
    give_role(user, orgs["a"], permissions=["todos.view"], name="Aufgaben lesen")
    return user


def share(api, owner, org, todo, reader, level="view"):
    response = change(
        api, owner, org, todo, shares=[{"user": reader.pk, "level": level, "responsible": True}]
    )
    assert response.status_code == 200, response.content
    return response.json()
