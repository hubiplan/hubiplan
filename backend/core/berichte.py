"""Bausteine für Berichte als PDF (ReportLab) und Excel (openpyxl).

Gemeinsam genutzt von Kassenbericht, Projektauswertung, Stichtagsstatistik, Wettbewerben,
Training, Versammlungen, Umfragen, Helferplänen und Datenschutzbericht. Liegt im Kern, damit
diese Bereiche dafür nicht die Kasse (``finance``) importieren.
"""

from __future__ import annotations

import io
from decimal import Decimal

from django.utils.functional import Promise
from openpyxl import Workbook
from openpyxl.cell.cell import Cell
from openpyxl.styles import Font, PatternFill
from openpyxl.utils import get_column_letter
from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Table


def xlsx_cell(value):
    """Verhindert, dass Excel Text aus den Daten als Formel ausführt (nur für openpyxl).

    In einer xlsx-Datei ist nur „=“ eine Formel; solche Werte werden als Textzelle
    geschrieben. „+“, „-“ und „@“ (Telefonnummern, Handles) bleiben ohne sichtbares
    Apostroph (Datenaudit 08.11. DA-05)."""
    if isinstance(value, Promise):
        return str(value)
    if isinstance(value, str) and value.startswith("="):
        cell = Cell(None, value=value)
        cell.data_type = "s"
        return cell
    return value


def styles():
    base = getSampleStyleSheet()
    normal = ParagraphStyle("n", parent=base["Normal"], fontSize=9, leading=12)
    return {
        "normal": normal,
        "small": ParagraphStyle("s", parent=normal, fontSize=8, leading=10, textColor=colors.grey),
        "title": ParagraphStyle("t", parent=normal, fontSize=15, leading=19, spaceAfter=2),
        "h2": ParagraphStyle("h2", parent=normal, fontSize=11, leading=14, spaceBefore=8),
        "right": ParagraphStyle("r", parent=normal, alignment=TA_RIGHT),
        "right_bold": ParagraphStyle(
            "rb", parent=normal, alignment=TA_RIGHT, fontName="Helvetica-Bold"
        ),
    }


def table(rows, widths, primary, total_row=True):
    style = [
        ("LINEBELOW", (0, 0), (-1, 0), 0.8, primary),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("FONTSIZE", (0, 0), (-1, -1), 9),
    ]
    if total_row:
        style.append(("LINEABOVE", (0, -1), (-1, -1), 0.8, primary))
    return Table(rows, colWidths=widths, repeatRows=1, style=style, hAlign="LEFT")


def build_pdf(org, title: str, story: list, *, wide: bool = False) -> bytes:
    buf = io.BytesIO()

    def footer(canvas, doc):
        canvas.saveState()
        canvas.setFont("Helvetica", 7)
        canvas.setFillColor(colors.grey)
        canvas.drawString(20 * mm, 10 * mm, f"{org.name} · {title}")
        canvas.drawRightString((277 if wide else 190) * mm, 10 * mm, f"Seite {doc.page}")
        canvas.restoreState()

    SimpleDocTemplate(
        buf,
        pagesize=landscape(A4) if wide else A4,
        leftMargin=20 * mm,
        rightMargin=18 * mm,
        topMargin=18 * mm,
        bottomMargin=18 * mm,
        title=title,
        author=org.name,
    ).build(story, onFirstPage=footer, onLaterPages=footer)
    return buf.getvalue()


def xlsx(org, sheets: list[tuple[str, list[list]]], money_from: int = 1) -> bytes:
    wb = Workbook()
    wb.remove(wb.active)
    fill = PatternFill("solid", fgColor="DDE7E3")
    for title, table in sheets:
        ws = wb.create_sheet(title[:31])
        for row in table:
            ws.append([xlsx_cell(float(v) if isinstance(v, Decimal) else v) for v in row])
        for cell in ws[1]:
            cell.font = Font(bold=True)
            cell.fill = fill
        for row in ws.iter_rows(min_row=2):
            for cell in row:
                if isinstance(cell.value, float):
                    cell.number_format = "#,##0.00 €"
                elif hasattr(cell.value, "year"):
                    cell.number_format = "DD.MM.YYYY"
        for i in range(1, ws.max_column + 1):
            width = max(len(str(r[i - 1])) if i <= len(r) else 0 for r in table[:200]) + 2
            ws.column_dimensions[get_column_letter(i)].width = min(max(width, 10), 50)
        ws.freeze_panes = "A2"
    wb.properties.creator = f"HUBIplan – {org.name}"
    buf = io.BytesIO()
    wb.save(buf)
    return buf.getvalue()
