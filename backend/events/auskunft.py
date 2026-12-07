"""Beitrag der Termine zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from members import auskunft
from members.auskunft import Anfrage, dump, row

from .models import EventResponse, Ride, RidePassenger, RideRequest


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    files: dict[str, str | bytes] = {}
    membership = anfrage.membership
    files["termine.json"] = dump(
        [
            {"termin": r.event.title, **row(r, {"event", "membership", "organization"})}
            for r in EventResponse.objects.filter(membership=membership).select_related("event")
        ]
    )
    fahrten = [
        {"termin": r.event.title, "rolle": "Fahrer", **row(r, {"event", "driver", "organization"})}
        for r in Ride.objects.filter(driver=membership).select_related("event")
    ]
    fahrten += [
        {"termin": p.ride.event.title, "rolle": "Mitfahrt", "tag": p.ride.date.isoformat()}
        for p in RidePassenger.objects.filter(membership=membership).select_related("ride__event")
    ]
    fahrten += [
        {
            "termin": q.event.title,
            "rolle": "Gesuch",
            **row(q, {"event", "membership", "organization"}),
        }
        for q in RideRequest.objects.filter(membership=membership).select_related("event")
    ]
    if fahrten:
        files["fahrgemeinschaften.json"] = dump(fahrten)
    return files


def register() -> None:
    auskunft.register_part("events", teil)
