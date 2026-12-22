"""Solange die Paketprüfung CVE-2026-137940 übergeht (``scripts/test.sh``), bleibt die betroffene
Funktion ``PIL.ImageMath`` tabu. Mit Pillow 13.1.0 entfallen Ausnahme und Test."""

from pathlib import Path

BACKEND = Path(__file__).resolve().parent.parent


def test_imagemath_wird_nicht_benutzt():
    treffer = [
        str(pfad.relative_to(BACKEND))
        for pfad in BACKEND.rglob("*.py")
        if pfad != Path(__file__).resolve() and "ImageMath" in pfad.read_text(encoding="utf-8")
    ]
    assert not treffer, f"ImageMath stürzt mit präparierten Bildern ab (CVE-2026-137940): {treffer}"
