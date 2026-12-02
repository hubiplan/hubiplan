"""API des Terminkalenders.

Drei Zugänge teilen dieselben Ansichten:

- Vorstand einer Organisation: ``/api/orgs/<org_id>/events/…``
- Abteilungsrolle: ``/api/depts/<dept_id>/events/…``
- Mitgliederbereich (nur lesen): ``/api/portal/<access_id>/events/…``

Dazu der öffentliche Link ohne Anmeldung: ``/api/public/calendar/<key>/``.
"""

from __future__ import annotations

from django.db import transaction
from django.http import HttpResponse
from django.utils import timezone
from django.utils.translation import gettext, pgettext
from rest_framework import serializers, status
from rest_framework.exceptions import NotFound, PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from access.api_base import OrgScopedMixin
from access.catalog import EVENTS_EDIT, EVENTS_VIEW
from audit.log import diff, record, snapshot
from core.tenancy import scope_of, set_rls
from core.versioning import Conflict, check_request
from memberaccess.access import _portal_access
from members.models import DepartmentMembership, today
from oidc import nc_talk
from organizations.models import Organization
from organizations.terms import fill
from organizations.tree import UnitTree
from portal.department_views import DepartmentScopedMixin

from . import (
    external,
    notify,
    pdf,
    recurrence,
    services,
)
from .data import (
    category_data,
    event_data,
    mails,
    occurrence_data,
)
from .models import (
    Event,
    EventCategory,
    EventException,
    EventResponse,
)
from .recurrence import is_rule_start, occurrences
from .serializers import (
    EventWriteSerializer,
    ExceptionSerializer,
    SeenExceptionSerializer,
)

TRACKED = ("starts_at", "ends_at", "all_day", "location", "address")


# --- Zugänge ---


class _CalendarMixin:
    """Gemeinsame Hilfen; ``viewer`` und ``base_url`` setzen die Zugänge."""

    viewer: services.Viewer
    base_url: str

    def audit(self, action: str, instance, changes: dict) -> None:
        record(self.viewer.org, self.request.user, action, instance, changes)

    def require_manage(self) -> None:
        if not self.viewer.can_manage:
            raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))

    def chosen_unit(self, payload, current):
        """Für welche Einheit der Termin gilt.

        Im Vereinskalender kann der Vorstand eine Untereinheit ohne eigene
        Verwaltung wählen (``department_id``; leer = die Einheit selbst).
        Sonst bleibt es bei ``current``.
        """
        if "department_id" not in payload or self.viewer.kind != "org":
            return current
        raw = payload.get("department_id")
        if raw in (None, ""):
            return None
        try:
            unit_id = int(raw)
        except (TypeError, ValueError):
            unit_id = None
        if unit_id is None or unit_id not in self.viewer.board_units:
            raise serializers.ValidationError(
                {
                    "department_id": gettext(
                        "Für diese Untereinheit kannst du hier keine Termine anlegen."
                    )
                }
            )
        from organizations.models import Department

        return Department.objects.get(pk=unit_id, organization=self.viewer.org)

    def visible_event(self, pk: int) -> Event:
        event = (
            self.viewer.events().prefetch_related("attachments", "exceptions").filter(pk=pk).first()
        )
        if event is None:
            raise NotFound()
        return event

    def own_event(self, pk: int) -> Event:
        event = self.visible_event(pk)
        if not self.viewer.can_edit(event):
            raise PermissionDenied(gettext("Diesen Termin kannst du hier nicht bearbeiten."))
        return event

    def own_event_for_change(self, pk: int) -> Event:
        """Termin zum Ändern oder Löschen: Zeile sperren, dann frisch lesen und die
        mitgeschickte Fassung prüfen (core/versioning.py). In einer Transaktion aufrufen."""
        list(Event._base_manager.select_for_update().filter(pk=pk).values_list("pk"))
        event = self.own_event(pk)
        check_request(
            self.request,
            event,
            pgettext("kalender", "Der Termin wurde inzwischen geändert. Bitte neu laden."),
        )
        return event


class OrgCalendarMixin(_CalendarMixin, OrgScopedMixin):
    read_permission = EVENTS_VIEW
    write_permission = EVENTS_EDIT
    allowed_org_types = (Organization.Type.FEDERATION, Organization.Type.CLUB)

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not services.module_on(self.org):
            raise NotFound(
                gettext("Der Terminkalender ist für diese Organisation nicht freigeschaltet.")
            )
        self.viewer = services.org_viewer(request.user, self.org, self.org_permissions)
        self.base_url = f"/api/orgs/{self.org.pk}/events/"


