"""Datenschutz-Werkzeuge: Verzeichnis der Verarbeitungstätigkeiten, Auftragsverarbeiter,
Datenpannen mit 72-Stunden-Frist. Alles erfunden."""

import datetime

import pytest
from django.utils import timezone

from core.tenancy import tenant_context
from partners.models import BusinessPartner, PartnerAgreement

from .factories import give_role, make_user

pytestmark = pytest.mark.django_db
JSON = "application/json"


def ok(resp, code=(200, 201)):
    assert resp.status_code in ((code,) if isinstance(code, int) else code), resp.content
    return resp.json() if resp.content else None


@pytest.fixture
def setup(orgs, api):
    org = orgs["a"]
    org.enabled_modules = sorted({*org.enabled_modules, "members", "finance", "circulars"})
    org.save()
    chef = make_user("vorsitz@example.org", first_name="Erika")
    give_role(chef, org, permissions=["privacy.edit", "partners.view"], name="Vorsitz")
    kasse = make_user("kasse@example.org", first_name="Karl")
    give_role(kasse, org, permissions=["privacy.view"], name="Kassierer")
    fremd = make_user("fremd@example.org")
    give_role(fremd, org, permissions=["members.view"], name="Schriftführer")
    return {
        "org": org,
        "chef": api(chef),
        "kasse": api(kasse),
        "fremd": api(fremd),
        "base": f"/api/orgs/{org.pk}/privacy/",
    }


def test_verzeichnis_aus_modulen(setup):
    s = setup
    data = ok(s["chef"].get(s["base"]))
    keys = [a["key"] for a in data["activities"]]
    assert "members" in keys and "finance" in keys and "circulars" in keys and "accounts" in keys
    # Nicht eingeschaltete Module fehlen
    assert "competitions" not in keys
    assert data["can_edit"] is True and data["settings"]["toms"]
    # Vorschlag ausblenden: für Leser verschwunden, für Bearbeiter als ausgeblendet markiert
    ok(s["chef"].post(f"{s['base']}hide/", {"key": "circulars", "hidden": True}, content_type=JSON))
    rows = {a["key"]: a for a in ok(s["chef"].get(s["base"]))["activities"]}
    assert rows["circulars"]["hidden"] is True
    reader = ok(s["kasse"].get(s["base"]))
    assert reader["can_edit"] is False
    assert "circulars" not in [a["key"] for a in reader["activities"]]
    assert (
        s["chef"]
        .post(f"{s['base']}hide/", {"key": "gibtsnicht", "hidden": True}, content_type=JSON)
        .status_code
        == 400
    )


def test_eigene_taetigkeit_und_angaben(setup):
    s = setup
    a = ok(
        s["chef"].post(
            f"{s['base']}activities/",
            {"title": "Fahrgemeinschaften", "purpose": "Mitfahrten zu Turnieren"},
            content_type=JSON,
        ),
        201,
    )
    assert (
        s["chef"].post(f"{s['base']}activities/", {"title": " "}, content_type=JSON).status_code
        == 400
    )
    a = ok(
        s["chef"].patch(
            f"{s['base']}activities/{a['id']}/",
            {"legal_basis": "Art. 6 Abs. 1 lit. a DSGVO", "version": a["version"]},
            content_type=JSON,
        )
    )
    # Veraltete Fassung
    assert (
        s["chef"]
        .patch(f"{s['base']}activities/{a['id']}/", {"title": "X", "version": 1}, content_type=JSON)
        .status_code
        == 409
    )
    saved = ok(
        s["chef"].put(
            f"{s['base']}settings/",
            {"dpo_name": "Dora Datenschutz", "hoster": "Muster-Hosting GmbH"},
            content_type=JSON,
        )
    )
    assert saved["dpo_name"] == "Dora Datenschutz"
    data = ok(s["chef"].get(s["base"]))
    assert data["settings"]["hoster"] == "Muster-Hosting GmbH"
    assert "Fahrgemeinschaften" in [x["title"] for x in data["activities"]]
    # PDF für jeden, der lesen darf
    pdf = s["kasse"].get(f"{s['base']}?als=pdf")
    assert pdf.status_code == 200 and pdf["Content-Type"] == "application/pdf"
    assert pdf.content.startswith(b"%PDF")
    # Lesen darf nicht schreiben, ohne Recht kein Zugriff
    assert (
        s["kasse"].put(f"{s['base']}settings/", {"toms": "x"}, content_type=JSON).status_code == 403
    )
    assert s["fremd"].get(s["base"]).status_code == 403
    ok(s["chef"].delete(f"{s['base']}activities/{a['id']}/"), 204)


