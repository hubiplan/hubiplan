import io
import warnings

from django.core.files.base import ContentFile
from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext as _
from PIL import Image, ImageOps
from rest_framework.exceptions import PermissionDenied, ValidationError

from core.filecheck import BILD_FEHLER

from . import access, anschluesse
from .models import (
    MaterialDocumentLink,
    MaterialEventLink,
    MaterialItem,
    MaterialRevision,
    MaterialTodoLink,
)
from .serializers import EventInput, ItemInput

FIELDS = (
    "title",
    "description",
    "purpose",
    "location_kind",
    "member_id",
    "address",
    "location_note",
    "condition",
    "condition_note",
    "facility_id",
    "belongs_to_id",
    "booking_rules",
    "size",
    "maintenance_due",
)
# Nur Infrastruktur
FACILITY_FIELDS = ("facility_type", "ownership", "capacity", "lanes", "access_note", "place_id")


def fields(item):
    return FIELDS + FACILITY_FIELDS if item.kind == "facility" else FIELDS


def snapshot(item):
    data = {key: getattr(item, key) for key in fields(item)}
    if data.get("maintenance_due") is not None:
        data["maintenance_due"] = data["maintenance_due"].isoformat()
    data["deleted"] = item.deleted_at is not None
    data["events"] = list(
        item.event_links.values(
            "event_id", "kind", "original_start", "valid_from", "valid_until", "note", "rule"
        )
    )
    for row in data["events"]:
        for key in ("original_start", "valid_from", "valid_until"):
            if row[key] is not None:
                row[key] = row[key].isoformat()
    data["todos"] = list(item.todo_links.values_list("todo_id", flat=True))
    data["documents"] = list(item.document_links.values_list("document_id", flat=True))
    data["photo"] = item.photos.filter(deleted_at__isnull=True).values_list("pk", flat=True).first()
    return data


def changed(item, user, before, action):
    MaterialRevision.objects.create(
        organization=item.organization,
        department_id=item.department_id,
        item=item,
        actor=user,
        version=item.version,
        action=action,
        data=before,
    )
    item.version += 1
    item.save()


def expected(item, value):
    # bool ist in Python int; ausdrücklich keine implizite Versionskonvertierung.
    if type(value) is not int or value != item.version:
        from rest_framework.exceptions import APIException

        exc = APIException(_("Das Material wurde inzwischen geändert. Bitte neu laden."))
        exc.status_code = 409
        raise exc


def revision_visible(revision, user, scope):
    if revision.action != "links":
        return True
    # Ein fremder Link-Verlauf könnte schon durch seine Existenz private Aufgaben verraten.
    return revision.actor_id == user.pk


def scope_values(item):
    return {"organization": item.organization, "department_id": item.department_id, "item": item}


def validate_todos(ids, user, scope):
    from todos.access import can_edit

    rows = list(access.todos(user, scope).filter(pk__in=ids))
    if len(rows) != len(set(ids)) or any(not can_edit(r, user, scope) for r in rows):
        raise PermissionDenied()


def restore_snapshot(item, data, user, scope):
    """Rückgängig validiert die heutigen Ziele, einschließlich der zu entfernenden Links."""
    if data["deleted"]:
        anschluesse.ensure_not_lent(item)
    ids = ("member_id", "facility_id", "belongs_to_id", "place_id")
    payload = {key: data[key] for key in fields(item) if key not in ids and key in data}
    payload["member"] = data["member_id"]
    payload["facility"] = data.get("facility_id")
    if item.kind == "facility":
        if "place_id" in data:  # ältere Stände kennen den Ort noch nicht
            payload["place"] = data["place_id"]
        if payload.get("ownership") is None:
            payload["ownership"] = ""
    else:
        payload["belongs_to"] = data.get("belongs_to_id")
    form = ItemInput(
        data=payload,
        context={"scope": scope, "has_events": bool(data["events"]), "kind": item.kind},
    )
    form.is_valid(raise_exception=True)
    event_rows = []
    for row in data["events"]:
        form_event = EventInput(
            data={**row, "event": row["event_id"]}, context={"scope": scope, "user": user}
        )
        form_event.is_valid(raise_exception=True)
        if form_event.validated_data["rule"] != row["rule"]:
            raise ValidationError(
                _("Die Terminreihe wurde geändert. Bitte die Zuordnung neu prüfen.")
            )
        event_rows.append(form_event.validated_data)
    validate_todos(
        set(data["todos"]) | set(item.todo_links.values_list("todo_id", flat=True)), user, scope
    )
    docs = set(data["documents"]) | set(item.document_links.values_list("document_id", flat=True))
    if access.documents(scope).filter(pk__in=docs).count() != len(docs):
        raise PermissionDenied()
    event_ids = set(item.event_links.values_list("event_id", flat=True))
    if access.events(user, scope).filter(pk__in=event_ids).count() != len(event_ids):
        raise PermissionDenied()
    photo = item.photos.filter(pk=data["photo"]).first() if data["photo"] else None
    if data["photo"] and photo is None:
        raise ValidationError(_("Das frühere Bild ist nicht mehr vorhanden."))
    for key, value in form.validated_data.items():
        setattr(item, key, value)
    item.deleted_at = timezone.now() if data["deleted"] else None
    item.event_links.all().delete()
    item.todo_links.all().delete()
    item.document_links.all().delete()
    for row in event_rows:
        MaterialEventLink.objects.create(**scope_values(item), **row)
    for todo_id in data["todos"]:
        MaterialTodoLink.objects.create(**scope_values(item), todo_id=todo_id)
    for doc_id in data["documents"]:
        MaterialDocumentLink.objects.create(**scope_values(item), document_id=doc_id)
    item.photos.filter(deleted_at__isnull=True).update(deleted_at=timezone.now())
    if photo:
        photo.deleted_at = None
        photo.save(update_fields=["deleted_at"])


