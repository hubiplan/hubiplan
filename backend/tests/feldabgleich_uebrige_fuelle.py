"""Füllt den Demoverein für die letzten Bereiche des Feldabgleichs (tests/feldabgleich_uebrige.py).

Je Bereich kommt dazu, was der Demoverein und ``app_pruefmitglied`` nicht zeigen. Alles geht
über die Schnittstelle, wie es der Vorstand oder das Mitglied täte.
"""

from __future__ import annotations

import datetime

from django.test import Client
from django.utils import timezone

from . import feldabgleich_finanzen
from .feldabgleich_weitere_fuelle import Sender


def _bald(tage: float) -> str:
    return (timezone.now() + datetime.timedelta(days=tage)).isoformat()


def webseite(vorstand: Client, club) -> None:
    """Zur Webseite des Demovereins: zwei Bilder, ein Album mit Unteralbum und Bildern und
    ein veröffentlichter Beitrag mit Bild."""
    from .feldabgleich_mitglieder import _foto

    sende = Sender(vorstand, club)
    bilder = [
        sende(
            "post",
            "website/images/",
            {"file": _foto(), "caption": f"Schützenfest {n}"},
            multipart=True,
        )
        for n in (1, 2)
    ]
    nummern = [b["id"] for b in bilder if b]
    album = sende(
        "post",
        "website/albums/",
        {"title": "Schützenfest", "date": timezone.localdate().isoformat()},
    )
    if album:
        sende("post", f"website/albums/{album['id']}/images/", {"images": nummern})
        sende("put", f"website/albums/{album['id']}/", {"cover": nummern[0] if nummern else None})
        sende("post", "website/albums/", {"title": "Umzug", "parent": album["id"]})
    beitrag = sende(
        "post",
        "website/news/",
        {
            "title": "Sommerfest",
            "date": timezone.localdate().isoformat(),
            "body": "Ein schöner Tag.",
            "images": nummern[:1],
        },
    )
    if beitrag:
        sende("post", f"website/news/{beitrag['id']}/publish/", {"version": beitrag.get("version")})
    heute = timezone.localdate()
    # Hausstil (webseite-individueller W5): legt nur die Plattformverwaltung an
    from core.tenancy import rls_bypass
    from website.models import OwnDesign

    with rls_bypass():
        hausstil = OwnDesign.objects.create(
            name="Hausstil Musterbund",
            values={"design": "classic", "color_roles": {}, "style": {"font": "clear"}},
            fixed=["font"],
        )
    sende(
        "put",
        "website/",
        {
            "house_style": hausstil.pk,
            "tagline": "Seit 1920 in Musterstadt",
            "directory_listed": True,
            "directory_text": "Schießsport für alle ab zwölf Jahren",
            "directory_offers": "Luftgewehr, Bogen, Jugend",
            "notice_text": "Schützenfest am Wochenende",
            "notice_from": heute.isoformat(),
            "notice_until": (heute + datetime.timedelta(days=7)).isoformat(),
            "notice_date": (heute + datetime.timedelta(days=5)).isoformat(),
            "header_image": nummern[0] if nummern else None,
            "header_image_narrow": nummern[-1:] or None,
            "image_hosts": ["bilder.example.org"],
            # Festzeit (webseite-individueller W8)
            "seasons": [
                {
                    "name": "Schützenfest",
                    "start": (heute + datetime.timedelta(days=30)).isoformat(),
                    "end": (heute + datetime.timedelta(days=33)).isoformat(),
                    "design": "festive",
                    "style": {"font": "festive"},
                    "header_image": nummern[:1],
                    "notice": "Wir feiern Schützenfest!",
                    "preview": True,
                }
            ],
        },
    )
    sende.fertig()


