"""Views für Noten und Programme (Fachlogik: ``scores.py``)."""

from __future__ import annotations

import csv
import io

from django.db import transaction
from django.http import HttpResponse
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers
from rest_framework.decorators import action
from rest_framework.exceptions import NotFound, PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin, revalidate
from access.catalog import MUSIC_VIEW, SCORES_EDIT, SCORES_VIEW
from access.modules import module_on
from audit.log import record
from core.csvsafe import safe_csv_cell

from .models import Arrangement, Performance, ProgramEntry
from .scores import (
    MusicArrangementSerializer,
    MusicPieceSerializer,
    MusicScoreDocumentSerializer,
    MusicScorePartSerializer,
    ProgramInput,
    notation_info,
    program_data,
    visible_documents,
)
from .views import MusicViewSet, PerformanceViewSet


class ScoresViewSet(MusicViewSet):
    """Notenbestand (Modul „Notenarchiv“). Lesen dürfen auch Musik-Rollen: Programme und
    Proben wählen Arrangements und Stimmen aus dem Bestand."""

    read_permission = (SCORES_VIEW, MUSIC_VIEW)
    write_permission = SCORES_EDIT

    def initial(self, request, *args, **kwargs):
        OrgScopedMixin.initial(self, request, *args, **kwargs)
        if not module_on(self.org, "scores"):
            raise NotFound()


class PieceViewSet(ScoresViewSet):
    serializer_class = MusicPieceSerializer


class ArrangementViewSet(ScoresViewSet):
    serializer_class = MusicArrangementSerializer


class ScorePartViewSet(ScoresViewSet):
    serializer_class = MusicScorePartSerializer
    http_method_names = [*MusicViewSet.http_method_names, "delete"]

    @transaction.atomic
    def perform_update(self, serializer):
        # Ausgaben ändern die Leihzeilen, nicht die Bestandszeile selbst.
        # Deshalb nach ihrer Sperre immer erneut gegen die Leihsummen prüfen.
        self._lock_and_refresh(serializer.instance)
        serializer = revalidate(serializer)
        super().perform_update(serializer)


class ScoreDocumentViewSet(ScoresViewSet):
    serializer_class = MusicScoreDocumentSerializer
    http_method_names = [*MusicViewSet.http_method_names, "delete"]

    def get_queryset(self):
        return super().get_queryset().filter(document__in=visible_documents(self))

    @action(detail=False, methods=["get"])
    def documents(self, request, org_id):
        return Response(list(visible_documents(self).order_by("title", "pk").values("id", "title")))

    @action(detail=False, methods=["get"])
    def notation(self, request, org_id):
        """Titel, Komponist und Stimmen einer MusicXML-Datei (Vorschlag beim Zuordnen)."""
        pk = serializers.IntegerField(min_value=1).run_validation(
            request.query_params.get("document")
        )
        document = get_object_or_404(visible_documents(self), pk=pk)
        return Response(notation_info(document) or {"title": "", "composer": "", "parts": []})

    @action(detail=True, methods=["get"])
    def download(self, request, org_id, pk):
        link = self.get_object()
        version = link.document.versions.order_by("-uploaded_at", "-pk").first()
        if not version:
            raise NotFound()
        from .score_files import respond

        return respond(request, link, version, whole=True)


