"""Veranstaltungen der Kasse und ihre Reihen."""

from __future__ import annotations

from django.db import transaction
from django.db.models import Count, Q
from django.utils.translation import gettext
from rest_framework import serializers, status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import AuditMixin
from audit.log import record
from events.data import event_data
from events.views import OrgCalendarMixin

from . import projects
from .models import (
    Booking,
    Project,
    ProjectSeries,
)
from .serializers import (
    ProjectSerializer,
    ProjectSeriesSerializer,
)
from .views import (
    FinanceMixin,
    _file_response,
)


def _ids(value) -> list[int]:
    if not isinstance(value, list) or not all(isinstance(v, int) for v in value):
        raise serializers.ValidationError(gettext("Bitte eine Liste von Nummern angeben."))
    return value


class ProjectSeriesViewSet(FinanceMixin, AuditMixin, viewsets.ModelViewSet):
    """Reihen wiederkehrender Veranstaltungen. Löschen lässt die Veranstaltungen stehen."""

    serializer_class = ProjectSeriesSerializer
    pagination_class = None

    def get_queryset(self):
        return (
            ProjectSeries.objects.filter(organization=self.org)
            .annotate(project_count=Count("projects"))
            .order_by("name")
        )

    def get_create_kwargs(self) -> dict:
        return {"organization": self.org}

    @action(detail=True, methods=["get"])
    def comparison(self, request, org_id: int, pk: int):
        from .projects import comparison

        return Response(comparison(self.get_object()))

    @action(detail=True, methods=["get"])
    def report(self, request, org_id: int, pk: int):
        from .project_report import series_pdf, series_xlsx

        series = self.get_object()
        fmt = "xlsx" if request.query_params.get("als") == "xlsx" else "pdf"
        content = series_xlsx(series) if fmt == "xlsx" else series_pdf(series)
        return _file_response(
            content,
            f"Vergleich-{series.name}",
            fmt,
            request.query_params.get("download") == "1",
        )


