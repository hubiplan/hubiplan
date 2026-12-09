"""Ausgabe an Mitglieder und Wartung für jedes Material (Prüfung der Modularisierung, F4).

Vorher konnte nur die Musikausstattung ausgegeben und gewartet werden. Uniformen der Schützen,
Trikots im Sport oder Schlüssel werden genauso an Mitglieder ausgegeben.
"""

import datetime
import uuid

import pytest
from django.db import connection
from django.db.migrations.executor import MigrationExecutor
from django.utils import timezone

from core.tenancy import rls_bypass, tenant_context
from materials.models import MaterialItem, MaterialLoan, MaterialMaintenance
from tests.vorrat.materials import JSON, material_setup  # noqa: F401
from tests.vorrat.materials import payload as material_payload

from .factories import make_member

pytestmark = pytest.mark.django_db


def _create(client, base, **values):
    result = client.post(base, material_payload(**values), content_type=JSON)
    assert result.status_code in (200, 201), result.content
    return result.json()


def _post(client, url, item_id, **values):
    with rls_bypass():
        version = MaterialItem.objects.get(pk=item_id).version
    return client.post(
        url,
        {"version": version, **values},
        content_type=JSON,
        HTTP_IDEMPOTENCY_KEY=str(uuid.uuid4()),
    )


def test_uniform_an_mitglied_ausgeben_zuruecknehmen_und_warten(material_setup):
    org, user, client, base = material_setup
    member = make_member(org, "Erika", "Beispiel")
    item = _create(client, base, title="Uniformjacke Gr. 52", size="52")
    url = f"{base}{item['id']}/loans/"
    due = (timezone.localdate() + datetime.timedelta(days=30)).isoformat()
    result = _post(client, url, item["id"], action="issue", member=member.pk, due_date=due)
    assert result.status_code == 200, result.content
    # Schon ausgegeben: nicht ein zweites Mal
    again = _post(client, url, item["id"], action="issue", member=member.pk, due_date=due)
    assert again.status_code == 400
    with tenant_context(org.pk):
        row = MaterialItem.objects.get(pk=item["id"])
        assert row.location_kind == "member" and row.member_id == member.pk
        assert row.size == "52"
    data = client.get(url).json()
    assert data["active_loan"] and "Erika" in data["loans"][0]["name"]
    assert data["return_location"]["location_kind"] == "address"
    # Ausgegebenes Material lässt sich nicht löschen
    detail = client.get(f"{base}{item['id']}/").json()
    deleted = client.delete(
        f"{base}{item['id']}/", {"version": detail["version"]}, content_type=JSON
    )
    assert deleted.status_code == 400
    back = _post(
        client,
        url,
        item["id"],
        action="return",
        loan=data["active_loan"],
        restore_location=True,
        condition="limited",
        note="Knopf fehlt",
    )
    assert back.status_code == 200, back.content
    done = _post(
        client,
        url,
        item["id"],
        action="maintenance",
        date=timezone.localdate().isoformat(),
        next_due="2027-06-01",
        condition="ready",
        note="Knopf angenäht",
    )
    assert done.status_code == 200, done.content
    with tenant_context(org.pk):
        row.refresh_from_db()
        assert row.location_kind == "address" and row.condition == "ready"
        assert row.maintenance_due == datetime.date(2027, 6, 1)
        assert MaterialLoan.objects.get(item=row).return_note == "Knopf fehlt"
        assert MaterialMaintenance.objects.get(item=row).note == "Knopf angenäht"
    history = client.get(f"{base}{item['id']}/history/").json()
    assert history[0]["action"] == "loan_maintenance" and history[0]["can_undo"] is False


def test_gast_mit_namen_und_ohne_mitgliederrecht_kein_name(material_setup, api):
    from .factories import give_role, make_user

    org, user, client, base = material_setup
    item = _create(client, base, title="Trikot Nr. 7")
    url = f"{base}{item['id']}/loans/"
    due = (timezone.localdate() + datetime.timedelta(days=3)).isoformat()
    assert _post(client, url, item["id"], action="issue", due_date=due).status_code == 400
    result = _post(client, url, item["id"], action="issue", name="Gastspielerin", due_date=due)
    assert result.status_code == 200, result.content
    with tenant_context(org.pk):
        row = MaterialItem.objects.get(pk=item["id"])
        assert row.location_kind == "unknown" and "Gastspielerin" in row.location_note
    member = make_member(org, "Max", "Muster")
    item2 = _create(client, base, title="Trikot Nr. 8")
    url2 = f"{base}{item2['id']}/loans/"
    assert (
        _post(client, url2, item2["id"], action="issue", member=member.pk, due_date=due).status_code
        == 200
    )
    reader = make_user("material-lesen@example.org")
    give_role(reader, org, permissions=["material.view"], name="Material lesen")
    data = api(reader).get(url2).json()
    assert data["loans"][0]["name"] == "Mitglied" and data["return_location"] is None


