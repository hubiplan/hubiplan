"""Gemeinsame Eingabeprüfung der Musik und die Sichtbarkeit eines Auftritts."""

from __future__ import annotations

from django.utils.translation import gettext
from rest_framework import serializers

from events import services

from .availability import ensure_performance
from .models import Assignment, Musician, MusicianAbsence, Performance, Position


def accepted(performance) -> bool:
    return performance.engagement_documents.filter(kind="offer", status="accepted").exists()


def validate_main(serializer, attrs):
    """Issue #711: weitere Tage hängen an einem Hauptauftritt und erben den Auftraggeber."""
    instance = serializer.instance
    if "main" not in attrs:
        main = instance.main if instance else None
        if main is not None:
            attrs["customer"] = main.customer
        return attrs
    main = attrs["main"]
    previous = instance.main if instance else None
    if main == previous:
        if main is not None:
            attrs["customer"] = main.customer
        return attrs
    if main is not None:
        view = serializer.context["view"]
        if instance and main.pk == instance.pk:
            raise serializers.ValidationError(
                gettext("Ein Auftritt kann nicht zu sich selbst gehören.")
            )
        if main.main_id:
            raise serializers.ValidationError(
                gettext("Bitte den Hauptauftritt wählen, nicht einen weiteren Tag.")
            )
        if instance and instance.days.exists():
            raise serializers.ValidationError(
                gettext("Dieser Auftritt hat selbst weitere Tage und bleibt Hauptauftritt.")
            )
        if not performance_visible(view, main):
            raise serializers.ValidationError(gettext("Dieser Auftritt ist nicht verfügbar."))
        if accepted(main):
            raise serializers.ValidationError(
                gettext("Bitte zuerst die bestehende Zusage aufheben.")
            )
        if instance:
            own_contract(instance)
        attrs["customer"] = main.customer
    if previous is not None and accepted(previous):
        raise serializers.ValidationError(gettext("Bitte zuerst die bestehende Zusage aufheben."))
    return attrs


def own_contract(performance):
    """Ein Tag mit eigenem Vertrag oder eigener Abrechnung kann nicht angehängt werden."""
    from .models import EngagementDocument, MusicianClaim, PerformanceAccount

    account = PerformanceAccount.objects.filter(performance=performance).first()
    if (
        EngagementDocument.objects.filter(performance=performance).exists()
        or MusicianClaim.objects.filter(assignment__performance=performance).exists()
        or (
            account
            and (
                account.invoice_id
                or account.fee
                or account.travel
                or account.extras
                or account.payments.exists()
                or account.previous_invoices.exists()
            )
        )
    ):
        raise serializers.ValidationError(
            gettext(
                "Dieser Auftritt hat schon ein eigenes Angebot oder eine eigene Abrechnung "
                "und kann deshalb nicht angehängt werden."
            )
        )