class ProgramView(OrgScopedMixin, APIView):
    read_permission = "music.view"
    write_permission = "music.edit"
    allowed_org_types = ("club", "federation")

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if "music" not in self.org.enabled_modules or "events" not in self.org.enabled_modules:
            raise NotFound()
        if "events.view" not in self.org_permissions:
            raise PermissionDenied()

    def performance(self, pk):
        qs = (
            Performance.objects.select_for_update()
            if self.request.method == "POST"
            else Performance.objects.all()
        )
        obj = get_object_or_404(qs, pk=pk, organization=self.org)
        if not PerformanceViewSet.visible(self, obj):
            raise NotFound()
        return obj

    def get(self, request, org_id, pk):
        performance = self.performance(pk)
        data = program_data(performance)
        export = request.query_params.get("export")
        if export not in ("program", "parts"):
            return Response(data)
        if request.query_params.get("filetype") == "pdf":
            from .program_pdf import render

            response = HttpResponse(
                render(performance, data, export), content_type="application/pdf"
            )
            response["Content-Disposition"] = (
                f'attachment; filename="{export}-{performance.pk}.pdf"'
            )
            response["Cache-Control"] = "private, no-store"
            response["X-Content-Type-Options"] = "nosniff"
            return response
        buf = io.StringIO()
        writer = csv.writer(buf, delimiter=";")

        def write(values):
            writer.writerow([safe_csv_cell(v) for v in values])

        if export == "program":
            write(
                [
                    gettext("Reihenfolge"),
                    gettext("Titel"),
                    gettext("Arrangement"),
                    gettext("Art"),
                    gettext("Dauer in Sekunden"),
                    gettext("Hinweis"),
                ]
            )
            for e in data["entries"]:
                write(
                    [
                        e["position"],
                        e["title"],
                        e["arrangement_name"],
                        {
                            "piece": gettext("Stück"),
                            "pause": gettext("Pause"),
                            "encore": gettext("Zugabe"),
                        }[e["kind"]],
                        e["effective_seconds"],
                        e["note"],
                    ]
                )
        else:
            write(
                [
                    gettext("Arrangement"),
                    gettext("Format"),
                    gettext("Instrument"),
                    gettext("Register / Stimme"),
                    gettext("Benötigte Exemplare"),
                    gettext("Vorhandene Exemplare"),
                    gettext("Ausgegeben"),
                    gettext("Freie Exemplare"),
                    gettext("Bei Eingeteilten"),
                    gettext("Fehlende Exemplare"),
                    gettext("Lagerort"),
                    gettext("Lizenzhinweise"),
                ]
            )
            for p in data["preparation"]:
                for v in p["voices"]:
                    write(
                        [
                            p["name"],
                            p["paper_format"],
                            v["instrument"],
                            v["register"],
                            v["needed_copies"],
                            v["copies"],
                            v["loaned"],
                            v["available"],
                            v["held"],
                            v["missing_copies"],
                            ", ".join(v["locations"]),
                            p["license_note"],
                        ]
                    )
        response = HttpResponse("\ufeff" + buf.getvalue(), content_type="text/csv; charset=utf-8")
        response["Content-Disposition"] = f'attachment; filename="{export}-{performance.pk}.csv"'
        response["Cache-Control"] = "private, no-store"
        return response

    @transaction.atomic
    def post(self, request, org_id, pk):
        performance = self.performance(pk)
        entries = performance.program_entries
        action = request.data.get("action", "save")
        if action == "reorder":
            ids = serializers.ListField(
                child=serializers.IntegerField(min_value=1), max_length=1000
            ).run_validation(request.data.get("ids"))
            if len(set(ids)) != len(ids) or set(ids) != set(entries.values_list("pk", flat=True)):
                raise serializers.ValidationError(
                    gettext("Bitte alle Programmpunkte genau einmal anordnen.")
                )
            for index, entry_id in enumerate(ids, 1):
                entries.filter(pk=entry_id).update(position=index)
            record(
                self.org, request.user, "update", performance, {"Programmreihenfolge": [None, ids]}
            )
        elif action == "delete":
            entry_id = serializers.IntegerField(min_value=1).run_validation(request.data.get("id"))
            entry = get_object_or_404(entries, pk=entry_id)
            record(self.org, request.user, "delete", entry, {"Programmpunkt": [entry.pk, None]})
            entry.delete()
        elif action == "save":
            serializer = ProgramInput(data=request.data)
            serializer.is_valid(raise_exception=True)
            values = dict(serializer.validated_data)
            entry_id = values.pop("id", None)
            arrangement_id = values.pop("arrangement")
            if (values["kind"] == "pause") != (arrangement_id is None) or (
                values["kind"] == "pause" and values["duration_seconds"] is None
            ):
                raise serializers.ValidationError(
                    gettext("Stücke benötigen ein Arrangement, Pausen eine Dauer.")
                )
            arrangement = (
                get_object_or_404(Arrangement, organization=self.org, pk=arrangement_id)
                if arrangement_id
                else None
            )
            if arrangement and not arrangement.active:
                raise serializers.ValidationError(gettext("Dieses Arrangement ist archiviert."))
            entry = (
                get_object_or_404(entries, pk=entry_id)
                if entry_id
                else ProgramEntry(
                    organization=self.org, performance=performance, position=entries.count() + 1
                )
            )
            for key, value in values.items():
                setattr(entry, key, value)
            entry.arrangement = arrangement
            entry.save()
            record(
                self.org,
                request.user,
                "update" if entry_id else "create",
                entry,
                {"Programmpunkt": [None, {**values, "arrangement": arrangement_id}]},
            )
        else:
            raise serializers.ValidationError(gettext("Unbekannte Programmänderung."))
        for index, entry in enumerate(entries.all(), 1):
            if entry.position != index:
                entries.filter(pk=entry.pk).update(position=index)
        return Response(program_data(performance))
