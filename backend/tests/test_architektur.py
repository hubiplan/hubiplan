"""Wächter für die Architekturregeln (docs/architektur.md)."""

from . import architektur


def test_adressen_liegen_nicht_im_kern():
    """Die Adressen aller Bereiche bindet ``config`` ein, nicht ``core``: Sonst hängt der
    Kern an jedem Fachmodul."""
    assert not (architektur.BACKEND / "core" / "urls.py").exists()


def test_keine_importe_gegen_die_schichtrichtung():
    """Braucht eine tiefere Schicht etwas aus einer höheren, meldet sich die höhere bei ihr an
    (Beispiele in docs/architektur.md und ``test_schicht_anmeldungen.py``)."""
    gefunden = architektur.rueckwaerts()
    assert not gefunden, (
        "Importe gegen die Schichtrichtung (Kern < Grundlagen < Fachmodule < "
        f"Zusammenführung, siehe docs/architektur.md): {gefunden}"
    )
