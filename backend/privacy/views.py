"""Schnittstelle der Datenschutz-Werkzeuge: Verzeichnis, Auftragsverarbeiter, Datenpannen."""

from __future__ import annotations

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext as _
from rest_framework import serializers
from rest_framework.exceptions import APIException, NotFound, PermissionDenied, ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from access.models import Role
from access.permissions import permissions_in
from accounts import step_up
from accounts.mfa_policy import has_mfa
from audit.log import record
from core import datenschutz
from core.tenancy import scope_of, set_rls
from finance.views import _file_response
from organizations.models import Organization
from organizations.views import IsPlatformAdmin

from . import (
    access,
    betreiber,
    dsfa,
    fassungen,
    konzept,
    report,
    report_betreiber,
    services,
    vertraulichkeit,
)
from .models import ConceptVersion, DataBreach, PrivacySettings, ProcessingActivity

MAX_ACTIVITIES = 100
MAX_BREACHES = 500


def conflict():
    exc = APIException(_("Der Eintrag wurde inzwischen geändert. Bitte neu laden."))
    exc.status_code = 409
    return exc


def iso(value):
    return value.isoformat() if value else None


def breach_data(b: DataBreach, now) -> dict:
    return {
        "id": b.pk,
        "title": b.title,
        "discovered_at": iso(b.discovered_at),
        "occurred": b.occurred,
        "description": b.description,
        "categories": b.categories,
        "affected": b.affected,
        "consequences": b.consequences,
        "measures": b.measures,
        "risk": b.risk,
        "report_deadline": iso(b.report_deadline),
        "reported_at": iso(b.reported_at),
        "report_reference": b.report_reference,
        "no_report_reason": b.no_report_reason,
        "notified_at": iso(b.notified_at),
        "closed_at": iso(b.closed_at),
        "status": services.breach_status(b, now),
        "created_by": (b.created_by.get_full_name() or b.created_by.email) if b.created_by else "",
        "version": b.version,
    }


class SettingsInput(serializers.Serializer):
    version = serializers.IntegerField(min_value=1, required=False)
    pledge_off_roles = serializers.ListField(
        child=serializers.IntegerField(min_value=1), max_length=500, required=False
    )
    dpo_name = serializers.CharField(max_length=200, required=False, allow_blank=True)
    dpo_contact = serializers.CharField(max_length=300, required=False, allow_blank=True)
    hoster = serializers.CharField(max_length=300, required=False, allow_blank=True)
    toms = serializers.CharField(max_length=10000, required=False, allow_blank=True)


class ActivityInput(serializers.Serializer):
    version = serializers.IntegerField(min_value=1, required=False)
    title = serializers.CharField(max_length=200, required=False)
    purpose = serializers.CharField(max_length=3000, required=False, allow_blank=True)
    legal_basis = serializers.CharField(max_length=300, required=False, allow_blank=True)
    subjects = serializers.CharField(max_length=300, required=False, allow_blank=True)
    categories = serializers.CharField(max_length=3000, required=False, allow_blank=True)
    recipients = serializers.CharField(max_length=3000, required=False, allow_blank=True)
    third_country = serializers.CharField(max_length=300, required=False, allow_blank=True)
    retention = serializers.CharField(max_length=3000, required=False, allow_blank=True)


class HideInput(serializers.Serializer):
    key = serializers.CharField(max_length=40)
    hidden = serializers.BooleanField()


class BreachInput(serializers.Serializer):
    version = serializers.IntegerField(min_value=1, required=False)
    title = serializers.CharField(max_length=200, required=False)
    discovered_at = serializers.DateTimeField(required=False)
    occurred = serializers.CharField(max_length=200, required=False, allow_blank=True)
    description = serializers.CharField(max_length=5000, required=False, allow_blank=True)
    categories = serializers.CharField(max_length=2000, required=False, allow_blank=True)
    affected = serializers.CharField(max_length=300, required=False, allow_blank=True)
    consequences = serializers.CharField(max_length=3000, required=False, allow_blank=True)
    measures = serializers.CharField(max_length=5000, required=False, allow_blank=True)
    risk = serializers.ChoiceField(choices=DataBreach.Risk.choices, required=False)
    reported_at = serializers.DateTimeField(required=False, allow_null=True)
    report_reference = serializers.CharField(max_length=100, required=False, allow_blank=True)
    no_report_reason = serializers.CharField(max_length=3000, required=False, allow_blank=True)
    notified_at = serializers.DateTimeField(required=False, allow_null=True)
    closed = serializers.BooleanField(required=False)


