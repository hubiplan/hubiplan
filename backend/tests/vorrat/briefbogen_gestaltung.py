"""Gemeinsame Testvoraussetzungen, vorher in test_briefbogen_gestaltung.py."""

import io
import zipfile

from letterhead import docx, pdf


def word_parts(data) -> dict[str, str]:
    with zipfile.ZipFile(io.BytesIO(docx.build(data, "docx"))) as z:
        return {n: z.read(n).decode("utf-8") for n in z.namelist() if n.endswith(".xml")}


def letter_pdf(data) -> bytes:
    from reportlab.platypus import Paragraph

    buf = io.BytesIO()
    st = pdf.text_styles(data)
    story = pdf.LetterDocument.start(data, ["Erika Muster", "Musterweg 2"], [("Datum", "1")], True)
    story.append(Paragraph("Rechnung <b>fett</b> äöü €", st["title"]))
    pdf.LetterDocument(buf, [data]).build(story)
    return buf.getvalue()
