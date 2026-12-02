"""Füllt den Demoverein für die übrigen Bereiche des Feldabgleichs (tests/feldabgleich_rest.py).

Je Bereich kommt dazu, was der Demoverein und ``app_pruefmitglied`` nicht zeigen. Alles geht
über die Schnittstelle, wie es der Vorstand täte.
"""

from __future__ import annotations

import datetime

from django.test import Client
from django.utils import timezone

from .feldabgleich_weitere_fuelle import Sender


def _tag(tage: int) -> str:
    return (timezone.localdate() + datetime.timedelta(days=tage)).isoformat()


def zugaenge(vorstand: Client, club) -> None:
    """Ein Zugang für eine Verbandssoftware eines Geschäftspartners, der Mitglieder liest."""
    sende = Sender(vorstand, club)
    partner = sende(
        "post", "billing/partners/", {"details": {"name": "Musterverband Software GmbH"}}
    )
    sende(
        "post",
        "api-accesses/",
        {
            "name": "Verbandssoftware",
            "scopes": ["mitglieder.lesen"],
            "expires_at": _tag(200),
            "partner": partner["id"] if partner else None,
            "legal_basis": "processing",
            "legal_confirmed": True,
        },
    )
    sende.fertig()


def ausweise(vorstand: Client, club, access) -> None:
    """Ausweis für ein weiteres Mitglied ausgestellt und für ein drittes gesperrt."""
    sende = Sender(vorstand, club)
    andere = (sende("get", "members/?page_size=5") or {"results": []})["results"]
    andere = [m["id"] for m in andere if m["id"] != access.membership_id][:2]
    for nr, pk in enumerate(andere):
        sende("post", f"members/{pk}/card/", {"action": "create"})
        if nr:
            sende("post", f"members/{pk}/card/", {"action": "revoke"})
    sende.fertig()


def urkunden(vorstand: Client, club) -> None:
    """Urkundenvorlage mit einer Unterschrift."""
    sende = Sender(vorstand, club)
    sende(
        "post",
        "competitions/certificate-templates/",
        {
            "name": "Vereinsmeisterschaft",
            "signers": [{"name": "Max Muster", "function": "1. Vorsitzender"}],
        },
    )
    sende.fertig()


def datenschutz(vorstand: Client, club) -> None:
    """Eigene Verarbeitungstätigkeit und eine offene Datenpanne."""
    sende = Sender(vorstand, club)
    sende(
        "post",
        "privacy/activities/",
        {"title": "Fahrgemeinschaften", "purpose": "Mitfahrten zu Turnieren"},
    )
    sende(
        "post",
        "privacy/breaches/",
        {
            "title": "Mitgliederliste falsch verschickt",
            "discovered_at": (timezone.now() - datetime.timedelta(hours=10)).isoformat(),
            "description": "Liste ging an einen falschen Verteiler.",
            "risk": "risk",
        },
    )
    sende.fertig()


def felder(vorstand: Client, club, access) -> None:
    """Wiederholbares Feld mit Unterfeldern (eines mit Auswahl) und einem Wert beim Mitglied."""
    sende = Sender(vorstand, club)
    feld = sende(
        "post",
        "fields/",
        {
            "label": "Ehrennadel",
            "repeatable": True,
            "subfields": [
                {"label": "Bezeichnung", "type": "text"},
                {"label": "Stufe", "type": "choice", "choices": ["Bronze", "Silber", "Gold"]},
                {"label": "Datum", "type": "date"},
            ],
        },
    )
    if feld:
        sende(
            "put",
            f"members/{access.membership_id}/fields/",
            {
                "values": {
                    str(feld["id"]): [
                        {"bezeichnung": "Nadel", "stufe": "Silber", "datum": "2020-05-01"}
                    ]
                }
            },
        )
    sende.fertig()


def hilfe(vorstand: Client, club) -> None:
    """Ansprechpartner für Fragen und ein abgehakter Schritt der Einführung."""
    sende = Sender(vorstand, club)
    sende(
        "patch",
        "help/",
        {
            "contacts": [
                {"name": "Anna Beispiel", "hint": "Mitglieder", "email": "anna@example.org"}
            ]
        },
    )
    sende("post", "/api/me/help/start.profile/")
    sende.fertig()


