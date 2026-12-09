import csv
import datetime
import io

from django.db import transaction
from django.http import FileResponse, HttpResponse
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext as _
from rest_framework import serializers
from rest_framework.exceptions import NotFound, PermissionDenied, ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from audit.log import record
from core import idempotency
from core.csvsafe import safe_csv_cell
from documents.responses import file_response
from documents.services import check_budget
from todos.access import can_edit

from . import access, anschluesse, loans, services
from .serializers import EventInput, ItemInput, effective_links, item_data

# Ausgabe, Rücknahme und Wartung lassen sich nicht rückgängig machen (eigener Verlauf)
NO_UNDO = ("music_", "loan_")


class Base(APIView):
    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        self.scope = access.scope_for(
            request.user,
            kwargs.get("org_id"),
            kwargs.get("dept_id"),
            write=request.method not in ("GET", "HEAD", "OPTIONS"),
            kind=kwargs.get("kind", "material"),
        )

    def item(self, pk, *, lock=False, trash=False):
        qs = access.items(self.scope, trash=trash)
        if lock:
            qs = qs.select_for_update()
        return get_object_or_404(qs, pk=pk)

    def data(self, item):
        return item_data(item, self.request.user, self.scope, detail=True)


class ListView(Base):
    def get(self, request, **kwargs):
        qs = access.items(self.scope, trash=request.query_params.get("trash") == "1")
        archived = request.query_params.get("archived") == "1"
        if (
            not archived
            and request.query_params.get("trash") != "1"
            and request.query_params.get("condition") != "retired"
        ):
            qs = qs.exclude(condition="retired")
        for key, targets, field in [
            ("member", lambda: access.members(self.scope), "member_id"),
            (
                "todo",
                lambda: access.todos(request.user, self.scope),
                "todo_links__todo_id",
            ),
            (
                "document",
                lambda: access.documents(self.scope),
                "document_links__document_id",
            ),
            (
                "event",
                lambda: access.events(request.user, self.scope),
                "event_links__event_id",
            ),
            ("facility", lambda: access.facilities(self.scope), "facility_id"),
            ("belongs_to", lambda: access.facilities(self.scope), "belongs_to_id"),
        ]:
            value = request.query_params.get(key)
            if value:
                if not value.isdecimal():
                    raise ValidationError(_("Ungültige Auswahl."))
                target = get_object_or_404(targets(), pk=int(value))
                qs = qs.filter(**{field: target.pk})
        if condition := request.query_params.get("condition"):
            qs = qs.filter(condition=condition)
        query = request.query_params.get("q", "").casefold().strip()
        rows = []
        for item in qs.distinct().iterator():
            if (
                query
                and query
                not in " ".join(
                    [
                        item.inventory_number,
                        item.title,
                        item.description,
                        item.purpose,
                        *item.address.values(),
                    ]
                ).casefold()
            ):
                continue
            if request.query_params.get("review") == "1" and not (
                item_data(item, request.user, self.scope)["location_review"]
                or self.data(item)["usage_review"]
                or any(r["needs_review"] for r in self.data(item)["events"])
            ):
                continue
            if original := request.query_params.get("original_start"):
                field = serializers.DateTimeField()
                begins = field.run_validation(original)
                # Ein verschobenes Vorkommen wird anhand seiner ursprünglichen Kennung gesucht.
                from events.models import EventException

                exc = EventException.objects.filter(
                    event_id=request.query_params.get("event"), original_start=begins
                ).first()
                actual = exc.starts_at if exc and exc.starts_at else begins
                uses = effective_links(
                    item,
                    request.user,
                    self.scope,
                    start=actual - datetime.timedelta(days=1),
                    end=actual + datetime.timedelta(days=2),
                )
                if not any(
                    u["original_start"] == begins
                    and str(u["event"]) == request.query_params.get("event")
                    for u in uses
                ):
                    continue
            rows.append(item)
        if request.query_params.get("export") == "1":
            if not {"export.lists", "export.full"} & self.scope.permissions:
                raise PermissionDenied()
            output = io.StringIO()
            writer = csv.writer(output, delimiter=";")
            writer.writerow(
                [
                    _("Inventarnummer"),
                    _("Bezeichnung"),
                    _("Kurzbeschreibung"),
                    _("Standort"),
                    _("Verwendungszweck"),
                ]
            )
            for item in rows:
                row = item_data(item, request.user, self.scope)
                values = [
                    row["inventory_number"],
                    row["title"],
                    row["description"],
                    row["member_name"]
                    or row["facility_title"]
                    or ", ".join(row["address"].values()),
                    row["purpose"],
                ]
                # Auch Tabulator und Wagenrücklauf am Anfang (Gesamtaudit 19.11., S-14)
                writer.writerow([safe_csv_cell(v) for v in values])
            response = HttpResponse(
                "\ufeff" + output.getvalue(), content_type="text/csv; charset=utf-8"
            )
            name = "infrastruktur" if self.scope.kind == "facility" else "material"
            response["Content-Disposition"] = f'attachment; filename="{name}.csv"'
            return response
        try:
            page = max(1, int(request.query_params.get("page", 1)))
        except ValueError as exc:
            raise ValidationError(_("Ungültige Seite.")) from exc
        page_rows = []
        for item in rows[(page - 1) * 50 : page * 50]:
            row = item_data(item, request.user, self.scope)
            uses = effective_links(item, request.user, self.scope)
            row["next_use"] = uses[0] if uses else None
            page_rows.append(row)
        return Response(
            {
                "items": page_rows,
                "count": len(rows),
                "page": page,
                "can_edit": f"{access.AREAS[self.scope.kind][1]}.edit" in self.scope.permissions,
            }
        )

    @transaction.atomic
    def post(self, request, **kwargs):
        event_forms = EventInput(
            data=request.data.get("events", []),
            many=True,
            context={"scope": self.scope, "user": request.user},
        )
        event_forms.is_valid(raise_exception=True)
        if any(r["kind"] == "exclude" for r in event_forms.validated_data):
            raise ValidationError(_("Bitte zuerst die Terminreihe zuordnen."))
        form = ItemInput(
            data=request.data,
            context={
                "scope": self.scope,
                "has_events": bool(event_forms.validated_data),
            },
        )
        form.is_valid(raise_exception=True)
        values = dict(form.validated_data)
        values.pop("version", None)
        item = services.create_item(self.scope, request.user, values, event_forms.validated_data)
        return Response(self.data(item), status=201)


