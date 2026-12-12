"""Beitrag der App zur Auskunft nach Art. 15 DSGVO (``members/auskunft.py``)."""

from __future__ import annotations

from urllib.parse import urlsplit

from memberaccess.models import PortalAccess
from members import auskunft
from members.auskunft import Anfrage, dump, row

from .models import Device


def _host(url: str) -> str:
    return urlsplit(url).hostname or "" if url else ""


def teil(anfrage: Anfrage) -> dict[str, str | bytes]:
    """Mitgliederzugang, Anmeldekonto und verbundene Geräte der App."""
    access_rows = []
    for access in PortalAccess.objects.filter(**anfrage.mine).select_related("user"):
        user = access.user
        devices = Device.objects.filter(user=user) if user else Device.objects.none()
        access_rows.append(
            {
                "zugang_seit": access.created_at,
                "anmelde_email": user.email if user else None,
                "letzte_anmeldung": user.last_login if user else None,
                "geräte": [
                    {
                        "name": d.name,
                        "plattform": d.platform,
                        "app_version": d.app_version,
                        "verbunden": d.created_at,
                        "zuletzt_gesehen": d.last_seen_at,
                        "abgemeldet": d.revoked_at,
                        "benachrichtigungen": d.push_kind,
                    }
                    for d in devices
                ],
            }
        )
    return {"zugang.json": dump(access_rows)}


def konto(user, org_ids: list[int]) -> list[dict]:
    """Geräte des Kontos mit Benachrichtigungsdienst, nie die Push-Adresse selbst."""
    return [
        {
            **row(d, {"user", "device_key", "admin_key", "device_pq_key", "admin_pq_key"}),
            "benachrichtigungsdienst": _host(d.push_endpoint),
        }
        for d in Device.objects.filter(user=user)
    ]


def register() -> None:
    auskunft.register_part("devices", teil)
    auskunft.register_account_part("geräte", konto)
