"""Gemeinsame Testvoraussetzungen, vorher in test_anmeldungen_scanlinks.py."""

from tests.vorrat.anmeldungen import JSON, fest, ok  # noqa: F401

FREE = [{"name": "Alle", "steps": [{"amount": "0"}]}]


def _anmelden(fest, who, meal=True):
    client, url = fest["portals"][who]
    offer = ok(client.get(f"{url}registration/"))["offer"]
    person = {"membership_id": fest[who.lower()].pk, "price_id": offer["prices"][0]["id"]}
    if meal:
        addon = offer["addons"][0]
        person["addons"] = {str(addon["id"]): addon["choices"][0]["id"]}
    ok(client.post(f"{url}registration/", {"persons": [person]}, content_type=JSON))


def _token(url):
    return url.rsplit("/kartenscan/", 1)[1]
