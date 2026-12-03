"""Quittung als PDF auf dem Briefbogen der Einheit (Kasse, Schritt Q)."""

from __future__ import annotations

import io
from xml.sax.saxutils import escape

from django.utils import timezone
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import KeepTogether, Paragraph, Spacer, Table, TableStyle

from letterhead.data import letter_data
from letterhead.pdf import LetterDocument, table_colors, text_styles

from . import rechnungen, signature
from .betraege import euro, included_vat
from .betraege import rate_text as _rate
from .words import euro_words


def _contact_rows(data) -> list[tuple[str, str]]:
    return [(label, value) for label, value in data.contact if label in ("Telefon", "E-Mail")]


def _letter(org):
    return letter_data(org)


def signature_block(receipt, st, *, preview: bool = False):
    """Zwei Unterschriftenfelder nebeneinander: Kassierer und Gegenseite."""
    org = receipt.organization
    box_w, box_h = 70 * mm, 22 * mm
    line = colors.HexColor("#888888")

    def cell(stored, name: str, role: str, signed_at):
        img = signature.drawing(stored, box_w, box_h) if stored else Spacer(box_w, box_h)
        when = f", {timezone.localtime(signed_at):%d.%m.%Y %H:%M} Uhr" if signed_at else ""
        caption = f"{escape(role)}<br/>{escape(name)}{when}"
        return [img, Paragraph(caption, st["small"])]

    org_name = org.name
    if receipt.receives:
        left_role = f"Betrag erhalten für {org_name}"
        right_role = "Betrag gezahlt"
    else:
        left_role = f"Betrag ausgezahlt für {org_name}"
        right_role = "Betrag erhalten"
    left = cell(
        receipt.treasurer_signature,
        receipt.treasurer_name or ("Kassierer" if preview else ""),
        left_role,
        receipt.treasurer_signed_at,
    )
    if receipt.no_signature_reason:
        right = [
            Spacer(box_w, box_h),
            Paragraph(
                f"{escape(right_role)}<br/>{escape(receipt.counterparty_name)}: ohne Unterschrift "
                f"({escape(receipt.no_signature_reason)})",
                st["small"],
            ),
        ]
    else:
        right = cell(
            receipt.counterparty_signature,
            receipt.counterparty_name,
            right_role,
            receipt.counterparty_signed_at,
        )
    table = Table(
        [[left[0], right[0]], [left[1], right[1]]],
        colWidths=[85 * mm, 85 * mm],
        hAlign="LEFT",
        style=[
            ("LINEABOVE", (0, 1), (0, 1), 0.5, line),
            ("LINEABOVE", (1, 1), (1, 1), 0.5, line),
            ("VALIGN", (0, 0), (-1, -1), "BOTTOM"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 12),
        ],
    )
    return KeepTogether(table)


def cash_receipt_story(receipt, *, cancelled: bool = False) -> tuple[list, object]:
    """Quittung ohne oder mit Rechnung, Richtung Verein erhält oder zahlt."""
    org = receipt.organization
    data = _letter(org)
    st = text_styles(data)
    primary, stripes = table_colors(data)
    final = receipt.status != receipt.Status.DRAFT
    when = receipt.finalized_at or timezone.now()
    meta = [("Beleg-Nr.", receipt.number if final else "Entwurf")]
    if receipt.receipt_date:
        meta.append(("Datum", f"{receipt.receipt_date:%d.%m.%Y}"))
    if final:
        meta.append(("abgeschlossen", f"{timezone.localtime(when):%d.%m.%Y %H:%M} Uhr"))
    if receipt.invoice_id:
        meta.append(("Rechnung", receipt.invoice.display_number))
    membership = receipt.membership
    if membership is not None and membership.club_number:
        meta.append(("Mitgliedsnr.", membership.club_number))
    meta += _contact_rows(data)
    tax_number = rechnungen.tax_number(org)
    if tax_number:
        meta.append(("Steuernummer", tax_number))
    recipient = (receipt.counterparty_name + "\n" + receipt.counterparty_address).splitlines()
    story: list = LetterDocument.start(data, recipient, meta, True)
    title = "Quittung"
    if not final:
        title = "Quittung (Entwurf, noch nicht gültig)"
    story.append(Paragraph(title, st["title"]))
    if cancelled and receipt.status == receipt.Status.CANCELLED:
        story.append(
            Paragraph(
                f"<b>STORNIERT</b> am {timezone.localtime(receipt.cancelled_at):%d.%m.%Y} "
                f"(Gegenbuchung {escape(receipt.cancel_booking.display_number)}). "
                f"Grund: {escape(receipt.cancel_reason)}",
                ParagraphStyle("storno", parent=st["normal"], textColor=colors.HexColor("#b00020")),
            )
        )
    story.append(Spacer(1, 5 * mm))
    who = escape(receipt.counterparty_name)
    rows = [
        ("Betrag", f"<b>{euro(receipt.amount)}</b>"),
        ("in Worten", escape(euro_words(receipt.amount))),
        ("erhalten von" if receipt.receives else "ausgezahlt an", who),
        ("für", escape(receipt.purpose)),
        ("Zahlungsweg", "bar"),
    ]
    table = Table(
        [[Paragraph(k, st["normal"]), Paragraph(v, st["normal"])] for k, v in rows],
        colWidths=[35 * mm, None],
    )
    table.setStyle(
        TableStyle(
            [
                ("LINEABOVE", (0, 0), (-1, 0), 0.8, primary),
                ("LINEBELOW", (0, -1), (-1, -1), 0.8, primary),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.append(table)
    story.append(Spacer(1, 4 * mm))
    if receipt.vat_rate:
        rate = receipt.vat_rate
        vat = included_vat(receipt.amount, rate)
        note = f"Im Betrag sind {_rate(rate)} Umsatzsteuer ({euro(vat)}) enthalten."
    else:
        note = "Der Betrag enthält keine Umsatzsteuer."
    story.append(Paragraph(escape(note), st["small"]))
    story.append(Spacer(1, 14 * mm))
    story.append(signature_block(receipt, st, preview=not final))
    story.append(Spacer(1, 8 * mm))
    foot = "Elektronisch erstellt mit HUBIplan, unterschrieben auf dem Bildschirm"
    if receipt.source:
        foot += f" ({receipt.source})"
    foot += "."
    story.append(Paragraph(escape(foot), st["small"]))
    return story, data


def render_cash_receipt(receipt, *, cancelled: bool = False) -> bytes:
    buf = io.BytesIO()
    story, data = cash_receipt_story(receipt, cancelled=cancelled)
    title = f"Quittung {receipt.number}" if receipt.number else "Quittung (Entwurf)"
    LetterDocument(buf, [data], title=title, author=receipt.organization.name).build(story)
    return buf.getvalue()


def cash_receipt_filename(receipt, *, cancelled: bool = False) -> str:
    number = (receipt.number or f"Entwurf-{receipt.pk}").replace("/", "-")
    return f"Quittung-{number}{'-Storno' if cancelled else ''}.pdf"
