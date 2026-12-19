"""Änderungspakete zurückspielen (Rückgängig) – Wiederherstellen ist Rückgängig des Rückgängig."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass, field
from types import SimpleNamespace

from django.apps import apps
from django.core.exceptions import ValidationError
from django.db import IntegrityError, models, transaction
from django.db.models.deletion import ProtectedError, RestrictedError

from audit.log import diff, record, snapshot
from core.tenancy import tenant_context

from . import kasse, tracking
from .models import ChangeRecord, ChangeSet


@dataclass
class UndoProblem(Exception):
    messages: list[str] = field(default_factory=list)
    # True: nur Werte wurden inzwischen geändert, „trotzdem“ ist möglich
    can_force: bool = False


def _label(model: type[models.Model], obj: models.Model | None) -> str:
    name = str(model._meta.verbose_name)
    text = ""
    if obj is not None:
        try:
            text = str(obj)
        except Exception:  # noqa: BLE001 - nur für die Anzeige
            text = ""
    return f"{name} „{text}“" if text else name


def _build(model: type[models.Model], values: dict) -> models.Model:
    obj = model()
    for f in model._meta.concrete_fields:
        if f.attname in values:
            setattr(obj, f.attname, tracking.from_json(f, values[f.attname]))
    return obj


def _expected(rec: ChangeRecord) -> tuple[str, str, str]:
    inverse = {"create": "delete", "delete": "create", "update": "update"}
    return (rec.model, rec.object_id, inverse[rec.operation])


def undo(change_set: ChangeSet, org, user, *, force: bool = False) -> None:
    """Macht ``change_set`` rückgängig. Muss in einer ändernden Anfrage laufen."""
    with transaction.atomic():
        # Paket sperren und frisch lesen: Zwei gleichzeitige Klicks auf „Rückgängig“
        # (z. B. aus zwei Tabs) machen es sonst zweimal rückgängig. Die Sperre hält
        # bis zum Ende dieser Transaktion.
        fresh = ChangeSet.objects.select_for_update().filter(pk=change_set.pk).first()
        if fresh is None:
            raise UndoProblem(["Für diese Änderung sind keine Daten mehr vorhanden."])
        change_set.blocked_reason = fresh.blocked_reason
        change_set.reverted_by = fresh.reverted_by
        _undo(change_set, org, user, force=force)


# Besonderheiten der Bereiche bei der Rücknahme, angemeldet aus ihrer ``apps.py`` bzw.
# ``register()``: ``sperren(records)`` vor dem Zurückspielen (gleiche Sperrreihenfolge wie
# normale Änderungen), ``nachpruefen(records) -> [Meldung]`` danach (Fachregeln über mehrere
# Zeilen), ``protokoll_im_zeilenschutz``: Protokolleinträge im Zeilenschutz der Einheit.
@dataclass(frozen=True)
class Rueckregel:
    sperren: Callable[[list], None] | None = None
    nachpruefen: Callable[[list], list[str]] | None = None
    protokoll_im_zeilenschutz: bool = False


_regeln: dict[str, Rueckregel] = {}


def register_undo(
    app_label: str,
    *,
    sperren: Callable[[list], None] | None = None,
    nachpruefen: Callable[[list], list[str]] | None = None,
    protokoll_im_zeilenschutz: bool = False,
) -> None:
    _regeln[app_label] = Rueckregel(sperren, nachpruefen, protokoll_im_zeilenschutz)


# Die Kasse liegt unter dieser Schicht und meldet sich daher nicht selbst an (changes/kasse.py)
register_undo("finance", sperren=kasse.sperren, nachpruefen=kasse.nachpruefen)


def _betroffen(records) -> list[Rueckregel]:
    labels = {r.model.split(".", 1)[0] for r in records}
    return [regel for app, regel in _regeln.items() if app in labels]


@dataclass
class _Ergebnis:
    """Was beim Zurückspielen auffiel: ``hard`` verhindert, ``soft`` nur mit „trotzdem“."""

    soft: list[str] = field(default_factory=list)
    hard: list[str] = field(default_factory=list)
    audit: list[tuple[str, models.Model, dict, int | None]] = field(default_factory=list)


def _geaendert(model, obj, rec, skip) -> bool:
    current = tracking.dump(obj)
    return any(current.get(k) != v for k, v in (rec.after or {}).items() if k not in skip)


def _zuruecksetzen(model, manager, rec, skip, out: _Ergebnis) -> None:
    """Änderung rückgängig: alte Werte wieder eintragen."""
    obj = manager.filter(pk=rec.object_id).first()
    if obj is None:
        out.hard.append(
            f"{_label(model, _build(model, rec.before or {}))} wurde inzwischen gelöscht."
        )
        return
    if _geaendert(model, obj, rec, skip):
        out.soft.append(f"{_label(model, obj)} wurde inzwischen erneut geändert.")
    before_snap = snapshot(obj)
    for f in model._meta.concrete_fields:
        if f.attname in (rec.before or {}):
            setattr(obj, f.attname, tracking.from_json(f, rec.before[f.attname]))
    try:
        with transaction.atomic():
            obj.save()
    except ValidationError as exc:
        out.hard.extend(exc.messages)
        return
    except IntegrityError:
        out.hard.append(f"{_label(model, obj)} lässt sich nicht zurücksetzen.")
        return
    out.audit.append(("update", obj, diff(before_snap, snapshot(obj)), rec.person_id))


def _entfernen(model, manager, rec, skip, out: _Ergebnis) -> None:
    """Anlegen rückgängig: wieder löschen."""
    obj = manager.filter(pk=rec.object_id).first()
    if obj is None:
        return  # schon weg – Ziel erreicht
    if _geaendert(model, obj, rec, skip):
        out.soft.append(f"{_label(model, obj)} wurde seit dem Anlegen geändert.")
    before_snap = snapshot(obj)
    label = _label(model, obj)
    try:
        with transaction.atomic():
            obj.delete()
    except (ProtectedError, RestrictedError, IntegrityError):
        out.hard.append(f"{label} wird inzwischen an anderer Stelle verwendet.")
        return
    obj.pk = rec.object_id
    out.audit.append(("delete", obj, diff(before_snap, {}), rec.person_id))


def _wiederherstellen(model, manager, rec, skip, out: _Ergebnis) -> None:
    """Löschen rückgängig: mit alten Werten und Zeitstempeln neu anlegen."""
    if manager.filter(pk=rec.object_id).exists():
        out.hard.append(f"{_label(model, None)} existiert bereits wieder.")
        return
    obj = _build(model, rec.before or {})
    try:
        with transaction.atomic():
            obj.save(force_insert=True)
            # Zeitstempel wie vor dem Löschen
            fixed = {
                f.attname: tracking.from_json(f, rec.before[f.attname])
                for f in model._meta.concrete_fields
                if f.attname in skip and f.attname in (rec.before or {})
            }
            if fixed:
                with tracking.internal():
                    manager.filter(pk=obj.pk).update(**fixed)
    except IntegrityError:
        out.hard.append(
            f"{_label(model, obj)} lässt sich nicht wiederherstellen, "
            "weil inzwischen ein gleicher Eintrag existiert."
        )
        return
    out.audit.append(("create", obj, diff({}, snapshot(obj)), rec.person_id))


_GEGENTEIL = {"update": _zuruecksetzen, "create": _entfernen, "delete": _wiederherstellen}


def _zurueckspielen(rec, out: _Ergebnis) -> None:
    model = apps.get_model(rec.model)
    manager = model._base_manager
    current_row = manager.filter(pk=rec.object_id).first()
    locked = tracking.lock_reason(
        model, tracking.dump(current_row) if current_row else None
    ) or tracking.lock_reason(model, rec.before)
    if locked:
        out.hard.append(locked)
        return
    _GEGENTEIL[rec.operation](model, manager, rec, tracking.volatile(model), out)


def _mehr_als_erwartet(records, ctx, first_seq) -> str | None:
    """Hat das Zurückspielen mehr bewirkt als erwartet (z. B. mitgelöschte Daten, die erst
    später entstanden sind)?"""
    expected = {_expected(r) for r in records}
    done = ChangeRecord.objects.filter(change_set_id=ctx.set_id, seq__gt=first_seq)
    for model_label, object_id, operation in done.values_list("model", "object_id", "operation"):
        if (model_label, object_id, operation) not in expected:
            model = apps.get_model(model_label)
            return (
                f"Dabei wären auch später angelegte Daten betroffen ({model._meta.verbose_name})."
            )
    return None


def _protokollieren(org, user, audit) -> None:
    im_zeilenschutz = {app for app, regel in _regeln.items() if regel.protokoll_im_zeilenschutz}
    for action, obj, changes, person_id in audit:
        person = SimpleNamespace(pk=person_id) if person_id else None
        if obj._meta.app_label in im_zeilenschutz:
            with tenant_context(org.pk, user.pk):
                record(org, user, action, obj, changes, person=person)
        else:
            record(org, user, action, obj, changes, person=person)


def _undo(change_set: ChangeSet, org, user, *, force: bool) -> None:
    ctx = tracking.active()
    if ctx is None:
        raise RuntimeError("Rückgängig nur innerhalb einer ändernden Anfrage.")
    if change_set.blocked_reason:
        raise UndoProblem([change_set.blocked_reason])
    if change_set.reverted_by:
        raise UndoProblem(["Das wurde bereits rückgängig gemacht."])
    records = list(change_set.records.order_by("-seq"))
    if not records:
        raise UndoProblem(["Für diese Änderung sind keine Daten mehr vorhanden."])

    ctx.reverts = change_set.pk
    out = _Ergebnis()
    first_seq = ctx.seq
    regeln = _betroffen(records)

    with transaction.atomic():
        for regel in regeln:
            if regel.sperren:
                regel.sperren(records)
        for rec in records:
            _zurueckspielen(rec, out)
        if mehr := _mehr_als_erwartet(records, ctx, first_seq):
            out.hard.append(mehr)
        if ctx.blocked:
            out.hard.append(ctx.blocked)
        if not out.hard:
            for regel in regeln:
                if regel.nachpruefen:
                    out.hard.extend(regel.nachpruefen(records))

        if out.hard or (out.soft and not force):
            messages = out.hard + out.soft
            raise UndoProblem(list(dict.fromkeys(messages)), can_force=not out.hard)

        _protokollieren(org, user, out.audit)
        ChangeSet.objects.filter(pk=change_set.pk).update(reverted_by=ctx.set_id)
        if change_set.reverts:
            # Rückgängig des Rückgängig: das ursprüngliche Paket gilt wieder
            ChangeSet.objects.filter(pk=change_set.reverts).update(reverted_by=None)
