"""Gemeinsame Testvoraussetzungen, vorher in test_wettbewerbe_vogel.py."""

from tests.vorrat.wettbewerbe import club, url  # noqa: F401


def _vogel(c, club):  # noqa: F811
    resp = c.post(
        url(club),
        {"title": "Vogelschießen 2027", "date": "2027-06-13", "template": "vogel"},
        "application/json",
    )
    assert resp.status_code == 201, resp.content
    comp_id = resp.json()["id"]
    detail = c.get(url(club, f"{comp_id}/")).json()
    assert detail["form"] == "vogel"
    return comp_id, detail