class Base(APIView):
    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        self.scope = access.scope_for(request.user, kwargs.get("org_id"))

    @property
    def org(self):
        return self.scope.org


class OverviewView(Base):
    """GET Verzeichnis (``?als=pdf``: als PDF), Auftragsverarbeiter und Stand der Pannen."""

    def get(self, request, **kwargs):
        settings = services.settings_for(self.org)
        if request.query_params.get("als") == "pdf":
            return _file_response(
                report.register_pdf(self.org, settings),
                _("Verarbeitungsverzeichnis"),
                "pdf",
                request.query_params.get("download") == "1",
            )
        now = timezone.now()
        return Response(
            {
                "controller": services.controller(self.org),
                "settings": {
                    "dpo_name": settings.dpo_name,
                    "dpo_contact": settings.dpo_contact,
                    "hoster": settings.hoster,
                    "toms": settings.toms,
                    "version": settings.version,
                },
                "activities": services.activities(
                    self.org, settings, with_hidden=self.scope.can_edit
                ),
                "processors": services.processors(self.org),
                "open_breaches": [breach_data(b, now) for b in services.open_breaches(self.org)],
                "can_edit": self.scope.can_edit,
                "can_partners": "partners.view" in self.scope.permissions,
                "operator": {"name": betreiber.operator()["name"]},
            }
        )


class ConceptView(Base):
    """GET Bausteine des Datenschutzkonzepts: gemessene Maßnahmen (Betreiber und Verein),
    Löschkonzept mit dem letzten Lauf der Löschjobs, Rechte je Rolle und Stand der Freigabe.
    ``?als=pdf``: Gesamt-PDF als Entwurf."""

    def get(self, request, **kwargs):
        if request.query_params.get("als") == "pdf":
            return _file_response(
                report.concept_pdf(self.org),
                _("Datenschutzkonzept"),
                "pdf",
                request.query_params.get("download") == "1",
            )
        settings = services.settings_for(self.org)
        rows = services.activities(self.org, settings, with_hidden=False)
        jobs = konzept.jobs_status()
        by_key = {a.key: a for a in datenschutz.activities()}
        return Response(
            {
                "measures": {
                    "operator": konzept.operator_measures(jobs),
                    "club": konzept.club_measures(self.org),
                    "text": settings.toms,
                },
                "deletion": konzept.deletion_plan(rows, by_key, jobs),
                "rights": konzept.rights_matrix(self.org),
                "approval": approval_state(request.user, self.org),
                "pledge": pledge_state(self.org, settings, self.scope.can_edit),
                "checks": {
                    "dsfa": dsfa.precheck(self.org),
                    "dpo": dsfa.dpo_hint(self.org, settings),
                },
            }
        )


def pledge_state(org, settings, can_edit: bool) -> dict:
    confirmed, required = vertraulichkeit.counts(org)
    return {
        "roles": vertraulichkeit.roles(org),
        "confirmed": confirmed,
        "required": required,
        "settings_version": settings.version,
        "can_edit": can_edit,
    }


def approval_state(user, org) -> dict:
    last = fassungen.latest(org)
    represents = fassungen.represents(user, org)
    return {
        "latest": fassungen.version_data(last) if last else None,
        "changed": bool(last) and last.fingerprint != fassungen.fingerprint(org, fresh=True),
        "represents": represents,
        "has_mfa": has_mfa(user),
        "can_approve": represents and has_mfa(user),
        "versions": [
            fassungen.version_data(v)
            for v in ConceptVersion.objects.filter(organization=org).defer("pdf")
        ],
    }


class ConceptVersionListView(Base):
    """POST Datenschutzkonzept freigeben: nur Vertreter nach § 26 BGB mit Zwei-Faktor-Anmeldung
    und frischer Bestätigung (Fachfragen F2 und F10)."""

    def post(self, request, **kwargs):
        if not fassungen.represents(request.user, self.org):
            raise PermissionDenied(
                _("Freigeben dürfen nur Personen, die den Verein nach § 26 BGB vertreten.")
            )
        if not has_mfa(request.user):
            raise PermissionDenied(
                _("Für die Freigabe braucht dein Konto die Zwei-Faktor-Anmeldung.")
            )
        step_up.require(request)
        version = fassungen.approve(self.org, request.user)
        record(
            self.org,
            request.user,
            "create",
            version,
            {_("Freigabe"): [None, f"{version.number} · SHA-256 {version.checksum}"]},
        )
        return Response(fassungen.version_data(version), status=201)