class DeptCalendarMixin(_CalendarMixin, DepartmentScopedMixin):
    read_permission = EVENTS_VIEW
    write_permission = EVENTS_EDIT

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if not services.module_on(self.org):
            raise NotFound(
                fill("Der Terminkalender ist für {e_akk} nicht freigeschaltet.", self.org)
            )
        self.viewer = services.department_viewer(self.ctx)
        self.base_url = f"/api/depts/{self.dept.pk}/events/"


class PortalCalendarMixin(_CalendarMixin):
    """Mitgliederbereich: nur lesen, im Kontext des Vereins."""

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        access = _portal_access(request.user, kwargs["access_id"])
        club = access.organization
        if not services.module_on(club):
            raise NotFound(fill("Der Terminkalender ist für {e_akk} nicht freigeschaltet.", club))
        # Wie im Abteilungsbereich: Kontext des Vereins (die Middleware setzt ihn zurück)
        set_rls(club.pk, request.user.pk, scope_id=scope_of(club.pk))
        on = today()
        depts = list(
            DepartmentMembership.objects.filter(
                membership_id=access.membership_id, valid_from__lte=on
            )
            .exclude(valid_until__lt=on)
            .values_list("department_id", flat=True)
        )
        # Vorstandsmitglieder sehen auch die Termine „nur Vorstand“ (wie in der Verwaltung)
        self.viewer = services.member_viewer(
            club, depts, access.membership_id, sees_board=services.is_board(request.user, club)
        )
        self.access = access
        self.base_url = f"/api/portal/{access.pk}/events/"


# --- Weitergabe der Termine nach oben und unten ---


# --- Ansichten (für alle Zugänge gleich) ---


class _EventList(APIView):
    """GET: Einzeltermine im Zeitraum (``from``/``to``) · POST: Termin anlegen."""

    def get(self, request, **kwargs):
        start, end = services.parse_range(request.query_params)
        items = occurrences(self.viewer.events(), start, end)
        if request.query_params.get("upcoming") == "1":
            now = timezone.now()
            items = [o for o in items if o.ends_at >= now or o.event.all_day][:8]
        mine = None
        if self.viewer.kind == "member":
            mine = dict(
                EventResponse.objects.filter(
                    membership_id=self.viewer.membership_id,
                    event_id__in={o.event.pk for o in items if o.event.rsvp_enabled},
                ).values_list("event_id", "status")
            )
        video = nc_talk.rooms_for(items)
        return Response(
            {
                "from": start,
                "to": end,
                "items": [occurrence_data(o, self.viewer, mine, video) for o in items],
                "can_manage": self.viewer.can_manage,
                # Zu- und Absagen und E-Mails bei Terminen eines Vereins oder Zugs
                "rsvp_allowed": self.viewer.can_manage
                and self.viewer.org.type == Organization.Type.CLUB,
                # Wählbar sind nur die Kategorien des eigenen Kalenders (Abteilung: Verein)
                "categories": [
                    {**category_data(c), "is_active": c.is_active}
                    for c in EventCategory.objects.filter(organization=self.viewer.org)
                ],
                # Vereinskalender: Untereinheiten, für die der Vorstand Termine anlegt
                "units": self.unit_choices(),
            }
        )

    def unit_choices(self) -> list[dict]:
        if not self.viewer.board_units:
            return []
        tree = UnitTree.of(self.viewer.org.pk)
        return [
            {"id": pk, "name": tree.nodes[pk].name, "path": tree.path(pk), "depth": tree.depth(pk)}
            for pk in self.viewer.board_units
            if pk in tree.nodes
        ]

    @transaction.atomic
    def post(self, request, **kwargs):
        self.require_manage()
        department = self.chosen_unit(request.data, self.viewer.department)
        data = EventWriteSerializer(
            data=request.data,
            context={"org": self.viewer.org, "department": department},
        )
        data.is_valid(raise_exception=True)
        event = data.save(
            organization=self.viewer.org,
            department=department,
            created_by=request.user,
        )
        self.audit("create", event, diff({}, snapshot(event)))
        if data.notify:
            mails(event, notify.INVITE)
        event = self.visible_event(event.pk)
        return Response(event_data(event, self.viewer, self.base_url), status=201)


