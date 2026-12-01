"""Umfrage per Link aus der Mail beantworten, ohne Anmeldung.

Wie der Rückmeldelink bei Terminen (events/rsvp_link.py): je Mitglied und Umfrage ein
signierter Link. Erst „Absenden“ (POST) speichert; das bloße Öffnen ändert nichts.
"""

from __future__ import annotations

import datetime

from django.core import signing
from rest_framework.response import Response

from organizations.addresses import base_url

from .models import Survey

SALT = "surveys.link"
GRACE = datetime.timedelta(days=30)
RATE = (60, 600)


def token(survey_id: int, membership_id: int) -> str:
    return signing.dumps({"s": survey_id, "m": membership_id}, salt=SALT, compress=True)


def parse(value: str) -> tuple[int, int] | None:
    try:
        data = signing.loads(value, salt=SALT)
    except signing.BadSignature:
        return None
    if not isinstance(data, dict):
        return None
    s, m = data.get("s"), data.get("m")
    if not isinstance(s, int) or not isinstance(m, int):
        return None
    return s, m


def url(survey: Survey, membership_id: int) -> str:
    return f"{base_url(survey.organization)}/umfrage/{token(survey.pk, membership_id)}"


def _no_store(response: Response) -> Response:
    response["Cache-Control"] = "no-store"
    response["Referrer-Policy"] = "no-referrer"
    response["X-Robots-Tag"] = "noindex, nofollow"
    return response
