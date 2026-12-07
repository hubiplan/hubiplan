"""Auswertungen der Kasse: Überblick, Steuer, Pauschalen, Vermögen, Mittelverwendung,
Umsatzsteuer, Kassenbericht, Exporte und Statistik."""

from __future__ import annotations

from django.core.exceptions import ValidationError as DjangoValidationError
from django.http import FileResponse, HttpResponse
from django.utils import timezone
from django.utils.translation import gettext
from drf_spectacular.utils import extend_schema
from rest_framework import serializers
from rest_framework.exceptions import NotFound
from rest_framework.response import Response
from rest_framework.views import APIView

from access.modules import module_on
from audit.log import record

from . import services, statistics
from .views import (
    FinanceMixin,
    _file_response,
)


class OverviewView(FinanceMixin, APIView):
    def get(self, request, org_id: int):
        year = request.query_params.get("jahr", "")
        year = int(year) if year.isdigit() else self.org.fiscal_year_of(timezone.localdate())
        return Response(services.overview(self.org, year))


class TaxReportView(FinanceMixin, APIView):
    """Steuerliche Auswertung (Freigrenze, Bereiche, Kleinunternehmer); ?als=pdf|xlsx."""

    def get(self, request, org_id: int):
        from . import tax, tax_report

        if not module_on(self.org, "tax"):
            return Response({"detail": gettext("Nicht gefunden.")}, status=404)
        year = request.query_params.get("jahr", "")
        year = int(year) if year.isdigit() else self.org.fiscal_year_of(timezone.localdate())
        data = tax.report(self.org, year)
        fmt = request.query_params.get("als")
        if fmt in ("pdf", "xlsx"):
            content = (
                tax_report.render_pdf(self.org, data)
                if fmt == "pdf"
                else tax_report.render_xlsx(self.org, data)
            )
            return _file_response(
                content,
                f"Steuerliche-Auswertung-{data['label']}",
                fmt,
                request.query_params.get("download") == "1",
            )
        return Response(services._money(data))


class AllowanceView(FinanceMixin, APIView):
    """Aufwandsvergütungen je Person und Kalenderjahr; ?als=pdf&person=<key> liefert die
    Erklärung des Empfängers zum Unterschreiben."""

    def get(self, request, org_id: int):
        from . import allowance_report, allowances

        if not module_on(self.org, "tax"):
            return Response({"detail": gettext("Nicht gefunden.")}, status=404)
        year = request.query_params.get("jahr", "")
        year = int(year) if year.isdigit() and 1990 <= int(year) <= 2100 else None
        year = year or timezone.localdate().year
        data = allowances.report(self.org, year)
        if request.query_params.get("als") == "pdf":
            person = allowances.person(data, request.query_params.get("person", ""))
            if person is None:
                return Response({"detail": gettext("Nicht gefunden.")}, status=404)
            return _file_response(
                allowance_report.render_declaration(self.org, data, person),
                f"Erklaerung-Aufwandsverguetung-{year}",
                "pdf",
                request.query_params.get("download") == "1",
            )
        return Response(services._money(data))


class ArtistFeeView(FinanceMixin, APIView):
    """Honorare an selbständige Künstler je Kalenderjahr als Vorlage für die Meldung an die
    Künstlersozialkasse (Konzept vereinskasse-steuern, S4); ?als=xlsx als Tabelle."""

    def get(self, request, org_id: int):
        from . import artist_fees

        if not module_on(self.org, "tax"):
            return Response({"detail": gettext("Nicht gefunden.")}, status=404)
        year = request.query_params.get("jahr", "")
        year = int(year) if year.isdigit() and 1990 <= int(year) <= 2100 else None
        year = year or timezone.localdate().year
        data = artist_fees.report(self.org, year)
        if request.query_params.get("als") == "xlsx":
            from .project_report import _xlsx

            head = ["Datum", "Buchung", "Empfänger", "Kategorie", "Text", "Betrag"]
            rows = [
                [
                    f"{b['date']:%d.%m.%Y}",
                    b["display_number"],
                    b["name"],
                    b["category"],
                    b["text"],
                    b["amount"],
                ]
                for b in data["bookings"]
            ]
            rows.append(["", "", "", "", "Summe", data["total"]])
            rows.append(["", "", "", "", f"Abgabe {data['rate']} %", data["levy"]])
            people = [["Empfänger", "Buchungen", "Summe"]] + [
                [p["name"], p["count"], p["total"]] for p in data["recipients"]
            ]
            return _file_response(
                _xlsx(
                    self.org,
                    [(f"Honorare {year}", [head, *rows]), ("Je Empfänger", people)],
                    money_from=5,
                ),
                f"Kuenstlersozialabgabe-{year}",
                "xlsx",
                True,
            )
        return Response(services._money(data))


