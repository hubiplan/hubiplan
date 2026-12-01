"""Scheibenkatalog und Trefferpunkte (Schießscheiben Schritt 1).

- ``GET competitions/targets/``: Scheiben, Wertungsarten und Gleichstandsregeln für die
  Oberfläche (zum Auswählen und später zum Zeichnen der Scheibe).
- ``GET/PUT competitions/<id>/hits/``: Treffer eines Starters in einer Einzelwertung lesen
  bzw. ersetzen. Mit Wertungsart Ringe, Zehntel oder Teiler rechnet HUBIplan daraus den
  Wert des Starters; bei „frei“ bleiben die Treffer nur Angabe.
- ``POST competitions/<id>/photo/`` (und über den Standzugang): Treffer auf einem Foto der
  Scheibe vorschlagen (Schritt 4). Das Foto wird nur im Speicher ausgewertet, nie
  gespeichert; gespeichert wird erst, was jemand im Antipp-Bild bestätigt.
- ``GET/PATCH/DELETE competitions/photo-samples/``: Einwilligung des Vereins, bestätigte
  Spiegelausschnitte zu sammeln, und Löschen aller gesammelten (Schritt 6, ``samples.py``).
"""

from __future__ import annotations

from django.core.cache import cache
from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework.exceptions import Throttled, ValidationError
from rest_framework.parsers import MultiPartParser
from rest_framework.response import Response
from rest_framework.views import APIView

from audit.log import record

from . import samples, services, targets, tiebreak
from .hits import hits_data, recompute, set_hits
from .models import Hit, PhotoSample, PhotoSampleConsent, Scoring, Starter
from .views import _Mixin

MAX_PHOTO_BYTES = 15 * 1024 * 1024
PHOTO_RATE = (60, 600)  # Fotos je 10 Minuten (je Konto bzw. Standzugang)


class TargetCatalogView(_Mixin, APIView):
    manage_only = False

    def get(self, request, org_id: int):
        available = targets.available_facilities(self.org)
        return Response(
            {
                "targets": targets.catalog(),
                "infrastructure_configured": available is not None,
                "recommended_targets": [
                    key
                    for key, facilities in targets.TARGET_FACILITIES.items()
                    if available is None or set(facilities) & set(available)
                ],
                "facilities": [
                    {"key": key, "discipline": discipline, "distance": distance}
                    for key, (discipline, distance) in targets.FACILITIES.items()
                ],
                "custom": targets.CUSTOM,
                "methods": [{"value": v, "label": label} for v, label in Scoring.Method.choices],
                "tie_breaks": [{"value": k, "label": label} for k, label in tiebreak.CRITERIA],
                "presets": tiebreak.PRESETS,
            }
        )


def recompute_all(org, user, comp, scoring: Scoring) -> None:
    """Nach Änderung von Scheibe, Wertungsart oder gewerteten Schüssen."""
    if comp.status == comp.Status.FINAL:
        return
    ids = set(services.hits_for(scoring).values_list("starter_id", flat=True))
    ids -= set(scoring.scores.filter(from_hits=False).values_list("starter_id", flat=True))
    for starter in Starter.objects.filter(pk__in=ids):
        recompute(org, user, comp, scoring, starter)


class HitsView(_Mixin, APIView):
    """GET ?scoring=&starter=: Treffer mit Wertung; PUT {scoring, starter, hits, source}."""

    manage_only = False

    def _objects(self, comp, data):
        scoring = get_object_or_404(
            Scoring, pk=data.get("scoring"), competition=comp, kind=Scoring.Kind.INDIVIDUAL
        )
        starter = get_object_or_404(Starter, pk=data.get("starter"), competition=comp)
        return scoring, starter

    def get(self, request, org_id: int, competition_id: int):
        comp = self.competition(competition_id)
        scoring, starter = self._objects(comp, request.query_params)
        return Response(hits_data(scoring, starter))

    def put(self, request, org_id: int, competition_id: int):
        comp = self.competition(competition_id)
        scoring, starter = self._objects(comp, request.data)
        return Response(
            set_hits(
                self.org,
                request.user,
                comp,
                scoring,
                starter,
                request.data.get("hits"),
                request.data.get("source"),
                sample_keys=request.data.get("samples"),
            )
        )


# --- Foto (Schritt 4) ---