class ConceptVersionDetailView(Base):
    """GET das bei der Freigabe abgelegte PDF einer Fassung."""

    def get(self, request, pk, **kwargs):
        v = get_object_or_404(ConceptVersion, pk=pk, organization=self.org)
        return _file_response(
            bytes(v.pdf),
            _("Datenschutzkonzept Fassung {number}").format(number=v.number),
            "pdf",
            request.query_params.get("download") == "1",
        )


class PledgeView(APIView):
    """GET/POST Verpflichtung auf Vertraulichkeit des angemeldeten Kontos. Für alle mit einer
    Rolle im Verein, auch ohne Recht auf die Datenschutz-Werkzeuge."""

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        org = Organization.objects.filter(
            pk=kwargs.get("org_id"), type__in=["club", "federation"]
        ).first()
        if org is None or not permissions_in(request.user, org):
            raise NotFound()
        set_rls(org.pk, request.user.pk, scope_id=scope_of(org.pk))
        if not vertraulichkeit.has_role(request.user, org):
            raise NotFound()
        self.org = org

    def get(self, request, **kwargs):
        return Response(vertraulichkeit.state(request.user, self.org))

    def post(self, request, **kwargs):
        pledge = vertraulichkeit.confirm(request.user, self.org)
        record(
            self.org,
            request.user,
            "create",
            pledge,
            {_("Verpflichtung auf Vertraulichkeit"): [None, _("bestätigt")]},
        )
        return Response(vertraulichkeit.state(request.user, self.org), status=201)


class AvvView(Base):
    """GET Muster des Vertrags zur Auftragsverarbeitung mit dem Betreiber, als PDF."""

    def get(self, request, **kwargs):
        return _file_response(
            report_betreiber.avv_pdf(self.org),
            _("Vertrag zur Auftragsverarbeitung"),
            "pdf",
            request.query_params.get("download") == "1",
        )


class OperatorInput(serializers.Serializer):
    version = serializers.IntegerField(min_value=1, required=False)
    dpo_name = serializers.CharField(max_length=200, required=False, allow_blank=True)
    dpo_contact = serializers.CharField(max_length=300, required=False, allow_blank=True)
    toms = serializers.CharField(max_length=10000, required=False, allow_blank=True)
    subprocessors = serializers.CharField(max_length=5000, required=False, allow_blank=True)


class PlatformPrivacyView(APIView):
    """Plattform › Datenschutz: Angaben des Betreibers, Verzeichnis als Auftragsverarbeiter
    (``?als=pdf``) und Muster des Vertrags ohne Verein (``?als=avv``)."""

    permission_classes = [IsPlatformAdmin]

    def get(self, request, **kwargs):
        als = request.query_params.get("als")
        if als in ("pdf", "avv"):
            pdf = (
                report_betreiber.operator_register_pdf()
                if als == "pdf"
                else report_betreiber.avv_pdf()
            )
            name = (
                _("Verzeichnis als Auftragsverarbeiter")
                if als == "pdf"
                else _("Vertrag zur Auftragsverarbeitung")
            )
            return _file_response(pdf, name, "pdf", request.query_params.get("download") == "1")
        settings = betreiber.settings_for_operator()
        return Response(
            {
                "operator": betreiber.operator(),
                "settings": {
                    "dpo_name": settings.dpo_name,
                    "dpo_contact": settings.dpo_contact,
                    "toms": settings.toms,
                    "subprocessors": settings.subprocessors,
                    "version": settings.version,
                },
                "measures": konzept.operator_measures(),
                "clubs": betreiber.register(),
            }
        )

    @transaction.atomic
    def put(self, request, **kwargs):
        ser = OperatorInput(data=request.data)
        ser.is_valid(raise_exception=True)
        data = dict(ser.validated_data)
        version = data.pop("version", None)
        org = betreiber.platform()
        obj = PrivacySettings.objects.select_for_update().filter(organization=org).first()
        if obj is None:
            obj = betreiber.settings_for_operator()
        elif version is not None and version != obj.version:
            raise conflict()
        else:
            obj.version += 1
        for field, value in data.items():
            setattr(obj, field, value.strip())
        obj.updated_by = request.user
        obj.save()
        record(org, request.user, "update", obj, {_("Datenschutz"): [None, ", ".join(data)]})
        return Response({**{f: getattr(obj, f) for f in data}, "version": obj.version})


