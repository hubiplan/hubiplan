"""Gemeinsame Testvoraussetzungen, vorher in test_todos.py."""


def url(org, pk=None):
    return f"/api/orgs/{org.pk}/todos/" + (f"{pk}/" if pk else "")


def create(api, user, org, **values):
    response = api(user).post(
        url(org), {"title": "Sitzung vorbereiten", **values}, content_type="application/json"
    )
    assert response.status_code == 201, response.content
    return response.json()


def patch(api, user, org, todo, **values):
    return api(user).patch(
        url(org, todo["id"]),
        {"version": todo["version"], **values},
        content_type="application/json",
    )
