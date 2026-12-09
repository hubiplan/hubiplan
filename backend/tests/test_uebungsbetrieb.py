"""Übungsbetrieb: Proben der Musik werden Übungstermine mit Anwesenheit (Modularisierung F3)."""

import datetime

import pytest
from django.utils import timezone

from core.tenancy import tenant_context
from events.models import Event
from music.models import Rehearsal
from tests.vorrat.training import (
    JSON,
    ok,
    setup,  # noqa: F401
)
from training.models import TrainingSession

pytestmark = pytest.mark.django_db


def _termin(org, title):
    start = timezone.now() + datetime.timedelta(days=2)
    return Event.objects.create(
        organization=org, title=title, starts_at=start, ends_at=start + datetime.timedelta(hours=2)
    )


def test_probe_kommt_als_probe_aus_dem_kalender(setup):
    s = setup
    org = s["org"]
    with tenant_context(org.pk):
        probe = _termin(org, "Gesamtprobe")
        Rehearsal.objects.create(organization=org, event=probe)
        abend = _termin(org, "Übungsabend")
    options = ok(s["chef"].get(f"{s['url']}options/"))
    kinds = {e["event"]: e["kind"] for e in options["events"]}
    assert kinds == {probe.pk: "rehearsal", abend.pk: "practice"}
    assert "rehearsal" in {k["value"] for k in options["kinds"]}
    # Als Übungstermin angelegt, zählt die Probe wie jedes Training
    row = next(e for e in options["events"] if e["event"] == probe.pk)
    session = ok(
        s["chef"].post(
            s["url"],
            {
                "event": probe.pk,
                "date": row["date"],
                "title": row["title"],
                "kind": row["kind"],
            },
            content_type=JSON,
        ),
        201,
    )
    assert TrainingSession.objects.get(pk=session["id"]).kind == "rehearsal"
    assert session["kind_label"] == "Probe"