def test_auftragsverarbeiter(setup):
    s = setup
    org = s["org"]
    with tenant_context(org.pk):
        mit = BusinessPartner.objects.create(
            organization=org, name="Muster Mailversand", roles=["processor", "service"]
        )
        BusinessPartner.objects.create(
            organization=org, name="Ohne Vertrag Cloud", roles=["processor"]
        )
        BusinessPartner.objects.create(organization=org, name="Bäckerei", roles=["supplier"])
        PartnerAgreement.objects.create(
            organization=org,
            partner=mit,
            kind=PartnerAgreement.Kind.DPA,
            title="AV-Vertrag",
            start=datetime.date(2026, 1, 1),
        )
    procs = ok(s["chef"].get(s["base"]))["processors"]
    assert [p["name"] for p in procs] == ["Muster Mailversand", "Ohne Vertrag Cloud"]
    assert procs[0]["agreement"]["title"] == "AV-Vertrag" and procs[1]["agreement"] is None


def test_datenpanne_frist_und_abschluss(setup, api):
    s = setup
    base = f"{s['base']}breaches/"
    found = timezone.now() - datetime.timedelta(hours=80)
    b = ok(
        s["chef"].post(
            base,
            {
                "title": "Mitgliederliste falsch verschickt",
                "discovered_at": found.isoformat(),
                "description": "Liste ging an einen falschen Verteiler.",
                "risk": "risk",
            },
            content_type=JSON,
        ),
        201,
    )
    assert b["status"] == "overdue" and b["created_by"]
    # Verschlüsselt gespeichert, im Klartext zurück
    assert ok(s["kasse"].get(f"{base}{b['id']}/"))["description"].startswith("Liste ging")
    # Zukunft und Meldung vor dem Bekanntwerden gehen nicht
    future = (timezone.now() + datetime.timedelta(days=1)).isoformat()
    assert (
        s["chef"].post(base, {"title": "x", "discovered_at": future}, content_type=JSON).status_code
        == 400
    )
    assert (
        s["chef"]
        .patch(
            f"{base}{b['id']}/",
            {"reported_at": (found - datetime.timedelta(hours=1)).isoformat()},
            content_type=JSON,
        )
        .status_code
        == 400
    )
    # Abschließen braucht Meldung oder Begründung
    assert (
        s["chef"].patch(f"{base}{b['id']}/", {"closed": True}, content_type=JSON).status_code == 400
    )
    # Offene Panne steht unter „Zu erledigen“
    tasks = ok(s["chef"].get(f"/api/orgs/{s['org'].pk}/open-tasks/"))["items"]
    assert any(t["kind"] == "breach" and t["highlight"] for t in tasks)
    b = ok(
        s["chef"].patch(
            f"{base}{b['id']}/",
            {"reported_at": timezone.now().isoformat(), "report_reference": "LDI-123"},
            content_type=JSON,
        )
    )
    assert b["status"] == "open"
    b = ok(
        s["chef"].patch(
            f"{base}{b['id']}/", {"closed": True, "version": b["version"]}, content_type=JSON
        )
    )
    assert b["status"] == "closed" and b["closed_at"]
    pdf = s["chef"].get(f"{base}{b['id']}/?als=pdf")
    assert pdf.status_code == 200 and pdf.content.startswith(b"%PDF")
    tasks = ok(s["chef"].get(f"/api/orgs/{s['org'].pk}/open-tasks/"))["items"]
    assert not any(t["kind"] == "breach" for t in tasks)
    # Ohne Risiko: Abschluss ohne Meldung möglich
    low = ok(
        s["chef"].post(
            base,
            {
                "title": "USB-Stick kurz verlegt",
                "discovered_at": timezone.now().isoformat(),
                "risk": "unlikely",
                "closed": True,
            },
            content_type=JSON,
        ),
        201,
    )
    assert low["status"] == "closed"
    # Lesen ja, anlegen nein
    assert s["kasse"].post(base, {"title": "x"}, content_type=JSON).status_code == 403
    assert len(ok(s["kasse"].get(base))["items"]) == 2
    ok(s["chef"].delete(f"{base}{low['id']}/"), 204)


