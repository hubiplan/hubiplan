"""Einstellungen der Kasse, Aufbewahrung und Jahresabschluss."""

from __future__ import annotations

import datetime

from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from django.utils import timezone
from django.utils.translation import gettext
from rest_framework import serializers, status
from rest_framework.exceptions import NotFound, PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from access.catalog import FINANCE_EDIT, ROLES_EDIT
from access.modules import module_on
from audit.log import record
from organizations.models import Organization

from . import elster, rechnungen, retention, services, tax
from .models import (
    ReopenedClosing,
    TaxArea,
    YearClosing,
)
from .views import (
    FinanceMixin,
)
from .year_closing import closing_checks


class FinanceSettingsView(FinanceMixin, APIView):
    """Einstellungen der Kasse. PATCH {tax_areas_enabled}: Verein bzw. Dachverband
    entscheidet selbst, ob Kategorien steuerlichen Bereichen zugeordnet werden."""

    def get(self, request, org_id: int):
        return Response(self.data())

    @transaction.atomic
    def patch(self, request, org_id: int):
        if "locked_until" in request.data:
            return self._lock(request)
        if any(k.startswith("datev_") for k in request.data):
            return self._datev(request)
        if "cash_counts_enabled" in request.data:
            return self._switch(request, "cash_counts_enabled", "Zählprotokoll und Kassenbericht")
        if "reopen_four_eyes" in request.data:
            # Abschalten soll nicht die Kasse allein können, die damit aufheben möchte
            if ROLES_EDIT not in self.org_permissions:
                raise PermissionDenied(
                    gettext("Das Vier-Augen-Prinzip stellen nur Vorstände mit Rollenverwaltung um.")
                )
            return self._switch(
                request,
                "finance_reopen_four_eyes",
                "Abschluss aufheben nur zu zweit",
                key="reopen_four_eyes",
            )
        # Rücklagen und steuerliche Bereiche gehören zum Modul „Steuern & Gemeinnützigkeit“
        if not module_on(self.org, "tax"):
            raise NotFound(gettext("Nicht gefunden."))
        if "reserves_enabled" in request.data:
            return self._switch(request, "reserves_enabled", "Rücklagen führen")
        if "board_pay_allowed" in request.data:
            return self._switch(
                request, "board_pay_allowed", "Satzung erlaubt Vergütung des Vorstands"
            )
        if "vat_flat_rate" in request.data:
            return self._switch(request, "vat_flat_rate", "Vorsteuer pauschal nach § 23a UStG")
        if "vat_period" in request.data:
            return self._vat_period(request)
        if "vat_registered" in request.data:
            return self._vat_registered(request)
        if "vat_tax_number" in request.data or "vat_state" in request.data:
            return self._vat_tax_number(request)
        value = request.data.get("tax_areas_enabled")
        if not isinstance(value, bool):
            raise serializers.ValidationError(
                {"tax_areas_enabled": gettext("Bitte ja oder nein angeben.")}
            )
        if value != self.org.tax_areas_enabled:
            record(
                self.org,
                request.user,
                "update",
                self.org,
                {
                    "steuerliche Bereiche in der Kasse": [
                        "ja" if not value else "nein",
                        "ja" if value else "nein",
                    ]
                },
            )
            self.org.tax_areas_enabled = value
            self.org.save(update_fields=["tax_areas_enabled"])
        return Response(self.data())

    def _switch(self, request, field: str, label: str, key: str | None = None):
        key = key or field
        value = request.data.get(key)
        if not isinstance(value, bool):
            raise serializers.ValidationError({key: gettext("Bitte ja oder nein angeben.")})
        if value != getattr(self.org, field):
            record(
                self.org,
                request.user,
                "update",
                self.org,
                {label: ["ja" if not value else "nein", "ja" if value else "nein"]},
            )
            setattr(self.org, field, value)
            self.org.save(update_fields=[field])
        return Response(self.data())

    def _vat_period(self, request):
        from . import vat

        value = request.data.get("vat_period")
        if value not in vat.PERIODS:
            raise serializers.ValidationError(
                {"vat_period": gettext("Bitte monatlich, vierteljährlich oder jährlich wählen.")}
            )
        if value != self.org.vat_period:
            record(
                self.org,
                request.user,
                "update",
                self.org,
                {"Voranmeldungszeitraum": [self.org.vat_period, value]},
            )
            self.org.vat_period = value
            self.org.save(update_fields=["vat_period"])
        return Response(self.data())

    def _vat_tax_number(self, request):
        """Steuernummer und Land des Finanzamts für die Datei an Mein ELSTER. Leer heißt:
        keine Datei. Gespeichert wird die Nummer wie im Bescheid; sie muss sich umrechnen
        lassen."""
        number = request.data.get("vat_tax_number", self.org.vat_tax_number)
        state = request.data.get("vat_state", self.org.vat_state)
        if not isinstance(number, str) or not isinstance(state, str):
            raise serializers.ValidationError({"vat_tax_number": gettext("Ungültige Angabe.")})
        number = " ".join(number.split())[:20]
        state = state.strip().upper()
        if state and state not in elster.STATES:
            raise serializers.ValidationError(
                {"vat_state": gettext("Bitte das Bundesland des Finanzamts wählen.")}
            )
        if number:
            try:
                elster.tax_number_13(number, state)
            except ValueError as error:
                raise serializers.ValidationError({"vat_tax_number": str(error)}) from None
        changes = {}
        if number != self.org.vat_tax_number:
            changes["Steuernummer für die Umsatzsteuer"] = [self.org.vat_tax_number, number]
        if state != self.org.vat_state:
            changes["Bundesland des Finanzamts"] = [self.org.vat_state, state]
        if changes:
            record(self.org, request.user, "update", self.org, changes)
            self.org.vat_tax_number = number
            self.org.vat_state = state
            self.org.save(update_fields=["vat_tax_number", "vat_state"])
        return Response(self.data())

    def _vat_registered(self, request):
        """Umsatzsteuerpflichtig (kein Kleinunternehmer); dieselbe Angabe wie „Umsatzsteuer
        auf Rechnungen ausweisen“ in den Rechnungseinstellungen."""
        BillingSettings = rechnungen.settings_model()

        value = request.data.get("vat_registered")
        if not isinstance(value, bool):
            raise serializers.ValidationError(
                {"vat_registered": gettext("Bitte ja oder nein angeben.")}
            )
        cfg, _ = BillingSettings.objects.get_or_create(organization=self.org)
        if cfg.vat_enabled != value:
            record(
                self.org,
                request.user,
                "update",
                self.org,
                {
                    "umsatzsteuerpflichtig": [
                        "ja" if not value else "nein",
                        "ja" if value else "nein",
                    ]
                },
            )
            cfg.vat_enabled = value
            cfg.save(update_fields=["vat_enabled"])
        return Response(self.data())

    def _datev(self, request):
        """DATEV-Export ein/aus und Stammdaten (Berater, Mandant, Sachkontenlänge)."""
        if FINANCE_EDIT not in self.org_permissions:
            raise PermissionDenied()
        org, data, changes = self.org, request.data, {}
        if "datev_enabled" in data:
            if not isinstance(data["datev_enabled"], bool):
                raise serializers.ValidationError(
                    {"datev_enabled": gettext("Bitte ja oder nein angeben.")}
                )
        for field, size in (("datev_consultant", 7), ("datev_client", 5)):
            if field in data:
                value = str(data[field] or "").strip()
                if value and (not value.isdigit() or len(value) > size):
                    raise serializers.ValidationError(
                        {field: gettext("Bitte nur Ziffern (höchstens {size}).").format(size=size)}
                    )
        if "datev_account_length" in data:
            try:
                length = int(data["datev_account_length"])
            except (TypeError, ValueError):
                length = 0
            if not 4 <= length <= 8:
                raise serializers.ValidationError(
                    {"datev_account_length": gettext("Die Sachkontenlänge liegt zwischen 4 und 8.")}
                )
        for field, label in (
            ("datev_enabled", "DATEV-Export"),
            ("datev_consultant", "DATEV Beraternummer"),
            ("datev_client", "DATEV Mandantennummer"),
            ("datev_account_length", "DATEV Sachkontenlänge"),
            ("datev_chart", "Kontenrahmen"),
        ):
            if field not in data:
                continue
            value = data[field]
            if field == "datev_account_length":
                value = int(value)
            elif field != "datev_enabled":
                value = str(value or "").strip()[:20]
            before = getattr(org, field)
            if value != before:
                changes[label] = [before, value]
                setattr(org, field, value)
        if changes:
            org.save(
                update_fields=[
                    "datev_enabled",
                    "datev_consultant",
                    "datev_client",
                    "datev_account_length",
                    "datev_chart",
                ]
            )
            record(org, request.user, "update", org, changes)
        return Response(self.data())

    def _lock(self, request):
        """Kasse bis zu einem Tag festschreiben (GoBD); lässt sich nicht zurücknehmen."""
        if FINANCE_EDIT not in self.org_permissions:
            raise PermissionDenied()
        try:
            until = datetime.date.fromisoformat(str(request.data.get("locked_until")))
        except ValueError as exc:
            raise serializers.ValidationError(
                {"locked_until": gettext("Bitte ein Datum angeben.")}
            ) from exc
        org = Organization.objects.select_for_update().get(pk=self.org.pk)
        before = org.finance_locked_until
        try:
            services.fix_until(org, until)
        except DjangoValidationError as exc:
            raise serializers.ValidationError({"locked_until": " ".join(exc.messages)}) from exc
        record(
            self.org,
            request.user,
            "update",
            self.org,
            {
                "Kasse festgeschrieben bis": [
                    before.strftime("%d.%m.%Y") if before else None,
                    until.strftime("%d.%m.%Y"),
                ]
            },
        )
        self.org.finance_locked_until = until
        return Response(self.data())

    def data(self):
        auto = services.auto_fix_cutoff() - datetime.timedelta(days=1)
        return {
            "locked_until": self.org.finance_locked_until,
            # Automatisch festgeschrieben: alles bis Ende des vorletzten Monats
            "auto_locked_until": auto,
            "tax_areas_enabled": self.org.tax_areas_on,
            "cash_counts_enabled": self.org.cash_counts_enabled,
            "reopen_four_eyes": self.org.finance_reopen_four_eyes,
            "can_edit_four_eyes": ROLES_EDIT in self.org_permissions,
            "reserves_enabled": self.org.reserves_on,
            "board_pay_allowed": self.org.board_pay_allowed,
            "vat_registered": tax._vat_registered(self.org),
            "vat_period": self.org.vat_period,
            "vat_flat_rate": self.org.vat_flat_rate,
            "vat_tax_number": self.org.vat_tax_number,
            "vat_state": self.org.vat_state,
            "vat_states": elster.state_choices(),
            "datev_enabled": self.org.datev_enabled,
            "datev_consultant": self.org.datev_consultant,
            "datev_client": self.org.datev_client,
            "datev_account_length": self.org.datev_account_length,
            "datev_chart": self.org.datev_chart,
            "fiscal_start_month": self.org.fiscal_start_month,
            "fiscal_start_day": self.org.fiscal_start_day,
            "current_year": self.org.fiscal_year_of(timezone.localdate()),
            "current_label": self.org.fiscal_label(self.org.fiscal_year_of(timezone.localdate())),
            "tax_areas": [{"value": v, "label": label} for v, label in TaxArea.choices],
            "can_edit": FINANCE_EDIT in self.org_permissions,
            "years": [
                {"year": y, "label": self.org.fiscal_label(y)} for y in services.years(self.org)
            ],
        }


