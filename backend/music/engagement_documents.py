"""Angebot und Bestätigung eines Auftritts: Stand festhalten, PDF, Annahme und Absage."""

from __future__ import annotations

import io
from decimal import Decimal
from xml.sax.saxutils import escape

from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.utils.translation import gettext
from reportlab.lib.units import mm
from reportlab.platypus import Paragraph, Spacer
from rest_framework import serializers

from letterhead.pdf import LetterDocument, text_styles

from .models import EngagementDocument, PerformanceAccount


def current(performance):
    account = get_object_or_404(PerformanceAccount, performance=performance)
    customer = performance.customer
    if not customer or not customer.is_active:
        raise serializers.ValidationError(gettext("Bitte einen aktiven Auftraggeber wählen."))
    buyer = customer.details
    if not all(buyer.get(field) for field in ["name", "street", "postcode", "city", "country"]):
        raise serializers.ValidationError(
            gettext("Bitte die Rechnungsanschrift des Auftraggebers vervollständigen.")
        )
    values = {
        "customer": customer.pk,
        "buyer": buyer,
        "title": performance.event.title,
        "starts_at": performance.event.starts_at.isoformat(),
        "ends_at": performance.event.ends_at.isoformat(),
        "location": performance.event.location,
        "meeting_at": performance.meeting_at.isoformat() if performance.meeting_at else "",
        "meeting_place": performance.meeting_place,
        "uniform": performance.uniform_text(),
        "formation": performance.formation,
        "notes": performance.notes,
        "fee": str(account.fee),
        "travel": str(account.travel),
        "extras": str(account.extras),
        "note": account.note,
        "total": str(account.fee + account.travel + account.extras),
    }
    # Neue Angaben nur, wenn gesetzt: ältere Angebote bleiben so annehmbar.
    if performance.kind_id:
        values["kind"] = performance.kind.name
    days = list(performance.days.select_related("event").order_by("event__starts_at", "pk"))
    if days:
        # Issue #711: ein Vertrag für alle Tage des Festes
        values["days"] = [
            {
                "title": row.event.title,
                "starts_at": row.event.starts_at.isoformat(),
                "ends_at": row.event.ends_at.isoformat(),
                "location": row.event.location,
                "meeting_at": row.meeting_at.isoformat() if row.meeting_at else "",
                "meeting_place": row.meeting_place,
                "uniform": row.uniform_text(),
                "kind": row.kind.name if row.kind_id else "",
                "cancelled": row.event.is_cancelled,
            }
            for row in [performance, *days]
        ]
    return values


def label(document):
    return (
        f"{'A' if document.kind == 'offer' else 'B'}-{document.created_at.year}-{document.pk:06d}"
    )


def pdf(document, letter):
    s = document.snapshot
    buf = io.BytesIO()
    doc = LetterDocument(buf, [letter])
    styles = text_styles(letter)
    buyer = s["buyer"]
    address = [
        buyer["name"],
        buyer["street"],
        f"{buyer['postcode']} {buyer['city']}",
        buyer["country"],
    ]
    story = LetterDocument.start(
        letter,
        address,
        [
            (gettext("Dokumentnummer"), label(document)),
            (gettext("Datum"), document.created_at.strftime("%d.%m.%Y")),
        ],
        True,
    )

    def paragraph(text, style="body"):
        story.append(Paragraph(escape(str(text)).replace("\n", "<br/>"), styles[style]))

    paragraph(
        gettext("Angebot") if document.kind == "offer" else gettext("Auftragsbestätigung"), "title"
    )
    paragraph(s["title"], "title")

    def dt(raw):
        return timezone.localtime(timezone.datetime.fromisoformat(raw)).strftime("%d.%m.%Y %H:%M")

    if s.get("days"):
        paragraph(
            gettext("Dieses Dokument gilt für alle %(n)d Tage zusammen.") % {"n": len(s["days"])}
        )
        for day in s["days"]:
            line = [f"{dt(day['starts_at'])} - {dt(day['ends_at'])}", day["title"]]
            if day.get("kind"):
                line.append(day["kind"])
            if day["location"]:
                line.append(f"{gettext('Ort')}: {day['location']}")
            if day["meeting_at"] or day["meeting_place"]:
                line.append(
                    f"{gettext('Treffpunkt')}: "
                    f"{dt(day['meeting_at']) if day['meeting_at'] else ''} {day['meeting_place']}"
                )
            if day["uniform"]:
                line.append(f"{gettext('Uniform')}: {day['uniform']}")
            if day.get("cancelled"):
                line.append(gettext("abgesagt"))
            paragraph(" · ".join(line))
        if s["notes"]:
            paragraph(f"{gettext('Weitere Informationen')}: {s['notes']}")
    else:
        paragraph(f"{dt(s['starts_at'])} - {dt(s['ends_at'])}")
        paragraph(f"{gettext('Ort')}: {s['location']}")
        if s["meeting_at"] or s["meeting_place"]:
            paragraph(
                f"{gettext('Treffpunkt')}: "
                f"{dt(s['meeting_at']) if s['meeting_at'] else ''} {s['meeting_place']}"
            )
        for title, field in [
            (gettext("Art"), "kind"),
            (gettext("Uniform"), "uniform"),
            (gettext("Weitere Informationen"), "notes"),
        ]:
            if s.get(field):
                paragraph(f"{title}: {s[field]}")
    story.append(Spacer(1, 3 * mm))
    for title, field in [
        (gettext("Honorar"), "fee"),
        (gettext("Fahrtkosten"), "travel"),
        (gettext("Weitere Leistungen"), "extras"),
        (gettext("Gesamtbetrag brutto"), "total"),
    ]:
        paragraph(f"{title}: {Decimal(s[field]):.2f} EUR", "title" if field == "total" else "body")
    if s["note"]:
        paragraph(s["note"])
    paragraph(gettext("Vereinbarungen"), "title")
    paragraph(s["terms"])
    if document.valid_until:
        paragraph(f"{gettext('Angebot gültig bis')}: {document.valid_until:%d.%m.%Y}")
    if document.offer_id:
        paragraph(f"{gettext('Bestätigtes Angebot')}: {s['offer_number']}")
    paragraph(gettext("Dieses Dokument ist keine Rechnung."), "small")
    doc.build(story)
    return buf.getvalue()