def test_bausteine_des_konzepts(setup):
    """Stufe 3: gemessene Maßnahmen, Löschkonzept mit Löschläufen, Rechte je Rolle."""
    s = setup
    data = ok(s["chef"].get(f"{s['base']}concept/"))
    labels = [m["label"] for m in data["measures"]["operator"]]
    assert "Verschlüsselte Übertragung" in labels and "Sicherung" in labels
    zwei = next(m for m in data["measures"]["club"] if m["label"] == "Zwei-Faktor-Anmeldung")
    assert "bei 0 von 3" in zwei["value"] and zwei["state"] == "hint"
    plan = {d["key"]: d for d in data["deletion"]}
    assert plan["members"]["automatic"] is True
    assert "loeschfrist" in [j["name"] for j in plan["members"]["jobs"]]
    roles = {r["name"]: r for r in data["rights"]["roles"]}
    assert roles["Vorsitz"]["holders"] == 1
    assert roles["Vorsitz"]["levels"].get("privacy") == "edit"
    assert roles["Kassierer"]["levels"].get("privacy") == "view"
    # Nur mit Leserecht
    assert s["fremd"].get(f"{s['base']}concept/").status_code in (403, 404)


def _vertritt(org, name="Vorsitz"):
    from access.models import Role
    from core.tenancy import rls_bypass

    with rls_bypass():
        Role.objects.filter(organization=org, name=name).update(represents=True)


def test_freigabe_des_datenschutzkonzepts(setup, settings):
    """Stufe 4: Gesamt-PDF, Freigabe nur durch Vertreter mit 2FA, Fassungen mit Prüfsumme,
    Bitte um neue Freigabe unter „Zu erledigen“, wenn sich die Angaben ändern."""
    import hashlib

    from allauth.mfa.models import Authenticator

    from access.models import RoleAssignment
    from members.open_tasks import source_tasks
    from privacy import fassungen

    s = setup
    org = s["org"]
    versions = f"{s['base']}concept/versions/"
    # Entwurf als PDF für alle mit Leserecht
    pdf = s["kasse"].get(f"{s['base']}concept/?als=pdf")
    assert pdf.status_code == 200 and pdf["Content-Type"] == "application/pdf"
    # Ohne Vertretung nach § 26 BGB keine Freigabe, auch nicht mit Bearbeitungsrecht
    assert s["chef"].post(versions).status_code == 403
    _vertritt(org)
    state = ok(s["chef"].get(f"{s['base']}concept/"))["approval"]
    assert state["represents"] is True and state["can_approve"] is False
    # Ohne Zwei-Faktor-Anmeldung keine Freigabe
    assert s["chef"].post(versions).status_code == 403
    chef = RoleAssignment.objects.get(organization=org, role__name="Vorsitz").user
    Authenticator.objects.create(user=chef, type=Authenticator.Type.TOTP, data={})
    # Frische Bestätigung verlangt
    settings.MFA_STEP_UP = True
    resp = s["chef"].post(versions)
    assert resp.status_code == 403 and resp.json().get("step_up") == "code"
    settings.MFA_STEP_UP = False
    # Vor der ersten Freigabe die Bitte unter „Zu erledigen“
    perms = {"privacy.view", "privacy.edit"}

    def aufgaben():
        with tenant_context(org.pk):
            found = source_tasks(chef, org, perms)
        return [t for _, _, items in found for t in items if t["kind"] == "privacy_concept"]

    assert aufgaben()[0]["detail"] == "Noch keine Fassung freigegeben"
    v = ok(s["chef"].post(versions), 201)
    assert v["number"] == 1 and v["approved_by"]
    stored = s["kasse"].get(f"{versions}{v['id']}/")
    body = b"".join(stored.streaming_content) if stored.streaming else stored.content
    assert hashlib.sha256(body).hexdigest() == v["checksum"]
    assert aufgaben() == []
    state = ok(s["kasse"].get(f"{s['base']}concept/"))["approval"]
    assert state["latest"]["number"] == 1 and state["changed"] is False
    assert state["can_approve"] is False  # Kassierer vertritt nicht
    # Eine eigene Tätigkeit ändert das Konzept: neue Freigabe nötig
    ok(
        s["chef"].post(
            f"{s['base']}activities/", {"title": "Fotos in der Messenger-Gruppe"}, content_type=JSON
        )
    )
    state = ok(s["chef"].get(f"{s['base']}concept/"))["approval"]
    assert state["changed"] is True
    from django.core.cache import cache

    cache.clear()
    assert aufgaben()[0]["detail"] == "Geändert seit Fassung 1"
    assert ok(s["chef"].post(versions), 201)["number"] == 2
    # Andere Vereine sehen die Fassungen nicht
    assert s["fremd"].get(f"{versions}{v['id']}/").status_code in (403, 404)
    # Nach drei Jahren gelöscht, die jüngste bleibt
    later = timezone.now() + datetime.timedelta(days=4 * 365)
    assert fassungen.purge_old(later) == 1
    with tenant_context(org.pk):
        assert list(
            fassungen.ConceptVersion.objects.filter(organization=org).values_list(
                "number", flat=True
            )
        ) == [2]