class ProjectViewSet(FinanceMixin, AuditMixin, viewsets.ModelViewSet):
    """Veranstaltungen mit Summen; Auswertung, Buchungen zuordnen, Termine verknüpfen."""

    serializer_class = ProjectSerializer
    pagination_class = None

    def get_queryset(self):
        qs = (
            Project.objects.filter(organization=self.org)
            .select_related("department", "series", "organization")
            .annotate(event_count=Count("events", distinct=True))
            .order_by("-starts_on", "name", "pk")
        )
        if self.action != "list":
            return qs
        p = self.request.query_params
        if (status_ := p.get("status")) in Project.Status.values:
            qs = qs.filter(status=status_)
        if (series := p.get("reihe")) and series.isdigit():
            qs = qs.filter(series_id=series)
        if (year := p.get("jahr")) and year.isdigit():
            qs = qs.filter(starts_on__year=int(year))
        if term := p.get("suche", "").strip():
            qs = qs.filter(name__icontains=term)
        return qs

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        if getattr(self, "org", None) is not None and self.action == "list":
            from .projects import totals

            ids = list(self.get_queryset().values_list("pk", flat=True))
            ctx["totals"] = totals(ids)
        return ctx

    def get_create_kwargs(self) -> dict:
        return {"organization": self.org, "created_by": self.request.user}

    @transaction.atomic
    def destroy(self, request, *args, **kwargs):
        project = self.get_object()
        reasons = []
        if n := project.bookings.count():
            reasons.append(f"{n} {'Buchung' if n == 1 else 'Buchungen'} zugeordnet")
        if hasattr(project, "invoices") and (n := project.invoices.count()):
            reasons.append(f"{n} {'Rechnung' if n == 1 else 'Rechnungen'} zugeordnet")
        if reasons:
            return Response(
                {
                    "detail": f"„{project.name}“ hat noch "
                    + " und ".join(reasons)
                    + ". Bitte die Zuordnung zuerst lösen.",
                    "reasons": reasons,
                },
                status=status.HTTP_409_CONFLICT,
            )
        self.perform_destroy(project)
        return Response(status=status.HTTP_204_NO_CONTENT)

    @action(detail=True, methods=["get"])
    def evaluation(self, request, org_id: int, pk: int):
        from .projects import evaluation

        return Response(evaluation(self.get_object()))

    @action(detail=True, methods=["get"])
    def report(self, request, org_id: int, pk: int):
        from .project_report import project_pdf, project_xlsx

        project = self.get_object()
        fmt = "xlsx" if request.query_params.get("als") == "xlsx" else "pdf"
        content = project_xlsx(project) if fmt == "xlsx" else project_pdf(project)
        return _file_response(
            content,
            f"Auswertung-{project.name}",
            fmt,
            request.query_params.get("download") == "1",
        )

    def _set_bookings(self, project: Project | None, ids: list[int], current: Project):
        bookings = Booking.objects.filter(organization=self.org, pk__in=ids).exclude(
            kind=Booking.Kind.TRANSFER
        )
        if project is None:
            bookings = bookings.filter(project=current)
        changed = 0
        for b in bookings.select_related("project", "organization"):
            if b.project_id == (project.pk if project else None):
                continue
            before = b.project.name if b.project_id else None
            b.project = project
            b.save(update_fields=["project", "updated_at"])
            record(
                self.org,
                self.request.user,
                "update",
                b,
                {"Veranstaltung": [before, project.name if project else None]},
            )
            changed += 1
        return changed

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def assign(self, request, org_id: int, pk: int):
        """{bookings: [ids]}: Buchungen der Veranstaltung zuordnen (auch aus
        abgeschlossenen Jahren, denn Beträge ändern sich dadurch nicht)."""
        project = self.get_object()
        changed = self._set_bookings(project, _ids(request.data.get("bookings")), project)
        return Response({"changed": changed})

    @action(detail=True, methods=["post"])
    @transaction.atomic
    def unassign(self, request, org_id: int, pk: int):
        project = self.get_object()
        changed = self._set_bookings(None, _ids(request.data.get("bookings")), project)
        return Response({"changed": changed})

    @action(detail=True, methods=["get"], url_path="event-candidates")
    def event_candidates(self, request, org_id: int, pk: int):
        """Termine der Organisation rund um den Zeitraum, die noch zu keiner
        anderen Veranstaltung gehören."""
        import datetime

        from events.models import Event

        project = self.get_object()
        start = project.starts_on - datetime.timedelta(days=60)
        end = (project.ends_on or project.starts_on) + datetime.timedelta(days=60)
        if term := request.query_params.get("suche", "").strip():
            qs = Event.objects.filter(organization=self.org, title__icontains=term)
        else:
            # Einzeltermine im Zeitraum und Serien, die dann noch laufen
            series_running = ~Q(repeat=Event.Repeat.NONE) & (
                Q(repeat_until__isnull=True) | Q(repeat_until__gte=start)
            )
            qs = Event.objects.filter(organization=self.org, starts_at__date__lte=end).filter(
                Q(starts_at__date__gte=start) | series_running
            )
        qs = qs.filter(Q(project__isnull=True) | Q(project=project)).order_by("starts_at")[:100]
        return Response(
            [
                {
                    "id": e.pk,
                    "title": e.title,
                    "starts_at": e.starts_at,
                    "ends_at": e.ends_at,
                    "all_day": e.all_day,
                    "is_series": e.is_series,
                    "linked": e.project_id == project.pk,
                }
                for e in qs
            ]
        )

    @action(detail=True, methods=["post"], url_path="link-events")
    @transaction.atomic
    def link_events(self, request, org_id: int, pk: int):
        """{events: [ids]} verknüpfen, {unlink: [ids]} lösen."""
        from events.models import Event

        project = self.get_object()
        link = _ids(request.data.get("events", []))
        unlink = _ids(request.data.get("unlink", []))
        for e in Event.objects.filter(organization=self.org, pk__in=link).exclude(project=project):
            if e.project_id:
                raise serializers.ValidationError(
                    gettext(
                        "Der Termin „{title}“ gehört schon zu einer anderen Veranstaltung."
                    ).format(title=e.title)
                )
            e.project = project
            e.save(update_fields=["project"])
            record(self.org, request.user, "update", e, {"Veranstaltung": [None, project.name]})
        for e in Event.objects.filter(organization=self.org, pk__in=unlink, project=project):
            e.project = None
            e.save(update_fields=["project"])
            record(self.org, request.user, "update", e, {"Veranstaltung": [project.name, None]})
        from .projects import evaluation

        return Response(evaluation(project))


class OrgEventProjectView(OrgCalendarMixin, APIView):
    """Termin einer Veranstaltung (Finanzen) zuordnen, eine neue dafür anlegen oder lösen.

    ``{"project": id}`` zuordnen, ``{"project": null}`` lösen, ``{"create": true}``
    neue Veranstaltung mit Titel und Datum des Termins anlegen und zuordnen.
    """

    @transaction.atomic
    def post(self, request, org_id: int, pk: int):
        event = self.own_event(pk)
        if self.viewer.finance != "edit":
            raise PermissionDenied(gettext("Dafür fehlt dir das Recht, die Kasse zu bearbeiten."))
        before = event.project.name if event.project else None
        if request.data.get("create"):
            project = projects.create_for_event(self.org, request.user, event)
        elif request.data.get("project") is None:
            project = None
        else:
            try:
                wanted = int(request.data["project"])
                project = Project.objects.get(organization=self.org, pk=wanted)
            except (Project.DoesNotExist, TypeError, ValueError) as exc:
                raise serializers.ValidationError(
                    {"project": gettext("Unbekannte Veranstaltung.")}
                ) from exc
        event.project = project
        event.save(update_fields=["project"])
        after = project.name if project else None
        if before != after:
            self.audit("update", event, {"Veranstaltung": [before, after]})
        event = self.visible_event(pk)
        return Response(event_data(event, self.viewer, self.base_url))