def anmeldungen(vorstand: Client, mitglied: Client, club, access) -> int:
    """Öffentliche Veranstaltung mit Anmeldung, Preisen, Leihmaterial und Scanlinks. Zwei Plätze mit
    Warteliste: Ein Gast und das Prüfmitglied belegen sie, danach warten ein Gast des Mitglieds,
    ein weiterer Gast und noch ein Gast des Mitglieds. Der erste Gast wird abgemeldet (Gebühr),
    der Gast des Mitglieds rückt nach (kostenfrei abmelden bis …); das Mitglied meldet sich
    selbst ab (Gebühr), der nächste Gast rückt nach."""
    sende = Sender(vorstand, club)
    termin = sende(
        "post",
        "events/",
        {
            "title": "Vereinsausflug",
            "starts_at": _bald(40),
            "ends_at": _bald(40.3),
            "visibility": "public",
        },
    )
    url = f"events/{termin['id']}/registration/"
    einnahme = next(k for k in sende("get", "finance/categories/") if k["kind"] == "income")
    sende(
        "put",
        url,
        {
            "category": einnahme["id"],
            "opens_at": _bald(-1),
            "closes_at": _bald(30),
            "capacity": 2,
            "waitlist": True,
            "public": True,
            "guests_allowed": True,
            "expire_unpaid_days": 14,
            "cancel_rules": [{"days": 10, "percent": 50}],
            "cancel_fee_fixed": "5.00",
            "prices": [
                {
                    "name": "Erwachsene",
                    "applies": "all",
                    "age_from": 15,
                    "capacity": 40,
                    "steps": [
                        {"name": "Frühbucher", "amount": "25.00", "until_date": _bald(10)[:10]},
                        {"name": "Kontingent", "amount": "27.00", "until_count": 30},
                        {"name": "Normal", "amount": "29.00"},
                    ],
                },
                {"name": "Kinder bis 14", "age_to": 14, "steps": [{"amount": "0"}]},
                {
                    "name": "Vereinsjugend",
                    "steps": [
                        {"name": "Kontingent", "amount": "10.00", "until_count": 5},
                        {"name": "Spät", "amount": "12.00", "until_date": _bald(20)[:10]},
                        {"name": "Normal", "amount": "15.00"},
                    ],
                },
                {
                    "name": "Gäste",
                    "applies": "guests",
                    "vat_rate": "19.00",
                    "steps": [{"amount": "35.00"}],
                },
            ],
            "addons": [
                {
                    "name": "Busfahrt",
                    "per": "person",
                    "choices": [
                        {"name": "Busfahrt", "amount": "12.00", "capacity": 20, "vat_rate": "7.00"}
                    ],
                },
            ],
            "questions": [
                {"text": "Tischwunsch", "kind": "text", "per": "registration"},
                {"text": "Essen", "kind": "choice", "choices": ["Fleisch", "Vegetarisch"]},
            ],
        },
    )
    sende("post", f"{url}scan-links/", {"label": "Eingang Nord"})
    material = sende("post", f"{url}materials/", {"name": "Warnweste", "returnable": True})
    if material:
        sende("post", f"{url}scan-links/", {"label": "Ausgabe", "material": material["id"]})
    stand = sende("get", url) or {}
    bus = next(iter((stand.get("offer") or stand).get("addons") or []), None)
    if bus:
        sende("post", f"{url}scan-links/", {"label": "Bus", "addon": bus["id"]})
    sende("post", "qualification-types/", {"name": "Fahrtenbegleitung"})
    sende.fertig()
    eigene = Sender(mitglied, club)
    portal = f"/api/portal/{access.pk}/events/{termin['id']}/registration/"
    angebot = eigene("get", portal)
    preise = {p["name"]: p["id"] for p in angebot["offer"]["prices"]} if angebot else {}

    def gast(name: str) -> dict:
        return {"name": name, "price_id": preise.get("Gäste")}

    def vorstand_meldet(name: str):
        return sende("post", f"{url}list/", {"name": name, "persons": [gast(name)]})

    def mitglied_meldet(person: dict):
        return eigene("post", portal, {"persons": [person]})

    if angebot:
        vorstand_meldet("Gerd Gast")
        mitglied_meldet({"membership_id": access.membership_id, "price_id": preise["Erwachsene"]})
        mitglied_meldet(gast("Greta Gast"))
        vorstand_meldet("Gustav Gast")
        mitglied_meldet(gast("Gina Gast"))
        sende.fertig()
        eigene.fertig()
        liste = sende("get", url) or {}
        anmeldungen = liste.get("registrations") or []
        erste = next((r for r in anmeldungen if r.get("name") == "Gerd Gast"), None)
        if erste:
            sende("post", f"{url}{erste['id']}/cancel/", {"reason": "verhindert"})
        meine = (eigene("get", portal) or {}).get("mine") or []
        eigen = [r for r in meine if "Gast" not in r.get("name", "")]
        selbst = next((r for r in eigen if r.get("status") == "registered"), None)
        if selbst:
            eigene("post", f"{portal}{selbst['id']}/cancel/", {})
        # Material an die erste verbindlich angemeldete Person ausgeben
        brett = sende("get", f"{url}materials/") or {}
        if material and brett.get("rows"):
            for schritt in ("out", "return"):
                sende(
                    "post",
                    f"{url}materials/handout/",
                    {
                        "participant": brett["rows"][0]["id"],
                        "material": material["id"],
                        "action": schritt,
                    },
                )
    sende.fehler += eigene.fehler
    sende.fertig()
    return termin["id"]