class _EventDetail(APIView):
    def get(self, request, pk: int, **kwargs):
        event = self.visible_event(pk)
        return Response(event_data(event, self.viewer, self.base_url))

    @transaction.atomic
    def patch(self, request, pk: int, **kwargs):
        event = self.own_event_for_change(pk)
        meeting = getattr(event, "meeting", None)
        if meeting is not None and meeting.status == meeting.Status.DONE:
            raise serializers.ValidationError(
                {
                    "detail": gettext(
                        "Das Protokoll ist freigegeben. Die Versammlung lässt sich nicht mehr "
                        "ändern."
                    )
                }
            )
        before = snapshot(event)
        tracked = {f: getattr(event, f) for f in TRACKED}
        was_cancelled, old_start = event.is_cancelled, event.starts_at
        department = self.chosen_unit(request.data, event.department)
        data = EventWriteSerializer(
            event,
            data=request.data,
            partial=True,
            context={"org": self.viewer.org, "department": department},
        )
        data.is_valid(raise_exception=True)
        event = data.save(department=department)
        moved = any(getattr(event, f) != v for f, v in tracked.items())
        if moved:
            event.changed_at = timezone.now()
            event.save(update_fields=["changed_at"])
        if event.starts_at != old_start and not event.is_series:
            # Verknüpfte Wettbewerbe bekommen das neue Datum (Ralf 2026-11-09)
            from competitions.event_views import follow_event

            follow_event(request.user, event)
        if event.starts_at != old_start and event.reminded_at:
            # Neuer Zeitpunkt: Erinnerung noch einmal
            event.reminded_at = None
            event.save(update_fields=["reminded_at"])
        if event.is_cancelled and not was_cancelled and not event.is_series:
            # Abgesagt: Anmeldungen kostenfrei stornieren, Rechnungen gutschreiben (A3)
            from registrations.services import event_cancelled

            event_cancelled(event, request.user)
        if data.notify:
            if event.is_cancelled and not was_cancelled:
                mails(event, notify.CANCEL)
            elif moved and not event.is_cancelled:
                mails(event, notify.CHANGE)
        removed = 0
        if not event.is_series:
            event.exceptions.all().delete()
        else:
            removed = recurrence.shift_exceptions(event, old_start)
        changes = diff(before, snapshot(event))
        changes.pop("changed_at", None)
        if removed:
            changes["Abweichungen"] = [
                None,
                f"{removed} passen nicht mehr zur Regel und wurden entfernt",
            ]
        if changes:
            self.audit("update", event, changes)
        event = self.visible_event(event.pk)
        return Response(event_data(event, self.viewer, self.base_url))

    @transaction.atomic
    def delete(self, request, pk: int, **kwargs):
        event = self.own_event_for_change(pk)
        if hasattr(event, "meeting"):
            raise serializers.ValidationError(
                {
                    "detail": gettext(
                        "Der Termin gehört zu einer Versammlung. Bitte die Versammlung absagen "
                        "oder dort löschen."
                    )
                }
            )
        from registrations.models import Registration

        if Registration.objects.filter(setup__event=event).exists():
            raise serializers.ValidationError(
                {
                    "detail": gettext(
                        "Zu diesem Termin gibt es Anmeldungen. Bitte den Termin absagen statt "
                        "ihn zu löschen."
                    )
                }
            )
        self.audit("delete", event, diff(snapshot(event), {}))
        event.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class _EventNotify(APIView):
    """Eingeladene per E-Mail über eine Änderung oder Absage informieren.

    Beim Autospeichern geht jede Änderung einzeln an den Server; die Mail
    verschickt der Vorstand deshalb ausdrücklich, wenn er fertig ist.
    """

    @transaction.atomic
    def post(self, request, pk: int, **kwargs):
        event = self.own_event(pk)
        kind = request.data.get("kind")
        if kind == notify.CANCEL and event.is_cancelled:
            mails(event, notify.CANCEL)
        elif kind == notify.CHANGE and not event.is_cancelled:
            mails(event, notify.CHANGE)
        else:
            raise serializers.ValidationError({"kind": gettext("Passt nicht zum Termin.")})
        return Response(status=status.HTTP_204_NO_CONTENT)


