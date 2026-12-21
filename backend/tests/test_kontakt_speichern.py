"""„Kontakt speichern“ als vCard (Konzept CardDAV/CalDAV, V1, 21.12.2026)."""

import pytest

from core import vcard
from core.tenancy import rls_bypass
from organizations.models import Organization
from partners.models import BusinessPartner, PartnerContact
from tests.vorrat.geschaeftspartner import (
    JSON,
    base,  # noqa: F401
    c,  # noqa: F401
    club,  # noqa: F401
)
from tests.vorrat.m12_events import cal, member_with_access  # noqa: F401
from tests.vorrat.m13_rsvp import portal

pytestmark = pytest.mark.django_db


def _unfold(body: bytes) -> list[str]:
    return body.decode().replace("\r\n ", "").split("\r\n")


def test_karte_maskiert_und_faltet():
    card = vcard.Card(
        name="Müller, Schmidt; Söhne",
        company=True,
        emails=["info@example.org", "info@example.org", ""],
        phones=["0123 456"],
        address=vcard.Address(street="Hauptstraße 1", postal_code="12345", city="Musterstadt"),
        note="Zeile eins\nZeile zwei " + "x" * 100,
    )
    body = vcard.render([card])
    assert body.endswith(b"\r\n")
    # keine Zeile über 75 Bytes, Folgezeilen beginnen mit Leerzeichen
    assert all(len(line.encode()) <= 75 for line in body.decode().split("\r\n"))
    lines = _unfold(body)
    assert lines[:3] == ["BEGIN:VCARD", "VERSION:3.0", "FN:Müller\\, Schmidt\\; Söhne"]
    assert "N:;;;;" in lines and "X-ABShowAs:COMPANY" in lines
    # doppelte und leere Angaben fallen weg
    assert lines.count("EMAIL;TYPE=INTERNET:info@example.org") == 1
    assert "ADR;TYPE=WORK:;;Hauptstraße 1;Musterstadt;;12345;" in lines
    assert any(line.startswith("NOTE:Zeile eins\\nZeile zwei") for line in lines)


def test_person_ohne_vornamen_und_dateiname():
    lines = _unfold(vcard.render([vcard.Card(name="Erika")]))
    assert "N:Erika;;;;" in lines
    assert vcard.filename("Getränke Beispiel GmbH") == "getr-nke-beispiel-gmbh.vcf"
    assert vcard.filename("") == "kontakt.vcf"


def test_geschaeftspartner_mit_ansprechpartnern(c, base, club):
    data = {
        "details": {
            "name": "Getränke Beispiel GmbH",
            "street": "Am Markt 2",
            "postcode": "12345",
            "city": "Musterstadt",
            "email": "info@getraenke.example",
            "phone": "01234 5678",
            "website": "https://getraenke.example",
        },
        "kind": "company",
    }
    created = c.post(base, data, content_type=JSON)
    assert created.status_code == 201, created.content
    pk = created.json()["id"]
    with rls_bypass():
        partner = BusinessPartner.objects.get(pk=pk)
        PartnerContact.objects.create(
            organization=club,
            partner=partner,
            last_name="Muster",
            first_name="Max",
            function="Vertrieb",
            email="max@getraenke.example",
        )
        PartnerContact.objects.create(
            organization=club,
            partner=partner,
            last_name="Beispiel",
            first_name="Erika",
            is_primary=True,
        )
    response = c.get(f"{base}{pk}/vcard/")
    assert response.status_code == 200
    assert response["Content-Type"].startswith("text/vcard")
    assert 'filename="getr-nke-beispiel-gmbh.vcf"' in response["Content-Disposition"]
    assert response["Cache-Control"] == "private, no-store"
    lines = _unfold(response.content)
    assert lines.count("BEGIN:VCARD") == 3
    assert "ORG:Getränke Beispiel GmbH" in lines and "URL:https://getraenke.example" in lines
    assert "ADR;TYPE=WORK:;;Am Markt 2;Musterstadt;;12345;" in lines
    # Hauptansprechpartner zuerst, mit Firma und Funktion
    names = [line for line in lines if line.startswith("FN:")]
    assert names == ["FN:Getränke Beispiel GmbH", "FN:Erika Beispiel", "FN:Max Muster"]
    assert "TITLE:Vertrieb" in lines and "EMAIL;TYPE=INTERNET:max@getraenke.example" in lines


def test_privatperson_ist_selbst_die_karte(c, base):
    created = c.post(
        base, {"details": {"name": "Erika Beispiel"}, "kind": "person"}, content_type=JSON
    ).json()
    lines = _unfold(c.get(f"{base}{created['id']}/vcard/").content)
    assert "N:Beispiel;Erika;;;" in lines and "X-ABShowAs:COMPANY" not in lines


def test_geschaeftspartner_nur_mit_recht(api, base, c, club):
    from .factories import make_user

    pk = c.post(base, {"details": {"name": "X GmbH"}}, content_type=JSON).json()["id"]
    assert api(make_user("fremd@example.org")).get(f"{base}{pk}/vcard/").status_code in (403, 404)


def test_vereinskontakt_im_mitgliederbereich(api, cal):
    club = cal["a"]
    with rls_bypass():
        Organization.objects.filter(pk=club.pk).update(
            street="Schützenweg 1",
            postal_code="12345",
            city="Musterstadt",
            contact_email="info@verein.example",
            contact_phone="01234 111",
            website="https://verein.example",
        )
    _, user, access = member_with_access(club, "Erika")
    response = api(user).get(f"{portal(access)}club.vcf")
    assert response.status_code == 200
    lines = _unfold(response.content)
    assert "X-ABShowAs:COMPANY" in lines
    assert "EMAIL;TYPE=INTERNET:info@verein.example" in lines
    assert "TEL;TYPE=VOICE:01234 111" in lines
    assert "ADR;TYPE=WORK:;;Schützenweg 1;Musterstadt;;12345;" in lines
    # Fremde Zugänge gehen nicht
    from .factories import make_user

    assert api(make_user("fremd@example.org")).get(f"{portal(access)}club.vcf").status_code in (
        403,
        404,
    )