class SettingsView(Base):
    @transaction.atomic
    def put(self, request, **kwargs):
        access.require_edit(self.scope)
        ser = SettingsInput(data=request.data)
        ser.is_valid(raise_exception=True)
        data = dict(ser.validated_data)
        version = data.pop("version", None)
        obj = PrivacySettings.objects.select_for_update().filter(organization=self.org).first()
        if obj is None:
            obj = services.settings_for(self.org)
        elif version is not None and version != obj.version:
            raise conflict()
        else:
            obj.version += 1
        if "pledge_off_roles" in data:
            known = set(Role.objects.filter(organization=self.org).values_list("pk", flat=True))
            data["pledge_off_roles"] = sorted(set(data["pledge_off_roles"]) & known)
        for field, value in data.items():
            setattr(obj, field, value.strip() if isinstance(value, str) else value)
        obj.updated_by = request.user
        obj.save()
        record(self.org, request.user, "update", obj, {_("Datenschutz"): [None, ", ".join(data)]})
        return Response({**{f: getattr(obj, f) for f in data}, "version": obj.version})


class HideView(Base):
    @transaction.atomic
    def post(self, request, **kwargs):
        """Vorschlag aus dem Verzeichnis nehmen oder wieder aufnehmen."""
        access.require_edit(self.scope)
        ser = HideInput(data=request.data)
        ser.is_valid(raise_exception=True)
        key, hidden = ser.validated_data["key"], ser.validated_data["hidden"]
        activity = datenschutz.activity(key)
        if activity is None:
            raise ValidationError({"key": _("Unbekannter Vorschlag.")})
        obj = PrivacySettings.objects.select_for_update().filter(organization=self.org).first()
        obj = obj or services.settings_for(self.org)
        keys = set(obj.hidden_keys or [])
        keys = keys | {key} if hidden else keys - {key}
        obj.hidden_keys = sorted(keys)
        obj.updated_by = request.user
        obj.save()
        title = _(activity.title)
        record(
            self.org,
            request.user,
            "update",
            obj,
            {_("Verarbeitungsverzeichnis"): [None if hidden else title, title if hidden else None]},
        )
        return Response({"hidden_keys": obj.hidden_keys})


class ActivityListView(Base):
    @transaction.atomic
    def post(self, request, **kwargs):
        access.require_edit(self.scope)
        ser = ActivityInput(data=request.data)
        ser.is_valid(raise_exception=True)
        data = dict(ser.validated_data)
        data.pop("version", None)
        if not (data.get("title") or "").strip():
            raise ValidationError({"title": _("Bitte eine Bezeichnung eingeben.")})
        if ProcessingActivity.objects.filter(organization=self.org).count() >= MAX_ACTIVITIES:
            raise ValidationError({"detail": _("Höchstens 100 eigene Tätigkeiten.")})
        a = ProcessingActivity.objects.create(
            organization=self.org, **{k: v.strip() for k, v in data.items()}
        )
        record(self.org, request.user, "create", a, {_("Verarbeitungstätigkeit"): [None, a.title]})
        return Response({**services.own_data(a), "hidden": False}, status=201)


