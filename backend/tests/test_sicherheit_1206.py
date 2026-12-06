"""Sicherheitsprüfung 06.12.2026 (Fremdprüfung, Befunde M-02, L-01 bis L-03). Nur erfundene
Daten."""

import io
import zipfile

import pytest
from django.core.files.base import ContentFile
from django.http import FileResponse
from django.test import RequestFactory

from core import crypto
from core.filecheck import SafeFileMiddleware
from core.tenancy import rls_bypass
from exchange.models import ImportJob

pytestmark = pytest.mark.django_db


@pytest.fixture
def _private_root(settings, tmp_path):
    settings.PRIVATE_ROOT = tmp_path / "private"


def _job(org, content: bytes, name="liste.csv"):
    job = ImportJob(organization=org, file_name=name)
    job.file.save(name, ContentFile(content), save=False)
    job.save()
    return job


# --- M-02: Datensatz ohne Verein liest nur Dateien mit dem Schlüssel der Plattform ---


@pytest.mark.usefixtures("_private_root")
def test_datei_ohne_verein_braucht_plattformschluessel(orgs, monkeypatch):
    from core import privatefiles

    with rls_bypass():
        fremd = _job(orgs["c"], b"Name;Ort\nErika Muster;Musterstadt\n")
        job = ImportJob.objects.get(pk=fremd.pk)
    monkeypatch.setattr(privatefiles, "org_id_of", lambda instance: None)
    with pytest.raises(crypto.DecryptionError):
        job.file.open("rb")


# --- L-01: Content-Disposition ohne „inline“ wird nicht zerschnitten ---


@pytest.mark.parametrize(
    ("vorher", "nachher"),
    [
        ('filename="liste.bin"', 'attachment; filename="liste.bin"'),
        ('inline; filename="liste.bin"', 'attachment; filename="liste.bin"'),
        (' Inline; filename="liste.bin"', 'attachment; filename="liste.bin"'),
        ("", "attachment"),
        ('attachment; filename="liste.bin"', 'attachment; filename="liste.bin"'),
    ],
)
def test_download_kopfzeile(vorher, nachher):
    def antwort(request):
        response = FileResponse(io.BytesIO(b"x"), content_type="application/octet-stream")
        if vorher:
            response["Content-Disposition"] = vorher
        elif "Content-Disposition" in response:
            del response["Content-Disposition"]
        return response

    response = SafeFileMiddleware(antwort)(RequestFactory().get("/datei"))
    assert response["Content-Disposition"] == nachher


# --- L-02: Fehlerhafte Export-ZIP schließt Archiv und Datei ---


@pytest.mark.usefixtures("_private_root")
def test_kaputte_export_zip_schliesst_datei(orgs, monkeypatch):
    from datatransfer import load

    puffer = io.BytesIO()
    with zipfile.ZipFile(puffer, "w") as archiv:
        archiv.writestr("andere.json", "{}")
    with rls_bypass():
        job = _job(orgs["a"], puffer.getvalue(), "export.zip")
    geoeffnet = []
    # Der Speicher ist ein LazyObject; an der Klasse des eigentlichen Speichers patchen,
    # damit das Zurücksetzen nach dem Test sicher klappt.
    speicher = job.file.storage
    speicher.open  # noqa: B018 - lädt das LazyObject
    klasse = type(getattr(speicher, "_wrapped", speicher))
    original = klasse.open

    def merken(self, name, mode="rb"):
        handle = original(self, name, mode)
        geoeffnet.append(handle)
        return handle

    monkeypatch.setattr(klasse, "open", merken)
    with pytest.raises(load.FileProblem):
        load.open_file(job.file)
    assert geoeffnet and all(handle.closed for handle in geoeffnet)


# --- L-03: Mandat ersetzen gelingt nur ganz ---


def test_neues_mandat_ohne_aeussere_transaktion_ganz_oder_gar_nicht(orgs, board_a, monkeypatch):
    import datetime

    from billing import sepa
    from billing.models import Mandate

    from .factories import make_member

    club = orgs["a"]
    member = make_member(club, "Erika", "Muster")
    daten = {"holder": "Erika Muster", "iban": "DE89370400440532013000", "bic": ""}
    from core.tenancy import tenant_context

    with tenant_context(club.pk):
        alt = sepa.create_mandate(
            club,
            membership=member,
            signed_on=datetime.date(2026, 1, 1),
            source="paper",
            user=board_a,
            **daten,
        )

        def kaputt(*args, **kwargs):
            raise RuntimeError("Datenbank weg")

        monkeypatch.setattr(Mandate.objects, "create", kaputt)
        with pytest.raises(RuntimeError):
            sepa.create_mandate(
                club,
                membership=member,
                signed_on=datetime.date(2026, 2, 1),
                source="paper",
                user=board_a,
                **daten,
            )
        alt.refresh_from_db()
        assert alt.status == Mandate.Status.ACTIVE