class _EventVideo(APIView):
    """POST: Videoraum (Nextcloud Talk) zum Termin anlegen · DELETE: Raum löschen."""

    def post(self, request, pk: int, **kwargs):
        event = self.own_event(pk)
        if event.external_source_id or event.is_cancelled:
            raise serializers.ValidationError(
                {"detail": gettext("Zu diesem Termin lässt sich kein Videoraum anlegen.")}
            )
        try:
            nc_talk.create(event, request.user)
        except nc_talk.FilesError as exc:
            raise serializers.ValidationError({"detail": str(exc)}) from exc
        event = self.visible_event(event.pk)
        return Response(event_data(event, self.viewer, self.base_url), status=201)

    def delete(self, request, pk: int, **kwargs):
        event = self.own_event(pk)
        room = nc_talk.room_of(event)
        if room is not None and not nc_talk.delete(room, request.user):
            raise serializers.ValidationError(
                {
                    "detail": gettext(
                        "Die Nextcloud hat den Videoraum nicht gelöscht. HUBIplan versucht es "
                        "nachts erneut."
                    )
                }
            )
        event = self.visible_event(event.pk)
        return Response(event_data(event, self.viewer, self.base_url))


class _EventOccurrence(APIView):
    """PUT: einzelnen Serientermin verschieben oder absagen · DELETE: zurücksetzen."""

    def _target(self, request, pk: int):
        event = self.own_event(pk)
        if not event.is_series:
            raise serializers.ValidationError(gettext("Das ist kein Serientermin."))
        data = ExceptionSerializer(data=request.data)
        data.is_valid(raise_exception=True)
        original = data.validated_data["original_start"]
        if not is_rule_start(event, original):
            raise serializers.ValidationError(
                {"original_start": gettext("Zu diesem Zeitpunkt gibt es keinen Termin der Serie.")}
            )
        self._check_seen(request, event, original)
        return event, data.validated_data, original

    def _check_seen(self, request, event, original) -> None:
        """Mit ``seen`` (Abweichung, wie die Oberfläche sie zeigte, oder ``null``) überschreibt
        die Anfrage keine Änderung, die jemand anderes inzwischen am selben Termin gemacht hat.
        Ohne ``seen`` (ältere App) wird nicht geprüft."""
        if not isinstance(request.data, dict) or "seen" not in request.data:
            return
        # Serie sperren: zwei Anfragen zum selben Termin laufen nacheinander
        list(Event._base_manager.select_for_update().filter(pk=event.pk).values_list("pk"))
        current = EventException.objects.filter(event=event, original_start=original).first()
        seen = request.data["seen"]
        if seen is not None:
            check = SeenExceptionSerializer(data=seen)
            check.is_valid(raise_exception=True)
            seen = check.validated_data
        same = (seen is None) == (current is None) and (
            current is None
            or (
                seen.get("is_cancelled", False) == current.is_cancelled
                and seen.get("starts_at") == current.starts_at
                and seen.get("ends_at") == current.ends_at
                and seen.get("note", "") == current.note
            )
        )
        if not same:
            raise Conflict(
                gettext("Dieser Termin der Serie wurde inzwischen geändert. Bitte neu laden.")
            )

    @transaction.atomic
    def put(self, request, pk: int, **kwargs):
        event, values, original = self._target(request, pk)
        exc, _ = EventException.objects.update_or_create(
            event=event,
            original_start=original,
            defaults={
                "is_cancelled": values.get("is_cancelled", False),
                "starts_at": values.get("starts_at"),
                "ends_at": values.get("ends_at"),
                "note": values.get("note", ""),
            },
        )
        label = f"{event.title} am {timezone.localtime(original):%d.%m.%Y}"
        state = "abgesagt" if exc.is_cancelled else "verschoben" if exc.starts_at else "Hinweis"
        self.audit("update", event, {"Serientermin": [label, state]})
        event = self.visible_event(event.pk)
        return Response(event_data(event, self.viewer, self.base_url))

    @transaction.atomic
    def delete(self, request, pk: int, **kwargs):
        event, _, original = self._target(request, pk)
        deleted, _ = EventException.objects.filter(event=event, original_start=original).delete()
        if deleted:
            label = f"{event.title} am {timezone.localtime(original):%d.%m.%Y}"
            self.audit("update", event, {"Serientermin": [label, "wie in der Serie"]})
        event = self.visible_event(event.pk)
        return Response(event_data(event, self.viewer, self.base_url))