class DetailView(Base):
    def get(self, request, pk, **kwargs):
        return Response(self.data(self.item(pk, trash=request.query_params.get("trash") == "1")))

    @transaction.atomic
    def patch(self, request, pk, **kwargs):
        item = self.item(pk, lock=True)
        services.expected(item, request.data.get("version"))
        before = services.snapshot(item)
        form = ItemInput(
            data=request.data, partial=True, context={"scope": self.scope, "item": item}
        )
        form.is_valid(raise_exception=True)
        for key, value in form.validated_data.items():
            if key != "version":
                setattr(item, key, value)
        services.changed(item, request.user, before, "update")
        if before.get("booking_rules") != item.booking_rules or (
            before.get("facility_id") != item.facility_id
        ):
            # Rüstzeiten oder Bereiche geändert: künftige Belegungen neu ausrechnen
            anschluesse.belegung().rebuild(item)
        return Response(self.data(item))

    @transaction.atomic
    def delete(self, request, pk, **kwargs):
        item = self.item(pk, lock=True)
        services.expected(item, request.data.get("version"))
        anschluesse.ensure_not_lent(item)
        before = services.snapshot(item)
        item.deleted_at = timezone.now()
        services.changed(item, request.user, before, "delete")
        return Response(status=204)


class RestoreView(Base):
    @transaction.atomic
    def post(self, request, pk, **kwargs):
        item = self.item(pk, lock=True, trash=True)
        services.expected(item, request.data.get("version"))
        before = services.snapshot(item)
        item.deleted_at = None
        services.changed(item, request.user, before, "restore")
        return Response(self.data(item))


class ChoicesView(Base):
    def get(self, request, **kwargs):

        query = request.query_params.get("q", "").casefold().strip()
        kind = request.query_params.get("kind", "member")
        rows = []
        if kind == "member":
            # Nur Nummer und Name laden, keine Modellobjekte (Gesamtaudit 11.11., P-04)
            rows = [
                {"id": pk, "title": f"{last}, {first}" if first else last}
                for pk, last, first in access.members(self.scope)
                .order_by("pk")
                .values_list("pk", "person__last_name", "person__first_name")
            ]
        elif kind == "event":
            rows = [
                {
                    "id": r.pk,
                    "title": r.title,
                    "series": r.is_series,
                    "starts_at": r.starts_at,
                }
                for r in access.events(request.user, self.scope)
            ]
        elif kind == "todo":
            rows = [
                {"id": r.pk, "title": r.title}
                for r in access.todos(request.user, self.scope)
                if can_edit(r, request.user, self.scope)
            ]
        elif kind == "document":
            rows = [{"id": r.pk, "title": r.title} for r in access.documents(self.scope)]
        elif kind == "facility":
            rows = [
                {"id": r.pk, "title": r.title, "area": r.location_kind == "facility"}
                for r in access.facilities(self.scope)
            ]
        else:
            raise ValidationError(_("Ungültige Auswahl."))
        rows = [r for r in rows if query in r["title"].casefold()]
        return Response({"items": rows[:100], "more": len(rows) > 100})


