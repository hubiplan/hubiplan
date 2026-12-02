"""Serie einer Aufgabe ändern: die Schritte, ohne HTTP.

Sperre, Rechte, Eingabeprüfung und Versionsvergleich bleiben in ``series_views.SeriesView``.
"""

from __future__ import annotations

from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers

from core.change_context import suppress
from core.tenancy import rls_bypass

from .distribution import reconcile_series
from .models import TodoSeries
from .series import snapshot_template
from .sharing import log_change


def trash(todo, user, deleted: bool) -> TodoSeries:
    """Serie mit ihren offenen Folgeaufgaben in den Papierkorb legen oder zurückholen."""
    series = todo.series
    stamp = series.deleted_at
    if not deleted and stamp is None:
        raise serializers.ValidationError(gettext("Die Serie liegt nicht im Papierkorb."))
    series.deleted_at = timezone.now() if deleted else None
    if todo.distributed and deleted:
        series.locally_stopped = True
    series.version += 1
    with rls_bypass():
        series.save()
    with suppress():
        rows = series.occurrences.filter(withdrawn=False)
        rows = rows.filter(deleted_at__isnull=True) if deleted else rows.filter(deleted_at=stamp)
        for item in rows.order_by("pk"):
            item.deleted_at = series.deleted_at
            item.version += 1
            item.save(update_fields=["deleted_at", "version", "updated_at"])
    log_change(todo, user, "delete" if deleted else "update")
    todo.refresh_from_db()
    reconcile_series(series)
    return series


def set_active(todo, user, active: bool) -> TodoSeries:
    """Fortsetzung der Serie anhalten oder wieder aufnehmen."""
    series = todo.series
    series.active = active
    if todo.distributed:
        series.locally_stopped = not series.active
    series.version += 1
    with rls_bypass():
        series.save(update_fields=["active", "locally_stopped", "version"])
    todo.version += 1
    todo.save(update_fields=["version", "updated_at"])
    log_change(todo, user, "update")
    reconcile_series(series)
    return series


def save_rule(todo, user, values: dict) -> TodoSeries:
    """Wiederholregel anlegen oder ändern; die Aufgabe wird zur ersten der Serie."""
    if todo.status != "open" or not todo.due_date:
        raise serializers.ValidationError(
            gettext("Wiederholungen brauchen eine offene Aufgabe mit Frist.")
        )
    is_new = not todo.series_id
    if todo.series_id:
        series = todo.series
    else:
        if "repeat" not in values:
            raise serializers.ValidationError(gettext("Bitte eine Wiederholregel wählen."))
        series = TodoSeries(
            organization=todo.organization,
            department_id=todo.department_id,
            owner=todo.owner,
            anchor_date=todo.due_date,
        )
    for key, value in values.items():
        if key == "repeat" and series.pk and value != series.repeat:
            series.anchor_date = todo.due_date
        setattr(series, key, value)
    if series.ends_on and series.count:
        raise serializers.ValidationError(gettext("Bitte entweder Enddatum oder Anzahl wählen."))
    if series.ends_on and series.ends_on < todo.due_date:
        raise serializers.ValidationError(gettext("Das Serienende liegt vor der aktuellen Frist."))
    if is_new:
        snapshot_template(todo, series)
    series.version += 1
    with rls_bypass():
        # Nur die am gesperrten Vorgang geprüfte neue bzw. geänderte Vorlage.
        series.save()
    todo.series = series
    todo.sequence_no = todo.sequence_no or 1
    todo.version += 1
    with rls_bypass():
        todo.save(update_fields=["series", "sequence_no", "version", "updated_at"])
    log_change(todo, user, "update")
    reconcile_series(series)
    return series