class NetAssetsView(FinanceMixin, APIView):
    """Vermögensübersicht zum Ende eines Geschäftsjahres (Konzept vereinskasse-steuern, S7):
    Kontenstände, offene Forderungen und Verbindlichkeiten, Anlagevermögen, Rücklagen."""

    def get(self, request, org_id: int):
        from . import net_assets

        raw = request.query_params.get("jahr", "")
        if raw.isdigit() and 1990 <= int(raw) <= 2100:
            year = int(raw)
        else:
            year = self.org.fiscal_year_of(timezone.localdate())
        return Response(services._money(net_assets.report(self.org, year)))


class UseOfFundsView(FinanceMixin, APIView):
    """Mittelverwendungsrechnung (Konzept vereinskasse-steuern, S5), nur mit Modul Steuern."""

    @extend_schema(responses=dict)
    def get(self, request, org_id: int):
        from . import use_of_funds

        if not module_on(self.org, "tax"):
            raise NotFound()
        raw = request.query_params.get("jahr", "")
        if raw.isdigit() and 1990 <= int(raw) <= 2100:
            year = int(raw)
        else:
            year = self.org.fiscal_year_of(timezone.localdate())
        return Response(services._money(use_of_funds.report(self.org, year)))


class VatView(FinanceMixin, APIView):
    """Umsatzsteuer-Voranmeldung als Vorlage (Konzept vereinskasse-steuern, S2), nur mit
    Modul Steuern. ?jahr=JJJJ&zeitraum=N (Monat bzw. Quartal) &art=month|quarter|year."""

    @extend_schema(responses=dict)
    def get(self, request, org_id: int):
        from . import vat

        if not module_on(self.org, "tax"):
            raise NotFound()
        raw = request.query_params.get("jahr", "")
        year = int(raw) if raw.isdigit() and 1990 <= int(raw) <= 2100 else None
        year = year or timezone.localdate().year
        index = request.query_params.get("zeitraum", "")
        index = int(index) if index.isdigit() else None
        period = request.query_params.get("art") or None
        return Response(services._money(vat.report(self.org, year, index, period)))