def image_content(upload, request=None):
    from core.virenscan import scan_bytes

    if not upload or upload.size > 10 * 1024 * 1024:
        raise ValidationError(_("Bitte ein Bild mit höchstens 10 MB wählen."))
    raw = upload.read()
    scan_bytes(raw, upload.name, request=request)
    try:
        with warnings.catch_warnings():
            warnings.simplefilter("error", Image.DecompressionBombWarning)
            with Image.open(io.BytesIO(raw)) as source:
                if source.format not in {"JPEG", "PNG", "WEBP"}:
                    raise ValueError()
                if source.width * source.height > 20_000_000:
                    raise ValueError()
                source.load()
                image = ImageOps.exif_transpose(source).convert("RGB")
                image.thumbnail((1600, 1600))
                output = io.BytesIO()
                image.save(output, format="JPEG", quality=85)
    except (*BILD_FEHLER, Image.DecompressionBombWarning) as exc:
        raise ValidationError(_("Bitte ein gültiges JPEG-, PNG- oder WebP-Bild wählen.")) from exc
    return ContentFile(output.getvalue(), name="material.jpg")


def delete_photo_files(photos):
    for photo in photos:
        storage, name = photo.file.storage, photo.file.name
        transaction.on_commit(lambda s=storage, n=name: s.delete(n))


def change_link(item, user, scope, data, remove: bool) -> None:
    """Verknüpfung des Materials mit Termin, Aufgabe oder Dokument setzen oder lösen."""
    from django.shortcuts import get_object_or_404
    from rest_framework import serializers

    kind = data.get("type")
    if kind == "event":
        if remove:
            link = get_object_or_404(
                item.event_links,
                pk=data.get("id"),
                event__in=access.events(user, scope),
            )
            if link.kind == "series":
                item.event_links.filter(event=link.event, kind="exclude").delete()
            link.delete()
            if not item.purpose and not item.event_links.exclude(kind="exclude").exists():
                raise ValidationError(_("Bitte zuerst einen Verwendungszweck angeben."))
        else:
            form = EventInput(
                data=data,
                context={"scope": scope, "user": user},
            )
            form.is_valid(raise_exception=True)
            row = form.validated_data
            if (
                row["kind"] == "exclude"
                and not item.event_links.filter(event=row["event"], kind="series").exists()
            ):
                raise ValidationError(_("Bitte zuerst die Terminreihe zuordnen."))
            if row["kind"] in ("exclude", "occurrence"):
                item.event_links.filter(
                    event=row["event"],
                    original_start=row["original_start"],
                    kind__in=["exclude", "occurrence"],
                ).delete()
            MaterialEventLink.objects.update_or_create(
                **scope_values(item),
                event=row["event"],
                kind=row["kind"],
                original_start=row.get("original_start"),
                defaults=row,
            )
    elif kind in ("todo", "document"):
        target_id = serializers.IntegerField(min_value=1).run_validation(data.get("id"))
        if kind == "todo":
            validate_todos([target_id], user, scope)
            model, field = MaterialTodoLink, "todo_id"
        else:
            get_object_or_404(access.documents(scope), pk=target_id)
            model, field = MaterialDocumentLink, "document_id"
        args = {**scope_values(item), field: target_id}
        if remove:
            model.objects.filter(**args).delete()
        else:
            model.objects.get_or_create(**args)
    else:
        raise ValidationError(_("Ungültige Auswahl."))


def create_item(scope, user, values: dict, event_rows: list[dict]) -> MaterialItem:
    """Gegenstand anlegen und gleich den gewählten Terminen zuordnen."""
    item = MaterialItem.objects.create(
        organization=scope.org,
        department_id=scope.department_id,
        kind=scope.kind,
        **values,
    )
    for row in event_rows:
        MaterialEventLink.objects.get_or_create(
            **scope_values(item),
            event=row["event"],
            kind=row["kind"],
            original_start=row.get("original_start"),
            defaults=row,
        )
    changed(item, user, {}, "create")
    return item


def replace_photo(item: MaterialItem, user, content) -> None:
    """Neues Foto ablegen; das bisherige wandert in den Papierkorb."""
    from .models import MaterialPhoto

    before = snapshot(item)
    item.photos.filter(deleted_at__isnull=True).update(deleted_at=timezone.now())
    photo = MaterialPhoto(**scope_values(item), size=content.size)
    try:
        photo.file.save("material.jpg", content, save=False)
        photo.save()
        changed(item, user, before, "photo")
    except Exception:
        if photo.file:
            photo.file.storage.delete(photo.file.name)
        raise