def test_verpflichtung_auf_vertraulichkeit(setup):
    """Stufe 4: Jede Person mit Rolle bestätigt einmal; je Rolle abschaltbar; der Stand steht
    bei den Maßnahmen."""
    from access.models import Role, RoleAssignment
    from members.open_tasks import source_tasks
    from privacy.models import ConceptVersion

    s = setup
    org = s["org"]
    pledge = f"{s['base']}pledge/"
    kasse = RoleAssignment.objects.get(organization=org, role__name="Kassierer").user

    def aufgaben(user):
        with tenant_context(org.pk):
            found = source_tasks(user, org, set())
        return [t for _, _, items in found for t in items if t["kind"] == "privacy_pledge"]

    # Vor der ersten Freigabe des Konzepts wird nichts verlangt
    assert ok(s["fremd"].get(pledge))["required"] is False
    assert aufgaben(kasse) == []
    with tenant_context(org.pk):
        ConceptVersion.objects.create(
            organization=org,
            number=1,
            fingerprint="0" * 64,
            approved_at=timezone.now(),
            approved_by_name="Erika Muster",
            pdf=b"%PDF",
            checksum="0" * 64,
        )
    # Auch ohne Recht auf die Datenschutz-Werkzeuge (Schriftführer)
    state = ok(s["fremd"].get(pledge))
    assert state["required"] is True and state["confirmed_at"] is None and state["text"]
    assert aufgaben(kasse)
    ok(s["kasse"].post(pledge), 201)
    assert ok(s["kasse"].get(pledge))["confirmed_at"]
    assert aufgaben(kasse) == []
    concept = ok(s["chef"].get(f"{s['base']}concept/"))
    assert concept["pledge"]["confirmed"] == 1 and concept["pledge"]["required"] == 3
    item = next(
        m for m in concept["measures"]["club"] if m["label"] == "Verpflichtung auf Vertraulichkeit"
    )
    assert item["value"] == "bestätigt von 1 von 3" and item["state"] == "hint"
    # Für den Schriftführer abschalten: nur der Vorsitz fehlt noch
    with tenant_context(org.pk):
        rid = Role.objects.get(organization=org, name="Schriftführer").pk
    ok(
        s["chef"].put(
            f"{s['base']}settings/",
            {"pledge_off_roles": [rid, 999999]},
            content_type=JSON,
        )
    )
    concept = ok(s["chef"].get(f"{s['base']}concept/"))
    assert concept["pledge"]["required"] == 2
    roles = {r["name"]: r["required"] for r in concept["pledge"]["roles"]}
    assert roles["Schriftführer"] is False and roles["Vorsitz"] is True
    assert ok(s["fremd"].get(pledge))["required"] is False
    # Nur Leser dürfen die Rollen nicht umstellen
    assert (
        s["kasse"]
        .put(f"{s['base']}settings/", {"pledge_off_roles": []}, content_type=JSON)
        .status_code
        == 403
    )


def test_vorpruefung_folgenabschaetzung_und_datenschutzbeauftragter(setup):
    """Stufe 6: Anzeichen für hohes Risiko aus den Modulen, keine Entscheidung; Hinweis auf
    § 38 BDSG nach der Zahl der Konten mit Rolle."""
    from qualifications.models import QualificationType

    s = setup
    org = s["org"]
    org.enabled_modules = sorted({*org.enabled_modules, "qualifications", "website"})
    org.save()
    checks = ok(s["chef"].get(f"{s['base']}concept/"))["checks"]
    items = {i["key"]: i for i in checks["dsfa"]["items"]}
    assert items["conduct"]["found"] is False
    assert items["publication"]["found"] is True
    assert "health" not in items  # Modul Anmeldungen nicht eingeschaltet
    with tenant_context(org.pk):
        QualificationType.objects.create(
            organization=org, name="Erweitertes Führungszeugnis", inspection_only=True
        )
    checks = ok(s["chef"].get(f"{s['base']}concept/"))["checks"]
    items = {i["key"]: i for i in checks["dsfa"]["items"]}
    assert items["conduct"]["found"] is True
    assert checks["dsfa"]["found"] == 2
    assert checks["dpo"]["state"] == "info" and "3 Konten" in checks["dpo"]["value"]
    ok(s["chef"].put(f"{s['base']}settings/", {"dpo_name": "Dora Datenschutz"}, content_type=JSON))
    checks = ok(s["chef"].get(f"{s['base']}concept/"))["checks"]
    assert checks["dpo"]["state"] == "ok"
    # Die Hinweise stehen auch im Gesamt-PDF
    assert s["chef"].get(f"{s['base']}concept/?als=pdf").status_code == 200