class ScopedSerializer(serializers.ModelSerializer):
    def get_fields(self):
        fields = super().get_fields()
        org = getattr(self.context.get("view"), "org", None)
        for field in fields.values():
            if isinstance(field, serializers.PrimaryKeyRelatedField) and field.queryset is not None:
                field.queryset = (
                    field.queryset.filter(organization=org) if org else field.queryset.none()
                )
        return fields

    def validate(self, attrs):
        def value(key):
            return attrs.get(key, getattr(self.instance, key, None))

        if self.Meta.model is Musician and not value("membership") and not value("name"):
            raise serializers.ValidationError(gettext("Bitte Mitglied oder Gastnamen angeben."))
        if self.Meta.model is Performance:
            attrs = validate_main(self, attrs)
            for key in ("kind", "uniform_choice"):
                chosen = attrs.get(key)
                if (
                    chosen is not None
                    and not chosen.active
                    and chosen != getattr(self.instance, key, None)
                ):
                    raise serializers.ValidationError(
                        gettext("Archivierte Einträge lassen sich nicht neu wählen.")
                    )
            if (
                self.instance
                and accepted(self.instance.lead)
                and any(
                    k in attrs and attrs[k] != getattr(self.instance, k)
                    for k in [
                        "customer",
                        "meeting_at",
                        "meeting_place",
                        "setup_at",
                        "uniform",
                        "uniform_choice",
                        "formation",
                        "notes",
                        "event",
                        "main",
                    ]
                )
            ):
                raise serializers.ValidationError(
                    gettext("Bitte zuerst die bestehende Zusage aufheben.")
                )
            if (
                self.instance
                and "customer" in attrs
                and attrs["customer"] != self.instance.customer
            ):
                from .models import PerformanceAccount

                if PerformanceAccount.objects.filter(
                    performance=self.instance, invoice__isnull=False
                ).exists():
                    raise serializers.ValidationError(
                        gettext("Der Auftraggeber ist bereits mit einer Rechnung verbunden.")
                    )
            event = value("event")
            view = self.context["view"]
            if (
                "events" not in view.org.enabled_modules
                or "events.view" not in view.org_permissions
            ):
                raise serializers.ValidationError(
                    gettext("Für Auftritte ist Kalenderleserecht erforderlich.")
                )
            if (
                not services.org_viewer(view.request.user, view.org, view.org_permissions)
                .events()
                .filter(pk=event.pk, department=None)
                .exists()
            ):
                raise serializers.ValidationError(gettext("Dieser Termin ist nicht verfügbar."))
            if event.is_series or event.remote_uid:
                raise serializers.ValidationError(
                    gettext("Bitte einen eigenen Einzeltermin wählen.")
                )
            if value("meeting_at") and value("meeting_at") > event.starts_at:
                raise serializers.ValidationError(gettext("Der Treffpunkt liegt nach Spielbeginn."))
            if value("setup_at") and value("setup_at") > event.starts_at:
                raise serializers.ValidationError(gettext("Der Aufbau liegt nach Spielbeginn."))
        if self.Meta.model is Assignment:
            if value("position").performance_id != value("performance").pk:
                raise serializers.ValidationError(
                    gettext("Die Stimme gehört zu einem anderen Auftritt.")
                )
            if not value("musician").active:
                raise serializers.ValidationError(gettext("Dieser Musiker ist inaktiv."))
            from .scores import voice

            if voice(value("position").instrument, value("position").register) not in {
                voice(s.instrument, s.register) for s in value("musician").skills.all()
            }:
                raise serializers.ValidationError(
                    gettext("Für diese Stimme fehlt die instrumentale Fähigkeit.")
                )
            if value("status") != "declined":
                ensure_performance(value("musician"), value("performance"))
        if self.Meta.model is Position and self.instance:
            if self.instance.assignment_set.exists() and any(
                key in attrs and attrs[key] != getattr(self.instance, key)
                for key in ("instrument", "register")
            ):
                raise serializers.ValidationError(
                    gettext("Bitte zuerst die zugehörigen Einteilungen entfernen.")
                )
        return attrs


def performance_visible(view, performance) -> bool:
    """Sieht der Benutzer dieser Anfrage den Termin des Auftritts?"""
    return (
        services.org_viewer(view.request.user, view.org, view.org_permissions)
        .events()
        .filter(pk=performance.event_id)
        .exists()
        and "events.view" in view.org_permissions
        and "events" in view.org.enabled_modules
    )


class AbsenceSerializer(ScopedSerializer):
    class Meta:
        model = MusicianAbsence
        fields = ["id", "musician", "starts_at", "ends_at", "version"]

    def validate(self, attrs):
        attrs = super().validate(attrs)
        musician = attrs.get("musician", getattr(self.instance, "musician", None))
        if self.instance and musician.pk != self.instance.musician_id:
            raise serializers.ValidationError(
                gettext("Bestehende Verknüpfungen können nicht umgehängt werden.")
            )
        start = attrs.get("starts_at", getattr(self.instance, "starts_at", None))
        end = attrs.get("ends_at", getattr(self.instance, "ends_at", None))
        if end <= start:
            raise serializers.ValidationError(
                gettext("Das Ende der Abwesenheit muss nach dem Beginn liegen.")
            )
        if not musician.active:
            raise serializers.ValidationError(gettext("Dieser Musiker ist inaktiv."))
        return attrs