def spenden(vorstand: Client, club, mitglied: int) -> int:
    """Buchungen und Zweckbindung wie im Bereich Finanzen, dazu Einstellungen mit Bescheid,
    eine bestätigte und eine offene Spende; liefert das Jahr."""
    feldabgleich_finanzen.fuelle(vorstand, club)
    sende = Sender(vorstand, club)
    heute = timezone.localdate()
    sende(
        "put",
        "finance/donation-settings/",
        {
            "enabled": True,
            "purposes": "des traditionellen Brauchtums einschließlich des Schützenwesens",
            "notice": "exemption",
            "notice_date": (heute - datetime.timedelta(days=400)).isoformat(),
            "tax_office": "Musterstadt",
            "tax_number": "122/5701/0000",
            "assessment_period": "2022 bis 2024",
            "place": "Musterstadt",
        },
    )
    spende = {
        "date": heute.replace(day=1).isoformat(),
        "amount": "100.00",
        "donor_name": "Max Muster",
        "donor_address": "Musterweg 1\n12345 Musterstadt",
    }
    bestaetigt = sende("post", "finance/donations/", spende)
    zweck = (sende("get", "finance/earmarks/") or [{}])[0].get("id")
    sende(
        "post",
        "finance/donations/",
        {**spende, "donor_name": "Erika Beispiel", "earmark": zweck, "membership": mitglied},
    )
    sende("post", "finance/donations/import/", {"year": heute.year}, erwartet=(200, 201))
    sende("post", "finance/donation-statements/", {"donations": [bestaetigt["id"]]})
    sende.fertig()
    return heute.year


def geschaeftspartner(vorstand: Client, club, access) -> int:
    """Ein Sponsor mit eigenem Feld, Wert und Vertrag; liefert seine Nummer."""
    sende = Sender(vorstand, club)
    partner = sende(
        "post",
        "billing/partners/",
        {
            "details": {"name": "Musterbrauerei GmbH", "email": "info@musterbrauerei.example"},
            "roles": ["supplier", "customer"],
            "payment_terms_days": 14,
            "first_contact_on": timezone.localdate().replace(month=1, day=1).isoformat(),
            "membership": access.membership_id,
            "liaison": access.membership_id,
        },
    )
    sende(
        "post",
        f"billing/partners/{partner['id']}/contacts/",
        {"first_name": "Bea", "last_name": "Brauer", "email": "bea@musterbrauerei.example"},
    )
    feld = sende(
        "post",
        "billing/partner-fields/",
        {"label": "Sponsorstufe", "field_type": "choice", "choices": ["Gold", "Silber"]},
    )
    sende("put", f"billing/partners/{partner['id']}/fields/", {"values": {str(feld["id"]): "Gold"}})
    sende(
        "post",
        f"billing/partners/{partner['id']}/agreements/",
        {
            "kind": "contract",
            "title": "Bandenwerbung",
            "start": timezone.localdate().replace(month=1, day=1).isoformat(),
            "end": timezone.localdate().replace(month=12, day=31).isoformat(),
            "notice_days": 90,
            "auto_renew": True,
            "remind_days": 30,
        },
    )
    sende.fertig()
    return partner["id"]


def bank(vorstand: Client, club) -> None:
    """Der Demoverein bringt Konten mit; Auszüge folgen im nächsten Schritt."""


def _partei(name: str) -> dict:
    return {
        "name": name,
        "street": "Musterstraße 1",
        "postcode": "12345",
        "city": "Musterstadt",
        "country": "DE",
        "email": "rechnung@example.org",
        "vat_id": "DE123456789",
        "tax_number": "",
        "contact": "Alex Beispiel",
        "phone": "+49 30 123456",
    }


