"""Treffer auf einer Scheibe speichern und das Ergebnis daraus neu berechnen."""

from __future__ import annotations

from decimal import Decimal, InvalidOperation

from django.db import transaction
from django.utils.translation import gettext
from rest_framework.exceptions import ValidationError

from audit.log import diff, record, snapshot

from . import samples, services, targets
from .models import Hit, Scoring, Starter
from .starters import _open_for_entries, set_score

# Treffer weiter draußen sind sicher Tippfehler (größte Scheibe: 50 cm)
MAX_MM = Decimal(1000)


MAX_HITS = 200


def _coord(raw, field: str) -> Decimal:
    try:
        value = Decimal(str(raw).replace(",", ".").strip())
    except (InvalidOperation, AttributeError) as exc:
        raise ValidationError(
            {"hits": gettext("{field}: Bitte eine Zahl angeben.").format(field=field)}
        ) from exc
    if not value.is_finite() or abs(value) > MAX_MM:
        raise ValidationError(
            {"hits": gettext("{field}: Treffer liegt außerhalb der Scheibe.").format(field=field)}
        )
    return value.quantize(Decimal("0.001"))


def hits_data(scoring: Scoring, starter: Starter) -> dict:
    hits = list(services.hits_for(scoring).filter(starter=starter).order_by("number"))
    values = services.shot_values(scoring, hits)
    method = scoring.method
    counted = targets.counted_shots(
        method if method != targets.METHOD_FREE else targets.METHOD_RINGS,
        values,
        scoring.counted_shots or None,
    )
    counted_ids = {id(v) for v in counted}
    total = (
        targets.total(method, values, scoring.counted_shots or None)
        if method != targets.METHOD_FREE
        else None
    )
    return {
        "scoring": scoring.pk,
        "starter": starter.pk,
        "target": scoring.target,
        "method": method,
        "hits": [
            {
                "number": h.number,
                "x": str(h.x),
                "y": str(h.y),
                "spot": h.spot,
                "source": h.source,
                **(v.as_dict() if v else {}),
                "counted": id(v) in counted_ids if v else False,
            }
            for h, v in zip(hits, values or [None] * len(hits), strict=True)
        ],
        "total": None if total is None else str(total),
    }


@transaction.atomic
def set_hits(
    org,
    user,
    comp,
    scoring: Scoring,
    starter: Starter,
    raw,
    source=None,
    at=None,
    sample_keys=None,
) -> dict:
    """Treffer eines Starters ersetzen; Wert neu rechnen (außer bei „frei“).

    ``at``: Zeitpunkt der Eingabe auf dem Gerät (Standmodus offline). Wurden die Treffer
    auf dem Server danach geändert, gilt die spätere Eingabe; zurück kommt dann der
    gültige Stand mit ``conflict``. ``sample_keys``: bereitgelegte Spiegelausschnitte vom
    Foto, die mit diesen bestätigten Treffern gesammelt werden (nur mit Einwilligung)."""
    from .models import Competition

    comp = Competition.objects.select_for_update().get(pk=comp.pk)
    scoring.refresh_from_db()
    _open_for_entries(comp)
    if scoring.program_id:
        from .models import ShootingProgram

        ShootingProgram.objects.select_for_update().get(pk=scoring.program_id)
    if scoring.kind != Scoring.Kind.INDIVIDUAL:
        raise ValidationError(gettext("Treffer gibt es nur in Einzelwertungen."))
    if services.target_of(scoring) is None:
        raise ValidationError(gettext("Für diese Wertung ist keine Scheibe eingestellt."))
    if not isinstance(raw, list):
        raise ValidationError({"hits": gettext("Bitte eine Liste von Treffern senden.")})
    limit = scoring.shots or MAX_HITS
    if len(raw) > limit:
        raise ValidationError(
            {"hits": gettext("Höchstens {limit} Treffer je Schütze.").format(limit=limit)}
        )
    src = source or Hit.Source.TAP
    if src not in Hit.Source.values:
        raise ValidationError({"source": gettext("Unbekannte Quelle.")})
    wanted = []
    for n, item in enumerate(raw, start=1):
        if not isinstance(item, dict):
            raise ValidationError({"hits": gettext("Ungültiger Treffer.")})
        spot = item.get("spot")
        if spot not in (None, ""):
            try:
                spot = int(spot)
            except (TypeError, ValueError) as exc:
                raise ValidationError({"hits": gettext("Ungültiger Spiegel.")}) from exc
            if spot < 1 or spot > 20:
                raise ValidationError({"hits": gettext("Ungültiger Spiegel.")})
        else:
            spot = None
        wanted.append(
            {
                "number": n,
                "x": _coord(item.get("x"), f"Schuss {n}"),
                "y": _coord(item.get("y"), f"Schuss {n}"),
                "spot": spot,
                "source": item.get("source") if item.get("source") in Hit.Source.values else src,
            }
        )
    existing = {
        h.number: h for h in services.hits_for(scoring).select_for_update().filter(starter=starter)
    }
    if at is not None and existing and max(h.updated_at for h in existing.values()) > at:
        same = len(existing) == len(wanted) and all(
            (existing[w["number"]].x, existing[w["number"]].y) == (w["x"], w["y"])
            for w in wanted
            if w["number"] in existing
        )
        if not same:
            return {**hits_data(scoring, starter), "conflict": True}
    for w in wanted:
        h = existing.pop(w["number"], None)
        if h is None:
            h = Hit.objects.create(organization=org, scoring=scoring, starter=starter, **w)
            record(org, user, "create", h, diff({}, snapshot(h)))
            continue
        before = snapshot(h)
        for k, v in w.items():
            setattr(h, k, v)
        h.save()
        changes = diff(before, snapshot(h))
        if changes:
            record(org, user, "update", h, changes)
    for h in existing.values():
        record(org, user, "delete", h, diff(snapshot(h), {}))
        h.delete()
    linked = scoring.program.scorings.all() if scoring.program_id else [scoring]
    for related in linked:
        recompute(org, user, comp, related, starter)
    samples.store(org, scoring, sample_keys, wanted)
    return hits_data(scoring, starter)


def recompute(org, user, comp, scoring: Scoring, starter: Starter) -> None:
    """Wert des Starters aus seinen Treffern (nur Ringe, Zehntel, Teiler)."""
    if scoring.method == targets.METHOD_FREE or services.target_of(scoring) is None:
        return
    hits = list(services.hits_for(scoring).filter(starter=starter).order_by("number"))
    value = targets.total(
        scoring.method, services.shot_values(scoring, hits), scoring.counted_shots or None
    )
    set_score(
        org, user, comp, scoring, starter, None if value is None else str(value), from_hits=True
    )