class ActivityDetailView(Base):
    @transaction.atomic
    def patch(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        qs = ProcessingActivity.objects.filter(organization=self.org).select_for_update()
        a = get_object_or_404(qs, pk=pk)
        ser = ActivityInput(data=request.data, partial=True)
        ser.is_valid(raise_exception=True)
        data = dict(ser.validated_data)
        version = data.pop("version", None)
        if version is not None and version != a.version:
            raise conflict()
        before = a.title
        for field, value in data.items():
            setattr(a, field, value.strip())
        if not a.title:
            raise ValidationError({"title": _("Bitte eine Bezeichnung eingeben.")})
        a.version += 1
        a.save()
        record(
            self.org, request.user, "update", a, {_("Verarbeitungstätigkeit"): [before, a.title]}
        )
        return Response({**services.own_data(a), "hidden": False})

    @transaction.atomic
    def delete(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        a = get_object_or_404(ProcessingActivity.objects.filter(organization=self.org), pk=pk)
        record(self.org, request.user, "delete", a, {_("Verarbeitungstätigkeit"): [a.title, None]})
        a.delete()
        return Response(status=204)


def apply_breach(b: DataBreach, data: dict) -> None:
    closed = data.pop("closed", None)
    for field, value in data.items():
        setattr(b, field, value.strip() if isinstance(value, str) else value)
    if not (b.title or "").strip():
        raise ValidationError({"title": _("Bitte eine Kurzbezeichnung eingeben.")})
    if b.discovered_at is None:
        raise ValidationError({"discovered_at": _("Bitte angeben, wann die Panne bekannt wurde.")})
    now = timezone.now()
    if b.discovered_at > now:
        raise ValidationError({"discovered_at": _("Der Zeitpunkt liegt in der Zukunft.")})
    for field in ("reported_at", "notified_at"):
        value = getattr(b, field)
        if value and value < b.discovered_at:
            raise ValidationError({field: _("Der Zeitpunkt liegt vor dem Bekanntwerden.")})
    if closed is True and not b.closed_at:
        if b.needs_report and not b.reported_at and not b.no_report_reason:
            raise ValidationError(
                {
                    "closed": _(
                        "Vor dem Abschluss bitte die Meldung an die Aufsichtsbehörde eintragen "
                        "oder begründen, warum nicht gemeldet wurde."
                    )
                }
            )
        b.closed_at = now
    elif closed is False:
        b.closed_at = None


class BreachListView(Base):
    def get(self, request, **kwargs):
        now = timezone.now()
        rows = DataBreach.objects.filter(organization=self.org).select_related("created_by")
        return Response(
            {"items": [breach_data(b, now) for b in rows], "can_edit": self.scope.can_edit}
        )

    @transaction.atomic
    def post(self, request, **kwargs):
        access.require_edit(self.scope)
        ser = BreachInput(data=request.data)
        ser.is_valid(raise_exception=True)
        data = dict(ser.validated_data)
        data.pop("version", None)
        if DataBreach.objects.filter(organization=self.org).count() >= MAX_BREACHES:
            raise ValidationError({"detail": _("Zu viele Einträge.")})
        b = DataBreach(organization=self.org, created_by=request.user)
        apply_breach(b, data)
        b.save()
        record(self.org, request.user, "create", b, {_("Datenpanne"): [None, b.title]})
        return Response(breach_data(b, timezone.now()), status=201)


class BreachDetailView(Base):
    def get(self, request, pk, **kwargs):
        b = get_object_or_404(DataBreach.objects.filter(organization=self.org), pk=pk)
        if request.query_params.get("als") == "pdf":
            return _file_response(
                report.breach_pdf(self.org, b),
                _("Datenpanne-{n}").format(n=b.pk),
                "pdf",
                request.query_params.get("download") == "1",
            )
        return Response(breach_data(b, timezone.now()))

    @transaction.atomic
    def patch(self, request, pk, **kwargs):
        access.require_edit(self.scope)
        qs = DataBreach.objects.filter(organization=self.org).select_for_update()
        b = get_object_or_404(qs, pk=pk)
        ser = BreachInput(data=request.data, partial=True)
        ser.is_valid(raise_exception=True)
        data = dict(ser.validated_data)
        version = data.pop("version", None)
        if version is not None and version != b.version:
            raise conflict()
        was_closed = bool(b.closed_at)
        apply_breach(b, data)
        b.version += 1
        b.save()
        change = {_("Datenpanne"): [b.title, b.title]}
        if was_closed != bool(b.closed_at):
            change = {_("Abgeschlossen"): [str(was_closed), str(bool(b.closed_at))]}
        record(self.org, request.user, "update", b, change)
        return Response(breach_data(b, timezone.now()))

    @transaction.atomic
    def delete(self, request, pk, **kwargs):
        """Nur für versehentliche Einträge; das Änderungsprotokoll hält das Löschen fest."""
        access.require_edit(self.scope)
        b = get_object_or_404(DataBreach.objects.filter(organization=self.org), pk=pk)
        record(self.org, request.user, "delete", b, {_("Datenpanne"): [b.title, None]})
        b.delete()
        return Response(status=204)