class VatElsterView(FinanceMixin, APIView):
    """Umsatzsteuer-Voranmeldung als Datei für Mein ELSTER (finance/elster.py): dieselben
    Angaben wie ``VatView``; die Einheit, bei der das Finanzamt zusammenrechnet, braucht
    Steuernummer und Land des Finanzamts. Gesendet wird in Mein ELSTER, nicht hier."""

    def get(self, request, org_id: int):
        from . import elster, vat
        from .tax import tax_root

        if not module_on(self.org, "tax"):
            raise NotFound()
        root = tax_root(self.org)
        if not root.vat_tax_number or not root.vat_state:
            raise serializers.ValidationError(
                gettext(
                    "Bitte zuerst Steuernummer und Bundesland des Finanzamts eintragen "
                    "(Umsatzsteuer › An ELSTER übergeben)."
                )
            )
        raw = request.query_params.get("jahr", "")
        year = int(raw) if raw.isdigit() and 1990 <= int(raw) <= 2100 else None
        year = year or timezone.localdate().year
        index = request.query_params.get("zeitraum", "")
        index = int(index) if index.isdigit() else None
        period = request.query_params.get("art") or None
        report = vat.report(self.org, year, index, period)
        if not report["registered"]:
            raise serializers.ValidationError(
                gettext("Als Kleinunternehmer (§ 19 UStG) gibt der Verein keine Voranmeldung ab.")
            )
        try:
            number = elster.tax_number_13(root.vat_tax_number, root.vat_state)
            content = elster.ustva_xml(root, report, number, timezone.localdate())
        except ValueError as error:
            raise serializers.ValidationError(str(error)) from None
        record(
            self.org,
            request.user,
            "update",
            self.org,
            {"Umsatzsteuer-Voranmeldung für ELSTER": [None, report["label"]]},
        )
        response = HttpResponse(content, content_type="application/xml; charset=iso-8859-15")
        response["Content-Disposition"] = f'attachment; filename="{elster.file_name(report)}"'
        response["Cache-Control"] = "private, no-store"
        return response


class ExportView(FinanceMixin, APIView):
    """Datenexport für eine Prüfung (Finanzamt, Kassenprüfer) als ZIP: ?jahr="""

    def get(self, request, org_id: int):
        from . import gobd_export

        year = request.query_params.get("jahr", "")
        year = int(year) if year.isdigit() else self.org.fiscal_year_of(timezone.localdate())
        handle, name, count = gobd_export.build(self.org, year)
        record(
            self.org,
            request.user,
            "update",
            self.org,
            {
                "Datenexport Kasse": [
                    None,
                    f"Geschäftsjahr {self.org.fiscal_label(year)}, {count} Buchungen",
                ]
            },
        )
        response = FileResponse(
            handle, content_type="application/zip", as_attachment=True, filename=name
        )
        response["Cache-Control"] = "private, no-store"
        return response


class DatevExportView(FinanceMixin, APIView):
    """DATEV-Buchungsstapel (EXTF) für die Steuerberatung: ?jahr= (Geschäftsjahr)."""

    def get(self, request, org_id: int):
        from . import datev

        year = request.query_params.get("jahr", "")
        year = int(year) if year.isdigit() else self.org.fiscal_year_of(timezone.localdate())
        start, end = self.org.fiscal_range(year)
        try:
            content = datev.build(self.org, start, end, start)
        except DjangoValidationError as exc:
            raise serializers.ValidationError(" ".join(exc.messages)) from exc
        record(
            self.org,
            request.user,
            "update",
            self.org,
            {"DATEV-Export": [None, f"Geschäftsjahr {self.org.fiscal_label(year)}"]},
        )
        name = f"EXTF_Buchungsstapel_{start:%Y%m%d}_{end:%Y%m%d}.csv"
        response = HttpResponse(content, content_type="text/csv; charset=windows-1252")
        response["Content-Disposition"] = f'attachment; filename="{name}"'
        response["Cache-Control"] = "private, no-store"
        return response


class CashReportView(FinanceMixin, APIView):
    """Kassenbericht als PDF: ?jahr="""

    def get(self, request, org_id: int):
        from .report import render

        year = request.query_params.get("jahr", "")
        year = int(year) if year.isdigit() else self.org.fiscal_year_of(timezone.localdate())
        response = HttpResponse(render(self.org, year), content_type="application/pdf")
        name = f"Kassenbericht-{self.org.fiscal_label(year).replace('/', '-')}.pdf"
        disposition = "attachment" if request.query_params.get("download") == "1" else "inline"
        response["Content-Disposition"] = f'{disposition}; filename="{name}"'
        response["Cache-Control"] = "private, no-store"
        return response


class StatisticsView(FinanceMixin, APIView):
    """Entwicklung über die Zeit: ?von=JJJJ-MM&bis=JJJJ-MM&raster=monat|jahr"""

    def get(self, request, org_id: int):
        return Response(statistics.statistics(self.org, request.query_params))
