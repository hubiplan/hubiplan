"""Views für Partner und ihre Kontakte (Eingabeformen und Fachlogik: ``partners.py``)."""

from __future__ import annotations

from django.db import transaction
from django.db.models import ProtectedError
from django.http import HttpResponse
from django.shortcuts import get_object_or_404
from django.utils.translation import gettext
from rest_framework import serializers, status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response

from access.api_base import AuditMixin
from access.catalog import FINANCE_EDIT, FINANCE_VIEW, PARTNERS_EDIT, PARTNERS_VIEW
from audit.log import diff, record, snapshot

from .models import BusinessPartner, PartnerContact
from .partner_excel import PartnerImport, export_workbook
from .partners import (
    PartnerAccess,
    PartnerContactSerializer,
    PartnerSerializer,
    _haystack,
    _references,
    can_edit_money,
    can_see_money,
    next_number,
)


class PartnerViewSet(PartnerAccess, AuditMixin, viewsets.ModelViewSet):
    serializer_class = PartnerSerializer
    http_method_names = ["get", "post", "patch", "delete", "head", "options"]
    pagination_class = None

    def get_queryset(self):
        return (
            BusinessPartner.objects.filter(organization=self.org)
            .select_related("unit", "membership__person", "liaison__person", "default_category")
            .prefetch_related("contacts", "field_values")
        )

    def get_create_kwargs(self):
        return {"organization": self.org, "number": next_number(self.org)}

    def perform_create(self, serializer):
        with transaction.atomic():
            super().perform_create(serializer)
            instance = serializer.instance
            contact = (instance.details or {}).get("contact", "").strip()
            if contact:
                first, _, last = contact.rpartition(" ")
                PartnerContact.objects.create(
                    organization=self.org,
                    partner=instance,
                    first_name=first,
                    last_name=last or contact,
                    phone=(instance.details or {}).get("phone", ""),
                    is_primary=True,
                    receives_invoices=True,
                )

    def destroy(self, request, *args, **kwargs):
        partner = self.get_object()
        for model, field in _references():
            if model is PartnerContact:
                continue
            if model.objects.filter(**{field: partner}).exists():
                return Response(
                    {
                        "detail": gettext(
                            "Dieser Geschäftspartner wird noch verwendet (z. B. in Rechnungen "
                            "oder Buchungen). Bitte stattdessen auf „Inaktiv“ setzen."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )
        try:
            return super().destroy(request, *args, **kwargs)
        except ProtectedError:
            return Response(
                {"detail": gettext("Dieser Geschäftspartner wird noch verwendet.")},
                status=status.HTTP_400_BAD_REQUEST,
            )

    @action(detail=True, methods=["post"])
    def merge(self, request, org_id, pk):
        """Einen doppelten Eintrag in diesen übernehmen (Verweise wandern mit)."""
        other_id = serializers.IntegerField(min_value=1).run_validation(request.data.get("other"))
        with transaction.atomic():
            keep = get_object_or_404(self.get_queryset().select_for_update(of=("self",)), pk=pk)
            other = get_object_or_404(
                self.get_queryset().select_for_update(of=("self",)), pk=other_id
            )
            if keep.pk == other.pk:
                raise serializers.ValidationError(gettext("Bitte zwei verschiedene Einträge."))
            moved = 0
            from .partner_fields import merge_values

            merge_values(keep, other)
            for model, field in _references():
                moved += model.objects.filter(**{field: other}).update(**{field: keep})
            keep.roles = sorted(set(keep.roles or []) | set(other.roles or []))
            details = {**(other.details or {}), **{k: v for k, v in keep.details.items() if v}}
            keep.details = details
            if not keep.bank and other.bank:
                keep.bank = other.bank
            for field in ("first_contact_on", "first_contact_note", "liaison", "membership"):
                if not getattr(keep, field) and getattr(other, field):
                    setattr(keep, field, getattr(other, field))
            if other.first_contact_on and keep.first_contact_on:
                keep.first_contact_on = min(keep.first_contact_on, other.first_contact_on)
            if other.notes:
                keep.notes = "\n\n".join(p for p in (keep.notes, other.notes) if p)[:5000]
            keep.save()
            record(
                self.org,
                request.user,
                "update",
                keep,
                {"Zusammengeführt mit": [None, f"{other.number} {other.name}".strip()]},
            )
            record(self.org, request.user, "delete", other, diff(snapshot(other), {}))
            other.delete()
        # neu laden: die vorab geladenen Ansprechpartner kennen die übernommenen noch nicht
        keep = self.get_queryset().get(pk=keep.pk)
        return Response({**self.get_serializer(keep).data, "moved": moved})

    def _require_partner_right(self):
        """Ganze Listen (Excel, Serienbrief, Verteiler) nur mit dem Recht „Geschäftspartner“.

        Kasse und Beiträge lesen die Partner an Buchungen und Rechnungen, brauchen aber keine
        Liste aller Kontaktdaten zum Mitnehmen (Fachfrage 6 des Gesamtaudits vom 11.11.2026)."""
        if not self.org_permissions & {PARTNERS_VIEW, PARTNERS_EDIT}:
            raise PermissionDenied(
                gettext("Für die ganze Liste braucht es das Recht „Geschäftspartner“.")
            )

    @action(detail=False, methods=["get"])
    def export(self, request, org_id):
        """Excel mit allen Feldern und einem Blatt „Ansprechpartner“ (Bank nur mit Kassenrecht)."""
        self._require_partner_right()
        content = export_workbook(
            self.org, self.get_queryset(), can_see_money(self.org_permissions)
        )
        response = HttpResponse(
            content,
            content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        )
        response["Content-Disposition"] = 'attachment; filename="geschaeftspartner.xlsx"'
        response["Cache-Control"] = "private, no-store"
        record(self.org, request.user, "view", self.org, {"Export": [None, "Geschäftspartner"]})
        return response

    @action(detail=True, methods=["get"])
    def turnover(self, request, org_id, pk):
        """Einnahmen und Ausgaben je Geschäftsjahr mit diesem Partner (P2, nur Kasse)."""
        if not ("finance" in self.org.enabled_modules and FINANCE_VIEW in self.org_permissions):
            raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))
        from django.db.models import Count, Sum

        from finance.models import Booking

        partner = self.get_object()
        rows = (
            Booking.objects.filter(
                organization=self.org,
                partner=partner,
                cancels__isnull=True,
                cancellation__isnull=True,
            )
            .exclude(kind=Booking.Kind.TRANSFER)
            .values("year", "kind")
            .annotate(total=Sum("amount"), count=Count("pk"))
            .order_by("-year")
        )
        years: dict[int, dict] = {}
        for row in rows:
            entry = years.setdefault(
                row["year"], {"year": row["year"], "income": "0.00", "expense": "0.00", "count": 0}
            )
            entry[row["kind"]] = str(row["total"])
            entry["count"] += row["count"]
        recent = (
            Booking.objects.filter(organization=self.org, partner=partner)
            .select_related("organization")
            .order_by("-date", "-pk")[:10]
        )
        return Response(
            {
                "years": list(years.values()),
                "recent": [
                    {
                        "id": b.pk,
                        "number": b.display_number,
                        "date": b.date,
                        "kind": b.kind,
                        "amount": str(b.amount),
                        "text": b.text,
                    }
                    for b in recent
                ],
            }
        )

    @action(detail=False, methods=["get", "post"])
    def mailing(self, request, org_id):
        """Serienbrief und E-Mail-Verteiler an eine Partnergruppe (P5)."""
        from .partner_files import mailing_get, mailing_post

        self._require_partner_right()
        if request.method == "GET":
            return mailing_get(self, request)
        return mailing_post(self, request)

    @action(detail=False, methods=["get", "post"])
    def suggestions(self, request, org_id):
        """Bestand übernehmen (P2, GP-8): häufige Freitexte „Empfänger/Zahler“ ohne Partner.

        GET listet Vorschläge, POST ``{name, kind?, roles?}`` legt den Partner an und verknüpft
        Buchungen und Bankzeilen mit genau diesem Freitext. Nichts geschieht von selbst."""
        if not ("finance" in self.org.enabled_modules and FINANCE_VIEW in self.org_permissions):
            raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))
        from finance.models import BankLine, Booking

        known = {p.name.casefold() for p in BusinessPartner.objects.filter(organization=self.org)}
        bookings = Booking.objects.filter(organization=self.org, partner__isnull=True).exclude(
            counterparty=""
        )
        if request.method == "GET":
            names: dict[str, dict] = {}
            for name, membership in bookings.values_list("counterparty", "membership_id"):
                key = " ".join(name.split()).casefold()
                if not key or key in known or membership:
                    continue
                entry = names.setdefault(key, {"name": " ".join(name.split()), "count": 0})
                entry["count"] += 1
            result = sorted(
                (e for e in names.values() if e["count"] >= 2),
                key=lambda e: (-e["count"], e["name"].casefold()),
            )
            return Response(result[:100])
        if FINANCE_EDIT not in self.org_permissions:
            raise PermissionDenied(gettext("Dafür fehlt dir die Berechtigung."))
        name = serializers.CharField(max_length=200).run_validation(request.data.get("name"))
        name = " ".join(name.split())
        if name.casefold() in known:
            raise serializers.ValidationError(
                {"name": gettext("Einen Geschäftspartner mit diesem Namen gibt es schon.")}
            )
        kind = serializers.ChoiceField(
            choices=BusinessPartner.Kind.choices, default=BusinessPartner.Kind.COMPANY
        ).run_validation(request.data.get("kind", BusinessPartner.Kind.COMPANY))
        roles = serializers.ListField(
            child=serializers.ChoiceField(choices=BusinessPartner.Role.choices), default=list
        ).run_validation(request.data.get("roles", []))
        with transaction.atomic():
            partner = BusinessPartner(
                organization=self.org,
                name=name,
                details={"name": name, "country": "DE"},
                kind=kind,
                roles=sorted(set(roles)),
                number=next_number(self.org),
            )
            partner.save()
            record(self.org, request.user, "create", partner, diff({}, snapshot(partner)))
            needle = name.casefold()
            ids = [
                pk
                for pk, text in bookings.values_list("pk", "counterparty")
                if " ".join(text.split()).casefold() == needle
            ]
            linked = Booking.objects.filter(pk__in=ids).update(partner=partner)
            lines = [
                pk
                for pk, text in BankLine.objects.filter(
                    organization=self.org, partner__isnull=True
                ).values_list("pk", "name")
                if " ".join((text or "").split()).casefold() == needle
            ]
            BankLine.objects.filter(pk__in=lines).update(partner=partner)
            if linked:
                record(
                    self.org,
                    request.user,
                    "update",
                    partner,
                    {"Buchungen verknüpft": [None, linked]},
                )
        data = self.get_serializer(partner).data
        return Response({**data, "linked": linked}, status=status.HTTP_201_CREATED)

    @action(detail=False, methods=["post"], url_path="import")
    def import_file(self, request, org_id):
        """Excel wie beim Export. Bekannte Nummer: Partner aktualisieren (gefüllte Zellen);
        ohne Nummer und mit bekanntem Namen: überspringen; sonst neu. Blatt „Ansprechpartner“
        legt Ansprechpartner an oder aktualisiert sie. ``?probe=1`` zeigt nur das Ergebnis."""
        from openpyxl import load_workbook

        upload = request.FILES.get("file")
        if not upload or upload.size > 5 * 1024 * 1024:
            raise serializers.ValidationError({"file": gettext("Bitte eine Excel-Datei wählen.")})
        from exchange.reading import ReadError, _check_zip

        try:
            # Entpackte Größe vor dem Lesen begrenzen wie beim Mitgliederimport (Gesamtaudit
            # 15.11., PUB-09): openpyxl lädt die gemeinsamen Texte vollständig in den Speicher
            _check_zip(upload)
        except ReadError as exc:
            raise serializers.ValidationError({"file": str(exc)}) from exc
        upload.seek(0)
        try:
            book = load_workbook(upload, read_only=True, data_only=True)
        except Exception as exc:  # noqa: BLE001 – jede kaputte Datei gleich melden
            raise serializers.ValidationError(
                {"file": gettext("Die Datei ist keine lesbare Excel-Datei.")}
            ) from exc
        probe = request.query_params.get("probe") == "1"
        job = PartnerImport(self, can_edit_money(self.org_permissions))
        with transaction.atomic():
            counter = int(next_number(self.org).rpartition("-")[2])

            def number():
                nonlocal counter
                while f"gp-{counter:04d}" in job.by_number:
                    counter += 1
                counter += 1
                return f"GP-{counter - 1:04d}"

            job.run(book, number)
            if probe:
                transaction.set_rollback(True)
            elif job.created or job.updated:
                record(
                    self.org,
                    request.user,
                    "update",
                    self.org,
                    {
                        "Import Geschäftspartner": [
                            None,
                            f"{job.created} neu, {job.updated} geändert",
                        ]
                    },
                )
        return Response(job.result())


