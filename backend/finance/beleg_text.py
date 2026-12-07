"""Text eines Belegs lesen: Textebene einer PDF, sonst lokale Texterkennung (Tesseract).

Läuft als eigener Prozess (``python -m finance.beleg_text``, Datei über stdin, JSON über stdout)
mit Speicher- und Zeitgrenze aus ``finance.belegerkennung``: Eine präparierte Datei beendet so
höchstens diesen Prozess, nie den Web-Prozess. Kein Dienst außerhalb des Servers; ohne
installiertes Tesseract werden nur PDFs mit Textebene gelesen. Ohne Django.
"""

from __future__ import annotations

import io
import json
import shutil
import subprocess
import sys

# Fotos größer als das verkleinern: genug für Kassenbons, schont Speicher und Zeit
MAX_SEITE = 2400
# Fotos mit mehr Bildpunkten gar nicht erst öffnen (Dekompressionsbombe)
MAX_PIXEL = 60_000_000
MIN_TEXT = 40
OCR_SEKUNDEN = 40


def pdf_textebene(data: bytes, seiten: int = 2) -> str:
    """Text der ersten Seiten; kaputte oder verschlüsselte PDF: kein Text."""
    import pypdfium2 as pdfium

    try:
        doc = pdfium.PdfDocument(data)
    except Exception:  # noqa: BLE001 - kaputte oder verschlüsselte PDF
        return ""
    try:
        teile: list[str] = []
        for i in range(min(len(doc), seiten)):
            try:
                page = doc[i]
                textpage = page.get_textpage()
                teile.append(textpage.get_text_range()[:50_000])
                textpage.close()
                page.close()
            except Exception:  # noqa: BLE001, S112 - beschädigte Seite: die übrigen lesen
                continue
        return "\n".join(teile)
    finally:
        doc.close()


def pdf_als_bild(data: bytes):
    """Erste Seite als Graustufenbild (etwa 200 dpi) für die Texterkennung."""
    import pypdfium2 as pdfium

    doc = pdfium.PdfDocument(data)
    try:
        if len(doc) == 0:
            return None
        page = doc[0]
        bild = page.render(scale=200 / 72, grayscale=True).to_pil()
        page.close()
        return bild
    finally:
        doc.close()


def foto(data: bytes):
    from PIL import Image, ImageOps

    Image.MAX_IMAGE_PIXELS = MAX_PIXEL
    bild = Image.open(io.BytesIO(data))
    bild = ImageOps.exif_transpose(bild)
    return bild.convert("L")


def texterkennung(bild) -> str:
    """Tesseract (Deutsch und Englisch) über stdin/stdout, ohne Dateien und ohne Netz."""
    programm = shutil.which("tesseract")
    if programm is None or bild is None:
        return ""
    if max(bild.size) > MAX_SEITE:
        bild.thumbnail((MAX_SEITE, MAX_SEITE))
    puffer = io.BytesIO()
    bild.save(puffer, format="PNG")
    try:
        lauf = subprocess.run(  # noqa: S603 - festes Programm, keine Shell, Bild über stdin
            [programm, "stdin", "stdout", "-l", "deu+eng", "--psm", "4"],
            input=puffer.getvalue(),
            capture_output=True,
            timeout=OCR_SEKUNDEN,
            check=False,
            env={"OMP_THREAD_LIMIT": "1", "PATH": "/usr/bin:/bin"},
        )
    except subprocess.TimeoutExpired:
        return ""
    if lauf.returncode != 0:
        return ""
    return lauf.stdout.decode("utf-8", "replace")


def lesen(data: bytes) -> dict:
    if data.lstrip()[:5].startswith(b"%PDF"):
        text = pdf_textebene(data)
        if len("".join(text.split())) >= MIN_TEXT:
            return {"text": text, "source": "pdf"}
        try:
            bild = pdf_als_bild(data)
        except Exception:  # noqa: BLE001 - kaputte PDF: nichts erkannt
            return {"text": "", "source": ""}
        return {"text": texterkennung(bild), "source": "ocr"}
    try:
        bild = foto(data)
    except Exception:  # noqa: BLE001 - unbekanntes oder kaputtes Bild (auch HEIC): nichts erkannt
        return {"text": "", "source": ""}
    return {"text": texterkennung(bild), "source": "ocr"}


def main() -> int:
    if len(sys.argv) > 1:
        import resource

        grenze = int(sys.argv[1])
        resource.setrlimit(resource.RLIMIT_AS, (grenze, grenze))
    try:
        ergebnis = lesen(sys.stdin.buffer.read())
    except MemoryError:
        return 3
    sys.stdout.write(json.dumps(ergebnis))
    return 0


if __name__ == "__main__":
    sys.exit(main())
