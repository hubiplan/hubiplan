"""Gemeinsame Testvoraussetzungen, vorher in test_wettbewerbe_auszeichnungen.py."""

from tests.vorrat.wettbewerbe import club, url  # noqa: F401


def _schiessen(c, club, title="Vereinsmeisterschaft 2027", date="2027-06-14", series=None):  # noqa: F811
    data = {"title": title, "date": date, "template": "schiessen"}
    if series:
        data["series"] = series
    resp = c.post(url(club), data, "application/json")
    assert resp.status_code == 201, resp.content
    comp_id = resp.json()["id"]
    einzel, zug = c.get(url(club, f"{comp_id}/")).json()["scorings"]
    c.patch(url(club, f"{comp_id}/scorings/{zug['id']}/"), {"team_size": 2}, "application/json")
    return comp_id, einzel["id"], zug["id"]


def _final(c, club, comp_id):  # noqa: F811
    resp = c.post(url(club, f"{comp_id}/status/"), {"status": "endgueltig"}, "application/json")
    assert resp.status_code == 200, resp.content
