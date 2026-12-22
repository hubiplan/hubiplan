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
            "allowed_networks": ["192.0.2.0/24"],
            "member_fields": ["contact", "membership"],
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
        # eine Mitarbeitende des Vereins hilft in derselben Schicht mit
        mitarbeitende = (sende("get", "training/options/") or {}).get("staff") or []
        for zeile in mitarbeitende[:1]:
            sende(
                "post",
                f"helpers/shifts/{schicht}/assignments/",
                {"employment": zeile["employment"]},
            )
        einheiten = sende("get", "helpers/units/") or []
        if einheiten:
            sende(
                "post",
                f"helpers/shifts/{schicht}/quotas/",
                {"department": einheiten[0]["id"], "count": 2},
            )
    sende.fertig()


def leitung(vorstand: Client, club, access) -> None:
    """Das Mitglied leitet eine Trainingsgruppe („Meine Leitung“ in den Apps)."""
    sende = Sender(vorstand, club)
    heute = timezone.localdate()
    gruppe = sende(
        "post",
        "training/groups/",
        {
            "name": "Jugendtraining",
            "kind": "training",
            "weekday": heute.weekday(),
            "starts_at": "18:00",
            "ends_at": "19:30",
            "season_start": heute.isoformat(),
            "season_end": _tag(90),
        },
    )
    if gruppe:
        sende(
            "post",
            f"training/groups/{gruppe['id']}/members/",
            {"membership": access.membership_id, "role": "leader"},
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

    from core import formschutz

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
            "fields": {"phone": "optional", "birth_date": "optional", "entry_wish": "optional"},
            "sepa": "offer",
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
    with (
        mock.patch.object(formschutz, "MIN_SECONDS", 0),
        mock.patch.object(formschutz, "DIFFICULTY", 4),
    ):
        schema = gast.get(f"/api/public/join/{schluessel}/").json()
        aufgabe = schema["challenge"]
        mail.outbox.clear()
        antwort = _antrag(gast, schluessel, schema, aufgabe, formschutz)
    assert antwort.status_code == 201, antwort.content[:300]
    _bestaetigen(gast, mail.outbox[-1].body)
    _zweiter_antrag(vorstand, club, gast, schluessel, formschutz)


def _bestaetigen(gast: Client, text: str) -> str:
    for wort in text.split():
        if "/antrag/" in wort:
            token = wort.split("/antrag/")[1].split("?")[0]
            bestaetigt = gast.post(f"/api/public/join/application/{token}/confirm/")
            assert bestaetigt.status_code == 200, bestaetigt.content[:300]
            return token
    raise AssertionError("kein Bestätigungslink in der Mail")


def _zweiter_antrag(vorstand: Client, club, gast: Client, schluessel: str, formschutz) -> None:
    """Ein Antrag unter dem Namen eines Mitglieds (Treffer) mit Wunsch-Eintritt, Lastschrift,
    Ermäßigung mit Nachweis und einer Zustimmung des Vorstands."""
    from unittest import mock

    from django.core import mail
    from django.core.files.uploadedfile import SimpleUploadedFile

    from tests.vorrat.beitragsnachweise import bescheinigung

    sende = Sender(vorstand, club)
    rabatt = sende(
        "post", "fee-proofs/discounts/", {"name": "Freiwilligendienst", "discount_percent": 50}
    )
    erstes = (sende("get", "members/?page_size=1") or {"results": [{}]})["results"][0]
    person = sende("get", f"members/{erstes['id']}/") or {}
    sende.fertig()
    with (
        mock.patch.object(formschutz, "MIN_SECONDS", 0),
        mock.patch.object(formschutz, "DIFFICULTY", 4),
    ):
        schema = gast.get(f"/api/public/join/{schluessel}/").json()
        aufgabe = schema["challenge"]
        mail.outbox.clear()
        antwort = gast.post(
            f"/api/public/join/{schluessel}/",
            {
                "member_type": schema["types"][0]["id"],
                "last_name": person.get("last_name", "Muster"),
                "first_name": person.get("first_name", "Mia"),
                "birth_date": person.get("birth_date") or "1980-01-01",
                "email": "zweiter.antrag@example.org",
                "street": "Beispielweg 7",
                "postal_code": "12345",
                "city": "Musterstadt",
                "entry_wish": _tag(30),
                "discount": rabatt["id"],
                "mandate": {
                    "holder": "Mia Muster",
                    "iban": "DE89370400440532013000",
                    "bic": "COBADEFFXXX",
                },
                "confirmations": ["privacy", "statute", "mandate"],
                "challenge": aufgabe["token"],
                "nonce": formschutz.solve(aufgabe["salt"], aufgabe["difficulty"]),
            },
            "application/json",
        )
    assert antwort.status_code == 201, antwort.content[:300]
    token = _bestaetigen(gast, mail.outbox[-1].body)
    datei = SimpleUploadedFile("b.pdf", bescheinigung("Mia"), content_type="application/pdf")
    hoch = gast.post(f"/api/public/join/application/{token}/fee-proof/", {"file": datei})
    assert hoch.status_code == 201, hoch.content[:300]
    antraege = sende("get", "admission/?status=offen") or {"results": []}
    neu = max(a["id"] for a in antraege["results"])
    sende("post", f"admission/{neu}/approve/", {"decision": "approve", "note": "passt"})
    sende.fertig()


def _antrag(gast: Client, schluessel: str, schema: dict, aufgabe: dict, formschutz):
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
            "nonce": formschutz.solve(aufgabe["salt"], aufgabe["difficulty"]),
        },
        "application/json",
    )