class RetentionView(FinanceMixin, APIView):
    """POST {year}: nach Ablauf der Aufbewahrungsfrist Belege löschen bzw. Bücher
    anonymisieren (Finanzamt-Prüfung C6). POST {year, hold}: Löschsperre setzen oder mit
    leerem Grund aufheben (FQ10). Nur Vorstände mit Rollenverwaltung."""

    def post(self, request, org_id: int):
        if ROLES_EDIT not in self.org_permissions:
            raise PermissionDenied(gettext("Das dürfen nur Vorstände mit Rollenverwaltung."))
        try:
            year = int(request.data.get("year"))
        except (TypeError, ValueError) as exc:
            raise serializers.ValidationError(
                {"year": gettext("Bitte ein Geschäftsjahr angeben.")}
            ) from exc
        try:
            if "hold" in request.data:
                # Löschsperre setzen ({year, hold: Grund}) oder aufheben ({year, hold: ""})
                hold = request.data.get("hold")
                if not isinstance(hold, str):
                    raise serializers.ValidationError(
                        {"hold": gettext("Bitte einen Grund angeben.")}
                    )
                retention.set_hold(self.org, year, hold, request.user)
                return Response({"hold": hold.strip()[:500]})
            result = retention.purge(self.org, year, request.user)
        except DjangoValidationError as exc:
            raise serializers.ValidationError(" ".join(exc.messages)) from exc
        return Response(result)