class PartnerContactViewSet(PartnerAccess, AuditMixin, viewsets.ModelViewSet):
    """Ansprechpartner eines Geschäftspartners: ``partners/{partner_pk}/contacts/``."""

    serializer_class = PartnerContactSerializer
    http_method_names = ["get", "post", "patch", "delete", "head", "options"]
    pagination_class = None

    def partner(self):
        return get_object_or_404(
            BusinessPartner, organization=self.org, pk=self.kwargs["partner_pk"]
        )

    def get_queryset(self):
        return PartnerContact.objects.filter(organization=self.org, partner=self.partner())

    def get_create_kwargs(self):
        return {"organization": self.org, "partner": self.partner()}

    def _one_primary(self, instance):
        if instance.is_primary:
            PartnerContact.objects.filter(partner=instance.partner).exclude(pk=instance.pk).update(
                is_primary=False
            )

    def perform_create(self, serializer):
        with transaction.atomic():
            super().perform_create(serializer)
            self._one_primary(serializer.instance)

    def perform_update(self, serializer):
        with transaction.atomic():
            super().perform_update(serializer)
            self._one_primary(serializer.instance)


class PartnerLookupViewSet(PartnerAccess, viewsets.ReadOnlyModelViewSet):
    """Kontaktsuche für die App (P5): aktive Partner mit Ansprechpartnern, nur lesen.

    ``?suche=`` findet Name, Nummer, Ort und Ansprechpartner; höchstens 200 Treffer."""

    serializer_class = PartnerSerializer
    pagination_class = None
    LIMIT = 200

    def get_queryset(self):
        return (
            BusinessPartner.objects.filter(organization=self.org, is_active=True)
            .select_related("unit", "membership__person")
            .prefetch_related("contacts")
        )

    def list(self, request, *args, **kwargs):
        # Name ist verschlüsselt: sortieren in Python
        rows = sorted(self.get_queryset(), key=lambda p: (p.name.casefold(), p.pk))
        needle = request.query_params.get("suche", "").strip().casefold()
        if needle:
            rows = [p for p in rows if needle in _haystack(p)]
        return Response(self.get_serializer(rows[: self.LIMIT], many=True).data)