def erechnungen(vorstand: Client, club, access) -> int:
    """Zwei Entwürfe elektronischer Rechnungen an einen Geschäftspartner; liefert die Nummer
    des ersten. Festschreiben braucht die E-Rechnungsprüfung (nur im Docker-Abbild)."""
    sende = Sender(vorstand, club)
    kaeufer = _partei("Veranstalter Beispiel")
    partner = sende(
        "post",
        "billing/partners/",
        {
            "name": kaeufer["name"],
            "details": kaeufer,
            "roles": ["customer"],
            "payment_terms_days": 30,
            "first_contact_on": timezone.localdate().replace(month=1, day=1).isoformat(),
            "membership": access.membership_id,
            "liaison": access.membership_id,
        },
    )
    einnahme = next(k for k in sende("get", "finance/categories/") if k["kind"] == "income")
    heute = timezone.localdate()
    daten = {
        "partner": partner["id"],
        "payment_category": einnahme["id"],
        "date": heute.isoformat(),
        "due_date": (heute + datetime.timedelta(days=14)).isoformat(),
        "subject": "Musikalische Begleitung",
        "seller": _partei("Schützenverein Musterstadt"),
        "buyer": kaeufer,
        "buyer_reference": "AUFTRAG-1",
        "service_start": heute.isoformat(),
        "service_end": heute.isoformat(),
        "iban": "DE89370400440532013000",
        "lines": [
            {
                "text": "Musikalische Begleitung",
                "quantity": "3",
                "unit_price": "100.00",
                "tax_category": "S",
                "tax_rate": "19",
                "allowance": "10.00",
                "charge": "5.00",
                "adjustment_reason": "Vereinbarter Nachlass und Anfahrt",
            },
        ],
    }
    rechnung = sende("post", "billing/electronic/", daten)
    sende("post", "billing/electronic/", {**daten, "subject": "Entwurf"})
    sende.fertig()
    return rechnung["id"]


def qualifikationen(vorstand: Client, club, access) -> None:
    """Eine Befähigung mit Ablauf beim Prüfmitglied."""
    sende = Sender(vorstand, club)
    art = sende("post", "qualification-types/", {"name": "Erste Hilfe"})
    sende(
        "post",
        f"members/{access.membership_id}/qualifications/",
        {
            "kind": art["id"],
            "acquired_on": (timezone.localdate() - datetime.timedelta(days=60)).isoformat(),
        },
    )
    sende.fertig()


def fotos(vorstand: Client, club, access) -> None:
    """Ein Link, über den das Mitglied sein Foto hochladen kann."""
    sende = Sender(vorstand, club)
    sende("post", f"members/{access.membership_id}/photo-links/", {})
    sende.fertig()


def austausch(vorstand: Client, club) -> None:
    """Eine gespeicherte Vorlage für den Export."""
    sende = Sender(vorstand, club)
    sende(
        "post",
        "export-templates/",
        {"name": "Geburtstagsliste", "columns": ["last_name", "birth_date"]},
    )
    sende.fertig()


def datenuebernahme(vorstand: Client, club) -> None:
    """Ein Export des ganzen Vereins zur Übernahme in eine andere Instanz."""
    sende = Sender(vorstand, club)
    sende("post", "datatransfer/exports/", {})
    sende.fertig()


def beitragsnachweise(vorstand: Client, club) -> None:
    """Eine Ermäßigung um einen festen Betrag für eine Mitgliedsart, mit Nachfrist."""
    sende = Sender(vorstand, club)
    art = (sende("get", "member-types/") or [{}])[0].get("id")
    sende(
        "post",
        "fee-proofs/discounts/",
        {"name": "Auszubildende", "amount": "12.00", "member_type": art, "grace_days": 14},
    )
    sende.fertig()


def qualifikationen_dauer(vorstand: Client, club) -> None:
    """Eine Befähigung, die nach zwei Jahren erneuert werden muss."""
    sende = Sender(vorstand, club)
    sende("post", "qualification-types/", {"name": "Jugendleiter", "validity_months": 24})
    sende.fertig()


def nextcloud(vorstand: Client, club) -> None:
    """Eine erfundene Nextcloud mit Dienstkonto und Ablage. HUBIplan speichert nur die
    Einstellungen; ohne Kalenderabgleich ruft dabei nichts die Nextcloud selbst auf."""
    sende = Sender(vorstand, club)
    sende(
        "post",
        "nextcloud/",
        {
            "name": "Vereinscloud",
            "base_url": "https://cloud.example.org",
            "service_user": "hubiplan-dienst",
            "service_password": "nur-ein-beispiel",
            "files_enabled": True,
            "files_root": "HUBIplan",
            "files_board_group": "Vorstand",
            "files_retention": {"records": 10},
            "usernames": "max.muster@example.org = mmuster",
        },
    )
    sende.fertig()