class YearClosingView(FinanceMixin, APIView):
    """GET: Geschäftsjahre mit Abschlussstand · POST {year}: abschließen ·
    DELETE ?jahr= {reason}: Abschluss aufheben (nur mit Recht, Rollen zu verwalten); der
    alte Stand bleibt als aufgehobener Abschluss erhalten."""

    def data(self):
        closings = {c.year: c for c in YearClosing.objects.filter(organization=self.org)}
        history: dict[int, list] = {}
        for h in ReopenedClosing.objects.filter(organization=self.org):
            history.setdefault(h.year, []).append(h)
        today = timezone.localdate()
        result = []
        for y in services.years(self.org):
            start, last = self.org.fiscal_range(y)
            c = closings.get(y)
            past = history.get(y, [])
            result.append(
                {
                    "year": y,
                    "label": self.org.fiscal_label(y),
                    "end_date": last,
                    "running": last >= today,
                    "closed": c is not None,
                    "closed_at": c.closed_at if c else None,
                    "closed_by": (c.closed_by.get_full_name() or c.closed_by.email)
                    if c and c.closed_by
                    else None,
                    "checks": None if c else closing_checks(self.org, y, start, last),
                    # Frühere, aufgehobene Abschlüsse (neueste zuerst) und was sich seit dem
                    # letzten aufgehobenen Stand geändert hat
                    "reopened": [
                        {
                            "closed_at": h.closed_at,
                            "closed_by": h.closed_by_name,
                            "reopened_at": h.reopened_at,
                            "reopened_by": h.reopened_by_name,
                            "reason": h.reason,
                        }
                        for h in past
                    ],
                    "changes": services.closing_changes(past[0].snapshot, c.snapshot)
                    if c and past
                    else [],
                    # Aufbewahrungsfrist (Finanzamt-Prüfung C6)
                    "retention": retention.state(self.org, c) if c else None,
                    # Offener Antrag auf Aufheben (Vier-Augen-Prinzip)
                    "reopen_request": self._request_of(c),
                }
            )
        four_eyes = self.org.finance_reopen_four_eyes
        return {
            "years": result,
            "can_close": FINANCE_EDIT in self.org_permissions,
            "can_reopen": FINANCE_EDIT in self.org_permissions
            and ROLES_EDIT in self.org_permissions,
            "reopen_four_eyes": four_eyes,
            # Mit Vier-Augen-Prinzip beantragt die Kasse, eine andere Person mit
            # Rollenverwaltung bestätigt
            "can_request_reopen": FINANCE_EDIT in self.org_permissions,
            "can_confirm_reopen": ROLES_EDIT in self.org_permissions,
        }

    def _request_of(self, closing):
        if closing is None or not services.reopen_pending(closing):
            return None
        return {
            "by": closing.reopen_requested_by_name,
            "at": closing.reopen_requested_at,
            "reason": closing.reopen_reason,
            "mine": closing.reopen_requested_by_id == self.request.user.pk,
        }

    def get(self, request, org_id: int):
        return Response(self.data())

    @transaction.atomic
    def post(self, request, org_id: int):
        try:
            year = int(request.data.get("year"))
        except (TypeError, ValueError) as exc:
            raise serializers.ValidationError(
                {"year": gettext("Bitte ein Geschäftsjahr angeben.")}
            ) from exc
        try:
            closing = services.close_year(self.org, year, request.user)
        except DjangoValidationError as exc:
            raise serializers.ValidationError(" ".join(exc.messages)) from exc
        record(
            self.org,
            request.user,
            "create",
            closing,
            {
                "Jahresabschluss": [
                    None,
                    f"Geschäftsjahr {self.org.fiscal_label(year)} abgeschlossen",
                ]
            },
        )
        return Response(self.data(), status=status.HTTP_201_CREATED)

    @transaction.atomic
    def delete(self, request, org_id: int):
        four_eyes = self.org.finance_reopen_four_eyes
        if not four_eyes and ROLES_EDIT not in self.org_permissions:
            raise PermissionDenied(
                gettext("Einen Abschluss heben nur Vorstände mit Rollenverwaltung auf.")
            )
        year = request.query_params.get("jahr", "")
        closing = (
            YearClosing.objects.select_for_update()
            .filter(organization=self.org, year=int(year) if year.isdigit() else -1)
            .first()
        )
        if closing is None:
            raise NotFound(gettext("Kein Abschluss für dieses Geschäftsjahr."))
        if closing.documents_purged_at or closing.records_purged_at:
            raise serializers.ValidationError(
                gettext(
                    "Nach Ablauf der Aufbewahrungsfrist bereinigte Jahre bleiben abgeschlossen."
                )
            )
        services.lock_for_reopen(self.org, closing.year)
        later = YearClosing.objects.filter(organization=self.org, year__gt=closing.year).exists()
        if later:
            raise serializers.ValidationError(
                gettext("Bitte zuerst den Abschluss des Folgejahres aufheben.")
            )
        label = self.org.fiscal_label(closing.year)
        reason = str(request.data.get("reason", "") or "").strip()
        if four_eyes:
            done = self._four_eyes(request, closing, label, reason)
            if not done:
                return Response(self.data())
            reason = done
        # Erst protokollieren (braucht die ID), bei fehlendem Grund rollt alles zurück
        record(
            self.org,
            request.user,
            "delete",
            closing,
            {
                "Jahresabschluss": [
                    f"Geschäftsjahr {label}",
                    f"aufgehoben, Grund: {reason}",
                ]
            },
        )
        try:
            services.reopen_year(closing, request.user, reason)
        except DjangoValidationError as exc:
            raise serializers.ValidationError({"reason": exc.messages}) from exc
        return Response(self.data())

    def _four_eyes(self, request, closing, label: str, reason: str) -> str:
        """Vier-Augen-Prinzip (Gesamtaudit 11.11., Fachfrage 5).

        Ohne offenen Antrag beantragt die Kasse mit Grund. Mit offenem Antrag bestätigt eine
        andere Person mit Rollenverwaltung (``confirm``) oder jemand zieht ihn zurück
        (``withdraw``: die beantragende Person oder Rollenverwaltung). Gibt den Grund zurück,
        wenn jetzt aufgehoben wird, sonst einen leeren Text."""
        user = request.user
        pending = services.reopen_pending(closing)
        if request.data.get("withdraw"):
            if not pending:
                return ""
            if closing.reopen_requested_by_id != user.pk and ROLES_EDIT not in (
                self.org_permissions
            ):
                raise PermissionDenied(
                    gettext("Zurückziehen nur durch die beantragende Person oder den Vorstand.")
                )
            services.clear_reopen_request(closing)
            record(
                self.org,
                user,
                "update",
                closing,
                {"Jahresabschluss": [f"Aufheben {label} beantragt", "Antrag zurückgezogen"]},
            )
            return ""
        if not pending:
            try:
                services.request_reopen(closing, user, reason)
            except DjangoValidationError as exc:
                raise serializers.ValidationError({"reason": exc.messages}) from exc
            record(
                self.org,
                user,
                "update",
                closing,
                {"Jahresabschluss": [None, f"Aufheben {label} beantragt, Grund: {reason}"]},
            )
            return ""
        if not request.data.get("confirm"):
            raise serializers.ValidationError(
                gettext("Das Aufheben ist schon beantragt und wartet auf die Bestätigung.")
            )
        if closing.reopen_requested_by_id == user.pk:
            raise PermissionDenied(
                gettext("Bestätigen muss eine andere Person als die, die beantragt hat.")
            )
        if ROLES_EDIT not in self.org_permissions:
            raise PermissionDenied(gettext("Bestätigen dürfen nur Vorstände mit Rollenverwaltung."))
        return gettext("{reason} (beantragt von {by}, bestätigt von {confirmed})").format(
            reason=closing.reopen_reason,
            by=closing.reopen_requested_by_name,
            confirmed=user.get_full_name() or user.email,
        )