def wettbewerbe(vorstand: Client, club) -> None:
    """Ein eigener Wettbewerb mit allen Einstellungen: Angaben, Lose, Schusszahl,
    Urkundenvorlage, Termin, Durchgang mit Scheibe, Wertung mit Stechen, Feldgröße und
    Gleichstandsregeln, Auszeichnung, ein Gast und ein Zugang für den Stand."""
    sende = Sender(vorstand, club)
    urkunden(vorstand, club)
    vorlage = (sende("get", "competitions/certificate-templates/") or [{}])[0].get("id")
    wettbewerb = sende(
        "post",
        "competitions/",
        {"title": "Frühjahrsprobe", "date": _tag(20), "template": "schiessen"},
    )
    if not wettbewerb:
        sende.fertig()
        return
    basis = f"competitions/{wettbewerb['id']}/"
    sende(
        "patch",
        basis,
        {
            "details": [{"label": "Startgeld", "value": "5 €"}],
            "lots": 30,
            "total_shots": 10,
            "certificate_template": vorlage,
        },
    )
    sende("post", f"{basis}event/", {"create": True})
    daten = sende("get", basis)
    durchgang = daten["programs"][0]["id"]
    sende(
        "patch", f"{basis}programs/{durchgang}/", {"target": "lg10_kyf", "shots": 5, "distance": 10}
    )
    wertung = daten["scorings"][0]["id"]
    sende(
        "patch",
        f"{basis}scorings/{wertung}/",
        {
            "counted_shots": 3,
            "max_per_shot": "10",
            "shootoff_shots": 3,
            "shootoff_counted": 3,
            "field_size": 20,
            "tie_breaks": ["ringzahlen", "innenzehner"],
        },
    )
    sende(
        "post",
        f"{basis}awards/",
        {"scoring": wertung, "place_from": 1, "place_to": 3, "item": "Medaille"},
    )
    sende("post", f"{basis}starters/", {"name": "Gerd Gast", "club": "SV Nachbardorf"})
    sende("post", f"{basis}stand-access/", {"label": "Tablet am Stand"})
    sende.fertig()


def einheit(vorstand: Client, club) -> None:
    """Eine weitere Farbe, eine eigene Anordnung des Menüs und eine Prüfung der
    Protokollkette."""
    from .feldabgleich_mitglieder import _foto

    sende = Sender(vorstand, club)
    sende(
        "patch",
        "theme/",
        {
            "extra_colors": [{"color": "#336699", "name": "Himmelblau"}],
            "gradients": [{"name": "Himmel", "from": 0, "to": 2, "direction": "right"}],
        },
    )
    sende("post", "logo/", {"logo": _foto()}, multipart=True, erwartet=(200, 201))
    sende("post", "logo-dark/", {"logo": _foto()}, multipart=True, erwartet=(200, 201))
    abteilung = (sende("get", "departments/") or [None])[0]
    if abteilung:
        pfad = f"departments/{abteilung['id']}/"
        sende(
            "patch",
            pfad,
            {
                "version": abteilung.get("version"),
                "extra_colors": [{"color": "#669933", "name": "Wiesengrün"}],
                "gradients": [{"name": "Wiese", "from": 0, "to": 2, "direction": "down"}],
                "unit_hidden_modules": ["music"],
            },
        )
        for art in ("logo", "logo-dark", "homepage-image"):
            feld = "image" if art == "homepage-image" else "logo"
            sende("post", f"{pfad}{art}/", {feld: _foto()}, multipart=True, erwartet=(200, 201))
    stand = sende("get", "menu-layout/")
    bereiche = [{"id": b["id"]} for b in stand["standard"]["areas"]]
    sende(
        "put",
        "menu-layout/",
        {"layout": {"v": 1, "areas": [*bereiche, {"id": "wettbewerbe"}], "items": {}}},
    )
    sende("post", "audit/kette/", {})
    # Eine befristete Zuweisung; das Ende liegt in der Zukunft, die Rechte bleiben
    zuweisung = (sende("get", "assignments/") or [None])[-1]
    if zuweisung:
        ende = timezone.localdate() + datetime.timedelta(days=365)
        sende("patch", f"assignments/{zuweisung['id']}/", {"valid_until": ende.isoformat()})
    sende.fertig()


def kuendigung(vorstand: Client, mitglied: Client, club, access) -> None:
    """Das Prüfmitglied kündigt im Mitgliederbereich; der Vorstand hat das freigeschaltet."""
    sende = Sender(vorstand, club)
    sende("patch", "member-settings/", {"member_cancellation_enabled": True})
    eigene = Sender(mitglied, club)
    eigene(
        "post",
        f"/api/portal/{access.pk}/cancellation/",
        {"message": "Ich ziehe um.", "confirm": True},
    )
    sende.fehler += eigene.fehler
    sende.fertig()


def platzierung(vorstand: Client, club, membership_id: int, reihe: int | None) -> None:
    """Ein früheres Jahr von Hand nachgetragen: zweiter Platz eines Mitglieds in einer Reihe."""
    sende = Sender(vorstand, club)
    sende(
        "post",
        "competitions/grants/",
        {
            "year": timezone.localdate().year - 3,
            "title": "Vereinsmeister",
            "scoring_name": "Luftgewehr",
            "place": 2,
            "value_text": "385 Ringe",
            "series": reihe,
            "membership": membership_id,
        },
    )
    sende.fertig()
