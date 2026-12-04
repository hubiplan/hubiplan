"""Sicherheitsprüfung 04.12.2026 (Fremdprüfung, Befunde BE-…). Nur erfundene Daten."""

import pytest
from django.core.files.base import ContentFile

from core import crypto
from core.tenancy import rls_bypass
from exchange.models import ImportJob
from tests.vorrat.virenscan import clamd  # noqa: F401

pytestmark = pytest.mark.django_db


@pytest.fixture
def _private_root(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"


def _job(org, content: bytes, name="liste.csv"):
    job = ImportJob(organization=org, file_name=name)
    job.file.save(name, ContentFile(content), save=False)
    job.save()
    return job


# --- BE-H2: Datei eines anderen Vereins wird nicht entschlüsselt ---


@pytest.mark.usefixtures("_private_root")
def test_untergeschobene_datei_eines_anderen_vereins_bleibt_zu(orgs):
    with rls_bypass():
        fremd = _job(orgs["c"], b"Name;Ort\nErika Muster;Musterstadt\n")
        eigen = _job(orgs["a"], b"Name;Ort\nAnna Bund;Musterdorf\n")
        # Eigene Datei bleibt lesbar
        with ImportJob.objects.get(pk=eigen.pk).file.open("rb") as handle:
            assert b"Anna Bund" in handle.read()
        # Jemand mit Schreibzugriff auf die Datenbank biegt den Dateinamen um
        ImportJob.objects.filter(pk=eigen.pk).update(file=fremd.file.name)
        umgebogen = ImportJob.objects.get(pk=eigen.pk)
        with pytest.raises(crypto.DecryptionError):
            umgebogen.file.open("rb")
        # Ohne Bezug zum Datensatz (Speicher direkt) bleibt das Lesen wie bisher möglich
        assert b"Erika" in fremd.file.storage.open(fremd.file.name).read()


def test_inhaber_wird_bei_only_nachgelesen(orgs):
    from django.db import connection

    from members.models import ContactDetails

    from .factories import make_member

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
        # Ohne organization_id geladen: früher blieb der Wert dann ungeprüft lesbar
        nur = ContactDetails.objects.only("pk", "street").get(pk=ziel.pk)
        assert nur.street == ""
        assert ContactDetails.objects.only("pk", "street").get(pk=fremd.pk).street == (
            "Lindenweg 4"
        )


# --- BE-M2: zu große Datei in der Quarantäne wird nicht alle 10 Minuten erneut gesendet ---


@pytest.mark.usefixtures("_private_root")
def test_zu_grosse_datei_in_quarantaene_wird_nur_einmal_angefasst(clamd, settings, orgs):  # noqa: F811
    from core import virenscan
    from core.models import QuarantinedFile
    from core.privatefiles import private_storage

    settings.VIRUS_SCAN_REQUIRED = True
    settings.CLAMD_MAX_BYTES = 1024
    with crypto.owner(orgs["a"].pk):
        name = private_storage().save("quarantaene/gross.bin", ContentFile(b"x" * 5000))
    virenscan.hold(name, orgs["a"].pk, "gross.bin")
    assert virenscan.recheck_quarantine()["waiting"] == 1
    item = QuarantinedFile.objects.get()
    assert item.signature and item.attempts == 1 and item.status == "pending"
    # Weitere Läufe: weiter gesperrt, ohne die Datei erneut zu lesen oder zu senden
    assert virenscan.recheck_quarantine()["waiting"] == 1
    assert QuarantinedFile.objects.get().attempts == 1
    assert clamd.scanned == []


# --- BE-M4: Nextcloud-Anbindung wieder einschalten oder löschen nur mit frischer Bestätigung ---


def test_nextcloud_einschalten_und_loeschen_brauchen_bestaetigung(api, orgs, board_a, settings):
    from oidc.models import Client
    from tests.vorrat.nextcloud_anmeldung import make_client

    client, _secret = make_client(orgs["a"])
    with rls_bypass():
        Client.objects.filter(pk=client.pk).update(is_active=False)
    url = f"/api/orgs/{orgs['a'].pk}/nextcloud/{client.pk}/"
    settings.MFA_STEP_UP = True
    resp = api(board_a).patch(url, {"is_active": True}, content_type="application/json")
    assert resp.status_code == 403 and resp.json().get("step_up"), resp.content
    resp = api(board_a).delete(url)
    assert resp.status_code == 403 and resp.json().get("step_up"), resp.content
    with rls_bypass():
        assert Client.objects.filter(pk=client.pk, is_active=False).exists()
    # Abschalten bleibt ohne Bestätigung möglich
    with rls_bypass():
        Client.objects.filter(pk=client.pk).update(is_active=True)
    resp = api(board_a).patch(url, {"is_active": False}, content_type="application/json")
    assert resp.status_code == 200, resp.content