def test_ausgabe_bleibt_beim_loeschen_des_mitglieds(material_setup):
    org, user, client, base = material_setup
    member = make_member(org, "Erika", "Beispiel")
    item = _create(client, base, title="Schlüssel Vereinsheim")
    url = f"{base}{item['id']}/loans/"
    due = (timezone.localdate() + datetime.timedelta(days=3)).isoformat()
    assert (
        _post(client, url, item["id"], action="issue", member=member.pk, due_date=due).status_code
        == 200
    )
    member.purged_at = timezone.now()
    member.save()
    with tenant_context(org.pk):
        loan = MaterialLoan.objects.get(item_id=item["id"])
        assert loan.member_id is None
    assert client.get(url).json()["loans"][0]["name"] == "Gelöschtes Mitglied"


OLD = [("music", "0025_partner_aus_partners"), ("materials", "0006_anlage_am_ort")]


@pytest.mark.langsam
@pytest.mark.django_db(transaction=True)
@pytest.mark.migration
def test_umzug_der_musikausstattung():
    """Die Migration übernimmt Ausgaben, Wartungen, Größe und Fälligkeit ins Material."""
    executor = MigrationExecutor(connection)
    executor.migrate(OLD)
    try:
        ids = _alte_daten(executor.loader.project_state(OLD).apps)
    finally:
        executor = MigrationExecutor(connection)
        executor.migrate(executor.loader.graph.leaf_nodes())
    with rls_bypass():
        item = MaterialItem.objects.get(pk=ids["item"])
        assert item.size == "B" and item.maintenance_due == datetime.date(2027, 1, 1)
        loans = {loan.borrower_name: loan for loan in MaterialLoan.objects.filter(item=item)}
        assert set(loans) == {"", "Gast Muster"}
        assert loans[""].member_id == ids["membership"] and loans[""].returned_at
        assert loans["Gast Muster"].returned_at is None
        assert loans["Gast Muster"].issued_at.year == 2026
        assert loans["Gast Muster"].note == "Mit Koffer"
        assert MaterialMaintenance.objects.get(item=item).note == "Ventil geölt"


def _alte_daten(apps) -> dict:
    Organization = apps.get_model("organizations", "Organization")
    Person = apps.get_model("members", "Person")
    Membership = apps.get_model("members", "Membership")
    MaterialItem = apps.get_model("materials", "MaterialItem")
    Musician = apps.get_model("music", "Musician")
    Equipment = apps.get_model("music", "Equipment")
    Loan = apps.get_model("music", "EquipmentLoan")
    Maintenance = apps.get_model("music", "EquipmentMaintenance")
    with rls_bypass():
        platform = Organization.objects.filter(type="platform").first() or (
            Organization.objects.create(name="Plattform", type="platform")
        )
        club = Organization.objects.create(name="Kapelle", type="club", parent=platform)
        person = Person.objects.create(
            first_name="Erika",
            last_name="Muster",
            birth_date=datetime.date(1980, 5, 17),
            scope=club,
        )
        membership = Membership.objects.create(organization=club, scope=club, person=person)
        item = MaterialItem.objects.create(
            organization=club,
            title="Tuba",
            description="B-Tuba",
            location_kind="address",
            address={"city": "Musterstadt"},
        )
        piece = Equipment.objects.create(
            organization=club,
            item=item,
            kind="instrument",
            instrument="Tuba",
            size="B",
            maintenance_due=datetime.date(2027, 1, 1),
        )
        member = Musician.objects.create(organization=club, membership=membership)
        guest = Musician.objects.create(organization=club, name="Gast Muster")
        Loan.objects.create(
            organization=club,
            equipment=piece,
            musician=member,
            due_date=datetime.date(2026, 6, 1),
            returned_at=timezone.now(),
            issue_condition="ready",
        )
        Loan.objects.create(
            organization=club,
            equipment=piece,
            musician=guest,
            due_date=datetime.date(2026, 12, 31),
            issue_condition="ready",
            note="Mit Koffer",
        )
        Maintenance.objects.create(
            organization=club,
            equipment=piece,
            date=datetime.date(2026, 11, 1),
            condition="ready",
            note="Ventil geölt",
        )
    return {"item": item.pk, "membership": membership.pk}