class LinksView(Base):
    @transaction.atomic
    def post(self, request, pk, **kwargs):
        item = self.item(pk, lock=True)
        services.expected(item, request.data.get("version"))
        before = services.snapshot(item)
        remove = request.data.get("remove") is True
        if item.condition == "retired" and not remove:
            raise ValidationError(_("Ausgesondertes Material kann nicht neu zugeordnet werden."))
        services.change_link(item, request.user, self.scope, request.data, remove)
        services.changed(item, request.user, before, "links")
        return Response(self.data(item))


class HistoryView(Base):
    def get(self, request, pk, **kwargs):
        item = self.item(pk, trash=request.query_params.get("trash") == "1")
        revisions = list(item.revisions.select_related("actor")[:50])
        return Response(
            [
                {
                    "id": r.pk,
                    "at": r.created_at,
                    "action": r.action,
                    "actor": str(r.actor) if r.actor else "",
                    "can_undo": not r.action.startswith(NO_UNDO)
                    and r == revisions[0]
                    and bool(r.data)
                    and r.actor_id == request.user.pk,
                }
                for r in revisions
                if services.revision_visible(r, request.user, self.scope)
            ]
        )

    @transaction.atomic
    def post(self, request, pk, **kwargs):
        item = self.item(pk, lock=True, trash=request.query_params.get("trash") == "1")
        services.expected(item, request.data.get("version"))
        revision = item.revisions.first()
        if (
            not revision
            or revision.action.startswith(NO_UNDO)
            or revision.pk != request.data.get("revision")
            or revision.actor_id != request.user.pk
            or not revision.data
        ):
            raise ValidationError(_("Nur die letzte eigene Änderung kann zurückgenommen werden."))
        before = services.snapshot(item)
        services.restore_snapshot(item, revision.data, request.user, self.scope)
        services.changed(item, request.user, before, "undo")
        return Response(self.data(item))


class PhotoView(Base):
    def get(self, request, pk, **kwargs):
        photo = get_object_or_404(self.item(pk).photos, deleted_at__isnull=True)
        response = FileResponse(photo.file.open("rb"), content_type="image/jpeg")
        response["Cache-Control"] = "private, no-store"
        response["X-Content-Type-Options"] = "nosniff"
        return response

    @transaction.atomic
    def post(self, request, pk, **kwargs):
        content = services.image_content(request.FILES.get("file"), request)
        from django.core.exceptions import ValidationError as DjangoValidationError

        try:
            check_budget(self.scope.org, content.size)
        except DjangoValidationError as exc:
            raise ValidationError(exc.message_dict) from exc
        item = self.item(pk, lock=True)
        version = serializers.IntegerField().run_validation(request.data.get("version"))
        services.expected(item, version)
        services.replace_photo(item, request.user, content)
        return Response(self.data(item))

    @transaction.atomic
    def delete(self, request, pk, **kwargs):
        item = self.item(pk, lock=True)
        services.expected(item, request.data.get("version"))
        before = services.snapshot(item)
        item.photos.filter(deleted_at__isnull=True).update(deleted_at=timezone.now())
        services.changed(item, request.user, before, "photo")
        return Response(self.data(item))


class DocumentView(Base):
    def get(self, request, pk, doc_id, **kwargs):

        item = self.item(pk)
        link = get_object_or_404(
            item.document_links,
            document_id=doc_id,
            document__in=access.documents(self.scope),
        )
        version = link.document.versions.order_by("-uploaded_at", "-pk").first()
        if not version:
            raise NotFound()
        return file_response(request, version)


class LoanView(Base):
    """Ausgabe an Mitglieder und Wartung eines Materials (Prüfung der Modularisierung, F4)."""

    def get(self, request, pk, **kwargs):
        item = self.item(pk)
        area = access.AREAS[self.scope.kind][1]
        return Response(
            loans.loan_rows(
                item,
                include_location=f"{area}.edit" in self.scope.permissions,
                names="members.view" in self.scope.permissions,
            )
        )

    @transaction.atomic
    def post(self, request, pk, **kwargs):
        action = serializers.ChoiceField(choices=["issue", "return", "maintenance"]).run_validation(
            request.data.get("action")
        )
        key = idempotency.claim(request, f"materials.loan.{pk}", required=True)
        if key.done:
            return Response(key.result)
        item = self.item(pk, lock=True)
        services.expected(item, request.data.get("version"))
        before = services.snapshot(item)
        if action == "issue":
            row = loans.issue(
                request.user,
                self.scope,
                item,
                member_id=serializers.IntegerField(min_value=1, allow_null=True).run_validation(
                    request.data.get("member")
                ),
                name=request.data.get("name", ""),
                due_date=request.data.get("due_date"),
                note=request.data.get("note", ""),
            )
        elif action == "return":
            row = loans.take_back(request.user, self.scope, item, request.data)
        else:
            row = loans.maintain(request.user, item, request.data)
        services.changed(item, request.user, before, "loan_" + action)
        record(item.organization, request.user, "update", row, {"Ausgabe": [None, action]})
        result = {"id": row.pk, "version": item.version}
        key.remember(result)
        return Response(result)