def dienstplaene(vorstand: Client, club) -> None:
    """Dienstplan mit einem Dienst, der eine Befähigung voraussetzt, und einer Schicht von
    gestern: ein Mitglied ist eingeteilt und hat sie geleistet, eine Untereinheit hat ein
    Kontingent."""
    sende = Sender(vorstand, club)
    art = sende("post", "qualification-types/", {"name": "Hygieneschulung"})
    plan = sende("post", "helpers/", {"title": "Herbstfest", "max_shifts": 2})
    dienst = plan and sende(
        "post",
        f"helpers/{plan['id']}/duties/",
        {"name": "Ausschank", "qualification": art["id"] if art else None},
    )
    gestern = timezone.localdate() - datetime.timedelta(days=1)
    if gestern.year != timezone.localdate().year:
        gestern = timezone.localdate()
    schichten = dienst and sende(
        "post",
        f"helpers/duties/{dienst['id']}/shifts/",
        {"day": gestern.isoformat(), "quick": "10-14", "needed": 4},
    )
    if schichten:
        schicht = schichten[0]["id"]
        leute = (sende("get", "members/?status=aktiv&page_size=5") or {"results": []})["results"]
        if leute:
            sende(
                "post",
                f"members/{leute[0]['id']}/qualifications/",
                {"kind": art["id"] if art else None, "acquired_on": _tag(-60)},
            )
            einsatz = sende(
                "post",
                f"helpers/shifts/{schicht}/assignments/",
                {"membership": leute[0]["id"]},
            )
            if einsatz:
                sende("patch", f"helpers/assignments/{einsatz['id']}/", {"done": True})
        einheiten = sende("get", "helpers/units/") or []
        if einheiten:
            sende(
                "post",
                f"helpers/shifts/{schicht}/quotas/",
                {"department": einheiten[0]["id"], "count": 2},
            )
    sende.fertig()


def haushalte(vorstand: Client, club, access) -> None:
    """Familie mit zwei Mitgliedern und Zahler, eine Firma und eine Obergrenze für Familien."""
    sende = Sender(vorstand, club)
    liste = sende("get", "members/?status=aktiv&page_size=20") or {"results": []}
    leute = [m["id"] for m in liste["results"] if m["id"] != access.membership_id]
    jahr = timezone.localdate().year
    familie = sende("post", "households/", {"kind": "family", "name": "Familie Beispiel"})
    if familie:
        for nr, pk in enumerate(leute[:2]):
            sende(
                "post",
                f"households/{familie['id']}/members/",
                {
                    "membership": pk,
                    "valid_from": f"{jahr - 1}-01-01",
                    "pays_via": True,
                    "role": "adult" if nr == 0 else "child",
                },
            )
        if leute:
            sende(
                "put",
                f"billing/households/{familie['id']}/payer/",
                {"kind": "member", "membership": leute[0]},
            )
    sende("post", "households/", {"kind": "company", "name": "Muster GmbH", "note": "Sponsor"})
    sende(
        "put",
        "billing/household-fee-rules/",
        {"kind": "family", "mode": "cap", "amount": "100.00"},
    )
    sende.fertig()


def aufnahme(vorstand: Client, club) -> None:
    """Antragsformular mit Mitgliedsart, Zusatzfeld, Zustimmungen, Mindestalter und Regel mit
    Rollen, ein Stand-Link und ein bestätigter Antrag."""
    from unittest import mock

    from django.core import mail

    from website import contact

    sende = Sender(vorstand, club)
    arten = sende("get", "member-types/") or []
    rollen = sende("get", "roles/") or []
    feld = sende("post", "fields/", {"label": "Lieblingsdisziplin", "type": "text"})
    rolle = [r["id"] for r in rollen[:2]]
    formular = sende(
        "patch",
        "admission/form/",
        {
            "enabled": True,
            "types": [{"id": a["id"], "organizations": True} for a in arten[:1]],
            "fields": {"phone": "optional", "birth_date": "optional"},
            "custom_fields": [feld["id"]] if feld else [],
            "consents": ["club_photo"],
            "min_age": 6,
            "notify_roles": rolle[:1],
            "rule": {"mode": "rule", "roles": rolle, "pool": rolle[:1], "min_count": 1},
        },
    )
    sende("post", "admission/kiosk/", {"label": "Stand am Schützenfest", "hours": 12})
    sende.fertig()
    schluessel = formular["public_key"]
    gast = Client()
    with mock.patch.object(contact, "MIN_SECONDS", 0), mock.patch.object(contact, "DIFFICULTY", 4):
        schema = gast.get(f"/api/public/join/{schluessel}/").json()
        aufgabe = schema["challenge"]
        mail.outbox.clear()
        antwort = _antrag(gast, schluessel, schema, aufgabe, contact)
    assert antwort.status_code == 201, antwort.content[:300]
    for wort in mail.outbox[-1].body.split():
        if "/antrag/" in wort:
            token = wort.split("/antrag/")[1].split("?")[0]
            bestaetigt = gast.post(f"/api/public/join/application/{token}/confirm/")
            assert bestaetigt.status_code == 200, bestaetigt.content[:300]
            break


def _antrag(gast: Client, schluessel: str, schema: dict, aufgabe: dict, contact):
    return gast.post(
        f"/api/public/join/{schluessel}/",
        {
            "member_type": schema["types"][0]["id"],
            "last_name": "Antragsteller",
            "first_name": "Max",
            "email": "max.antrag@example.org",
            "street": "Beispielweg 5",
            "postal_code": "12345",
            "city": "Musterstadt",
            "birth_date": "1990-05-01",
            "confirmations": ["privacy", "statute"],
            "challenge": aufgabe["token"],
            "nonce": contact.solve(aufgabe["salt"], aufgabe["difficulty"]),
        },
        "application/json",
    )
