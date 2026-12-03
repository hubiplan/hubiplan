"""Gemeinsame Testvoraussetzungen, vorher in test_gesamtaudit_1311.py."""

from tests.vorrat.mitgliedsantrag import club, submit_and_confirm  # noqa: F401

JSON = "application/json"


def _angenommen(club):
    app, token = submit_and_confirm(club)
    base = f"/api/orgs/{club['org'].pk}/admission/{app.pk}/"
    res = club["client"].post(f"{base}accept/", {"invite": False}, JSON)
    assert res.status_code == 200, res.content
    app.refresh_from_db()
    return app, token, base