def data(document):
    return {
        "id": document.pk,
        "number": label(document),
        "kind": document.kind,
        "status": document.status,
        "valid_until": document.valid_until,
        "accepted_at": document.accepted_at,
        "acceptance_note": document.acceptance_note,
        "resolution_note": document.resolution_note,
        "source_status": document.offer.status if document.offer_id else document.status,
        "created_at": document.created_at,
        "snapshot": document.snapshot,
        "sha256": document.sha256,
    }


def ensure_offer_possible(performance) -> None:
    """Ein Angebot gibt es nur für einen künftigen Auftritt ohne bestehende Zusage."""
    if all(
        row.event.is_cancelled or row.event.ends_at <= timezone.now()
        for row in performance.group().select_related("event")
    ):
        raise serializers.ValidationError(
            gettext("Bitte einen zukünftigen, nicht abgesagten Auftritt wählen.")
        )
    if performance.engagement_documents.filter(kind="offer", status="accepted").exists():
        raise serializers.ValidationError(gettext("Bitte zuerst die bestehende Zusage aufheben."))


def create_offer(org, user, performance, values: dict) -> EngagementDocument:
    """Angebot mit dem heutigen Stand des Auftritts ausgeben; ein offenes älteres ist überholt."""
    if values["valid_until"] < timezone.localdate():
        raise serializers.ValidationError(gettext("Die Angebotsfrist liegt in der Vergangenheit."))
    snapshot = current(performance)
    snapshot["terms"] = values["terms"]
    performance.engagement_documents.filter(kind="offer", status="issued").update(
        status="superseded"
    )
    return EngagementDocument.objects.create(
        organization=org,
        performance=performance,
        kind="offer",
        snapshot=snapshot,
        valid_until=values["valid_until"],
        created_by=user,
    )


def existing_confirmation(offer: EngagementDocument) -> EngagementDocument | None:
    """Bestätigung zu einem angenommenen Angebot, falls es schon eine gibt."""
    if offer.status != "accepted":
        raise serializers.ValidationError(
            gettext("Bitte das Angebot zuerst als angenommen erfassen.")
        )
    return offer.confirmations.first()


def create_confirmation(org, user, performance, offer: EngagementDocument) -> EngagementDocument:
    return EngagementDocument.objects.create(
        organization=org,
        performance=performance,
        offer=offer,
        kind="confirmation",
        snapshot={**offer.snapshot, "offer_number": label(offer)},
        created_by=user,
    )


def resolve_offer(performance, document: EngagementDocument, action: str, note: str) -> None:
    """Angebot annehmen (``accept``), ablehnen (``reject``) oder zurückziehen (``cancel``)."""
    if action == "accept":
        if (
            document.status != "issued"
            or document.valid_until < timezone.localdate()
            or performance.event.is_cancelled
        ):
            raise serializers.ValidationError(
                gettext("Dieses Angebot kann nicht mehr angenommen werden.")
            )
        if any(document.snapshot.get(k) != v for k, v in current(performance).items()):
            raise serializers.ValidationError(
                gettext("Die Auftrittsdaten haben sich geändert. Bitte ein neues Angebot ausgeben.")
            )
        document.status = "accepted"
        document.accepted_at = timezone.now()
        document.acceptance_note = note
    else:
        if document.status not in ["issued", "accepted"] or (
            action == "reject" and document.status == "accepted"
        ):
            raise serializers.ValidationError(gettext("Dieser Statuswechsel ist nicht möglich."))
        document.status = "rejected" if action == "reject" else "cancelled"
        document.resolution_note = note
    document.save(update_fields=["status", "accepted_at", "acceptance_note", "resolution_note"])