def photo_rate(key: str) -> None:
    """Fotos kosten Rechenzeit: höchstens ``PHOTO_RATE`` je Konto bzw. Standzugang."""
    key = f"scheibenfoto:{key}"
    count = cache.get(key, 0)
    if count >= PHOTO_RATE[0]:
        raise Throttled(detail=gettext("Zu viele Fotos in kurzer Zeit. Bitte kurz warten."))
    cache.set(key, count + 1, PHOTO_RATE[1])


def detect_photo(comp, data, files) -> dict:
    """Treffer auf dem Foto vorschlagen (nichts wird gespeichert)."""
    scoring = get_object_or_404(
        Scoring, pk=data.get("scoring"), competition=comp, kind=Scoring.Kind.INDIVIDUAL
    )
    target = services.target_of(scoring)
    if target is None:
        raise ValidationError(gettext("Für diese Wertung ist keine Scheibe eingestellt."))
    upload = files.get("photo")
    if upload is None:
        raise ValidationError({"photo": gettext("Bitte ein Foto der Scheibe senden.")})
    if upload.size > MAX_PHOTO_BYTES:
        raise ValidationError({"photo": gettext("Das Foto ist zu groß (höchstens 15 MB).")})
    # erst hier laden: OpenCV braucht Speicher, den nicht jeder Aufruf braucht
    from .vision import detect

    reason = detect.unsupported(target)
    if reason:
        raise ValidationError({"photo": reason})
    collect = samples.enabled(comp.organization)
    try:
        found = detect.detect(upload.read(), target, scoring.shots or None, crops=collect)
    except detect.DetectError as exc:
        raise ValidationError({"photo": str(exc)}) from exc
    return {
        "scoring": scoring.pk,
        "hits": [
            {
                "x": f"{x:.3f}",
                "y": f"{y:.3f}",
                "spot": found.spots[i] if found.spots else None,
                "source": Hit.Source.PHOTO,
            }
            for i, (x, y) in enumerate(found.hits)
        ],
        "needs_review": found.needs_review,
        "note": found.note,
        # nur mit Einwilligung des Vereins: Schlüssel der bereitgelegten Spiegelausschnitte
        "samples": (
            samples.keep(comp.organization, scoring, target, found, detect.PX_PER_MM)
            if collect
            else []
        ),
    }


class PhotoView(_Mixin, APIView):
    """POST (multipart) photo, scoring: Vorschlag ``{hits, needs_review, note}``."""

    manage_only = False
    parser_classes = [MultiPartParser]

    def post(self, request, org_id: int, competition_id: int):
        comp = self.competition(competition_id)
        photo_rate(f"u{request.user.pk}")
        return Response(detect_photo(comp, request.data, request.FILES))


class PhotoSamplesView(_Mixin, APIView):
    """Bestätigte Spiegelausschnitte sammeln (Schritt 6): GET Stand, PATCH {enabled},
    DELETE löscht alle gesammelten Ausschnitte des Vereins."""

    def data(self) -> dict:
        consent = PhotoSampleConsent.objects.filter(organization=self.org).first()
        return {
            "enabled": bool(consent and consent.enabled),
            "changed_at": consent.changed_at if consent else None,
            "count": PhotoSample.objects.filter(organization=self.org).count(),
            "can_manage": self.can_manage,
        }

    def get(self, request, org_id: int):
        return Response(self.data())

    @transaction.atomic
    def patch(self, request, org_id: int):
        value = request.data.get("enabled")
        if not isinstance(value, bool):
            raise ValidationError({"enabled": gettext("Bitte ja oder nein angeben.")})
        consent, _ = PhotoSampleConsent.objects.select_for_update().get_or_create(
            organization=self.org
        )
        if consent.enabled != value:
            record(
                self.org,
                request.user,
                "update",
                consent,
                {
                    "Spiegelausschnitte sammeln": [
                        "nein" if value else "ja",
                        "ja" if value else "nein",
                    ]
                },
            )
            consent.enabled = value
            consent.save()
        return Response(self.data())

    @transaction.atomic
    def delete(self, request, org_id: int):
        count, _ = PhotoSample.objects.filter(organization=self.org).delete()
        if count:
            record(
                self.org,
                request.user,
                "delete",
                PhotoSampleConsent.objects.get_or_create(organization=self.org)[0],
                {"Spiegelausschnitte gelöscht": [str(count), "0"]},
            )
        return Response(self.data())