class _Program(APIView):
    """Jahresprogramm als PDF: Mitglieder- und öffentliche Termine des Jahres."""

    def get(self, request, **kwargs):
        try:
            year = int(request.query_params.get("year") or timezone.localdate().year)
        except ValueError:
            year = timezone.localdate().year
        year = max(2000, min(year, 2100))
        viewer = self.viewer
        start, end = pdf.year_bounds(year)
        events = viewer.events().filter(visibility__in=services.SHARED)
        if viewer.kind == "org" and request.query_params.get("departments") != "1":
            events = events.filter(department__isnull=True)
        items = [o for o in occurrences(events, start, end) if not o.is_cancelled]
        owner = viewer.department or viewer.org
        chain = (
            [viewer.department, *viewer.org.ancestors()]
            if viewer.department
            else list(viewer.org.ancestors())
        )
        content = pdf.render(owner.name, viewer.org, chain, year, items, viewer.owns)
        response = HttpResponse(content, content_type="application/pdf")
        response["Content-Disposition"] = f'inline; filename="Jahresprogramm-{year}.pdf"'
        return response


class _EventHide(APIView):
    """Einen fremden Termin hier ausblenden (bleibt es bei jedem Abruf)."""

    @transaction.atomic
    def post(self, request, pk: int, **kwargs):
        event = self.visible_event(pk)
        if not (
            event.external_source_id
            and self.viewer.kind == "org"
            and self.viewer.can_manage
            and self.viewer.owns(event)
        ):
            raise PermissionDenied(gettext("Diesen Termin kannst du hier nicht ausblenden."))
        self.audit(
            "update",
            event.external_source,
            {"Ausgeblendet": [None, f"{event.title} ({event.starts_at:%d.%m.%Y})"]},
        )
        external.hide(event)
        return Response(status=status.HTTP_204_NO_CONTENT)


# --- Zu- und Absagen ---


# --- Kalenderdateien ---


class OrgEventListView(OrgCalendarMixin, _EventList):
    pass


class OrgEventDetailView(OrgCalendarMixin, _EventDetail):
    pass


class OrgEventNotifyView(OrgCalendarMixin, _EventNotify):
    pass


class OrgEventVideoView(OrgCalendarMixin, _EventVideo):
    pass


class OrgEventProjectView(OrgCalendarMixin, APIView):
    """Termin einer Veranstaltung (Finanzen) zuordnen, eine neue dafür anlegen oder lösen.

    ``{"project": id}`` zuordnen, ``{"project": null}`` lösen, ``{"create": true}``
    neue Veranstaltung mit Titel und Datum des Termins anlegen und zuordnen.
    """

    @transaction.atomic
    def post(self, request, org_id: int, pk: int):
        from finance.models import Project

        event = self.own_event(pk)
        if self.viewer.finance != "edit":
            raise PermissionDenied(gettext("Dafür fehlt dir das Recht, die Kasse zu bearbeiten."))
        before = event.project.name if event.project else None
        if request.data.get("create"):
            from finance import projects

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


class OrgEventOccurrenceView(OrgCalendarMixin, _EventOccurrence):
    pass


class OrgProgramView(OrgCalendarMixin, _Program):
    pass


class OrgEventHideView(OrgCalendarMixin, _EventHide):
    pass


# Abteilung
class DeptEventListView(DeptCalendarMixin, _EventList):
    pass


class DeptEventDetailView(DeptCalendarMixin, _EventDetail):
    pass


class DeptEventNotifyView(DeptCalendarMixin, _EventNotify):
    pass


class DeptEventVideoView(DeptCalendarMixin, _EventVideo):
    pass


class DeptEventOccurrenceView(DeptCalendarMixin, _EventOccurrence):
    pass


class DeptProgramView(DeptCalendarMixin, _Program):
    pass


# Mitgliederbereich (nur lesen)
class PortalEventListView(PortalCalendarMixin, _EventList):
    http_method_names = ["get", "head", "options"]


class PortalEventDetailView(PortalCalendarMixin, _EventDetail):
    http_method_names = ["get", "head", "options"]


class PortalProgramView(PortalCalendarMixin, _Program):
    pass


# --- öffentlicher Link ohne Anmeldung ---