def rueckmeldelink(vorstand: Client, club, access) -> list[str]:
    """Zwei Termine mit Rückmeldung per Link aus der Mail: einer mit Ort, Anfahrt, Frist, Plätzen,
    Gästen, Bemerkung und Anhang, einer abgesagt (ohne Frist und Plätze). Liefert die Links des
    Mitglieds; beim ersten antwortet es über den Link."""
    from events import rsvp_link

    from .feldabgleich_mitglieder import _foto

    sende = Sender(vorstand, club)
    voll = sende(
        "post",
        "events/",
        {
            "title": "Sommerfest",
            "starts_at": _bald(20),
            "ends_at": _bald(20.2),
            "visibility": "members",
            "location": "Festplatz",
            "address": "Musterweg 1, 12345 Musterstadt",
            "directions": "Parkplatz hinter der Halle",
            "description": "Mit Kuchen und Musik.",
            "latitude": 51.2,
            "longitude": 6.7,
            "rsvp_enabled": True,
            "rsvp_deadline": _bald(18),
            "rsvp_capacity": 80,
            "rsvp_guests": True,
            "rsvp_maybe": True,
            "rsvp_note": True,
            "rsvp_note_question": "Essenswunsch?",
        },
    )
    abgesagt = sende(
        "post",
        "events/",
        {
            "title": "Herbstwanderung",
            "starts_at": _bald(30),
            "ends_at": _bald(30.2),
            "visibility": "members",
            "rsvp_enabled": True,
        },
    )
    sende.fertig()
    sende("post", f"events/{voll['id']}/attachments/", {"file": _foto()}, multipart=True)
    sende("patch", f"events/{abgesagt['id']}/", {"is_cancelled": True, "cancel_note": "Regen"})
    sende.fertig()
    links = [rsvp_link.token(e["id"], access.membership_id) for e in (voll, abgesagt)]
    antwort = Client().post(
        f"/api/public/rsvp/{links[0]}/",
        {"status": "yes", "guests": 1, "note": "Vegetarisch"},
        content_type="application/json",
    )
    assert antwort.status_code == 200, antwort.content[:300]
    return links


def sicherheit() -> Client:
    """Plattform › Sicherheit: zwei Meldungen des Browsers (Skript und Bild), ein Köder mit einem
    Abruf. Liefert eine angemeldete Person der Plattformverwaltung."""
    import json

    from organizations.models import Organization

    from .factories import give_role, make_user

    person = make_user("plattform@beispiel.example")
    give_role(person, Organization.platform())
    plattform = Client()
    plattform.force_login(person)
    meldungen = [
        (
            {
                "csp-report": {
                    "document-uri": "https://verein.example/finanzen",
                    "effective-directive": "script-src-elem",
                    "blocked-uri": "https://fremd.example/werbung.js",
                }
            },
            "application/csp-report",
        ),
        (
            [
                {
                    "type": "csp-violation",
                    "url": "https://verein.example/termine",
                    "body": {
                        "documentURL": "https://verein.example/termine",
                        "effectiveDirective": "img-src",
                        "blockedURL": "https://bilder.example/a.png",
                    },
                }
            ],
            "application/reports+json",
        ),
    ]
    for daten, art in meldungen:
        antwort = Client().post("/api/csp-report/", json.dumps(daten), content_type=art)
        assert antwort.status_code == 204, antwort.content[:300]
    antwort = plattform.post(
        "/api/platform/decoys/", {"email": "lockvogel@postfach.example"}, "application/json"
    )
    assert antwort.status_code in (200, 201), antwort.content[:300]
    return plattform


def einwilligungen(vorstand: Client, club, membership_id: int) -> None:
    """Einwilligung ins Foto auf Papier mit Datum, später widerrufen und erneut erteilt, dazu ein
    Widerspruch gegen den Namen: so gibt es Verlauf und „seit“."""
    sende = Sender(vorstand, club)
    pfad = f"members/{membership_id}/publication/"
    gestern = (timezone.localdate() - datetime.timedelta(days=30)).isoformat()
    for daten in (
        {"category": "photo", "active": True, "source": "paper", "on": gestern},
        {"category": "photo", "active": False},
        {"category": "photo", "active": True},
        {"category": "name", "active": True},
    ):
        sende("put", pfad, daten)
    sende.fertig()
