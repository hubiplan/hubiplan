"""Sicherheitsprüfung 29.11.2026: Schlüssel gehört zum Verein (H-08), Protokoll und
Postausgang ohne Namen (M-12). Nur erfundene Daten."""

import datetime

import pytest
from django.db import connection
from django.utils import timezone

from audit.log import describe, record
from core.tenancy import rls_bypass
from members.models import ContactDetails
from outbox.models import OutgoingMail
from outbox.purge import SUBJECT_EMPTIED, purge_sent

from .factories import make_member


@pytest.mark.django_db
def test_chiffrat_eines_anderen_vereins_ist_nicht_lesbar(orgs):
    erika = make_member(orgs["c"], "Erika", "Muster")
    anna = make_member(orgs["a"], "Anna", "Bund")
    with rls_bypass():
        fremd = ContactDetails.objects.get(person=erika.person)
        ziel = ContactDetails.objects.get(person=anna.person)
    with connection.cursor() as cursor:
        cursor.execute(
            "UPDATE members_contactdetails SET street = "
            "(SELECT street FROM members_contactdetails WHERE id = %s) WHERE id = %s",
            [fremd.pk, ziel.pk],
        )
    with rls_bypass():
        assert ContactDetails.objects.get(pk=ziel.pk).street == ""
        # Der eigene Wert und die übrigen Felder bleiben lesbar
        assert ContactDetails.objects.get(pk=fremd.pk).street == "Lindenweg 4"
        neu = ContactDetails.objects.select_related("person").get(pk=ziel.pk)
        assert neu.street == ""
        assert neu.person.first_name == "Anna"


@pytest.mark.django_db
def test_protokoll_nennt_personen_nur_mit_nummer(orgs):
    erika = make_member(orgs["c"], "Erika", "Muster")
    entry = record(orgs["c"], None, "update", erika.person, {"Vorname": ["Eri", "Erika"]})
    assert "Erika" not in entry.object_repr
    assert entry.object_repr.endswith(str(erika.person.pk))
    assert "Muster" not in describe(erika)
    # Ohne Personenbezug bleibt der Name
    assert describe(orgs["c"]) == str(orgs["c"])


@pytest.mark.django_db
def test_postausgang_leert_betreff_und_antwort_an(orgs):
    with rls_bypass():
        alt = OutgoingMail.objects.create(
            organization=orgs["c"],
            to="erika@example.org",
            reply_to="kasse@example.org",
            subject="Rechnung für Erika Muster",
            body="Hallo",
            kind="invoice",
            status=OutgoingMail.Status.SENT,
        )
        frisch = OutgoingMail.objects.create(
            organization=orgs["c"],
            to="erika@example.org",
            reply_to="kasse@example.org",
            subject="Rechnung für Erika Muster",
            body="Hallo",
            kind="invoice",
            status=OutgoingMail.Status.SENT,
        )
        OutgoingMail.objects.filter(pk=alt.pk).update(
            created_at=timezone.now() - datetime.timedelta(days=40)
        )
    assert purge_sent() == 1
    with rls_bypass():
        alt.refresh_from_db()
        frisch.refresh_from_db()
    assert (alt.subject, alt.reply_to) == (SUBJECT_EMPTIED, "")
    assert alt.to == "erika@example.org"
    assert frisch.subject == "Rechnung für Erika Muster"
    # Ein zweiter Lauf fasst die geleerte Mail nicht mehr an
    assert purge_sent() == 0


@pytest.mark.django_db
def test_zwei_zeilen_desselben_modells_in_einer_abfrage(orgs):
    """Sicherheitsprüfung 06.12.2026, M-02: Holt eine Abfrage dasselbe Modell zweimal (etwa per
    select_related auf sich selbst), wandelt Django erst beide Zeilen um und baut danach die
    Objekte. Auch der Wert der ersten Zeile wird geprüft."""
    erika = make_member(orgs["c"], "Erika", "Muster")
    anna = make_member(orgs["a"], "Anna", "Bund")
    with rls_bypass():
        fremd = ContactDetails.objects.get(person=erika.person)
        ziel = ContactDetails.objects.get(person=anna.person)
    with connection.cursor() as cursor:
        cursor.execute(
            "UPDATE members_contactdetails SET street = "
            "(SELECT street FROM members_contactdetails WHERE id = %s) WHERE id = %s",
            [fremd.pk, ziel.pk],
        )
    fields = ContactDetails._meta.concrete_fields
    names = [f.attname for f in fields]
    zeilen = []
    with connection.cursor() as cursor:
        for pk in (ziel.pk, fremd.pk):
            # Spaltennamen kommen aus dem Modell
            sql = f"SELECT {', '.join(names)} FROM members_contactdetails WHERE id = %s"  # noqa: S608
            cursor.execute(sql, [pk])
            zeilen.append(cursor.fetchone())
    with rls_bypass():
        umgewandelt = [
            [
                f.from_db_value(v, None, connection) if hasattr(f, "from_db_value") else v
                for f, v in zip(fields, zeile, strict=True)
            ]
            for zeile in zeilen
        ]
        gebaut = [ContactDetails.from_db("default", names, werte) for werte in umgewandelt]
    assert gebaut[0].street == ""
    assert gebaut[1].street == "Lindenweg 4"
