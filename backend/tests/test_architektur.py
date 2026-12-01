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


def test_fachmodule_importieren_nicht_aus_view_dateien():
    """Was ein Fachmodul, eine Hintergrundaufgabe oder ein anderer Bereich braucht, liegt in
    einer Datei ohne Views. Als View-Datei zählt jede Datei mit einer View-Klasse, gleich wie
    sie heißt."""
    gefunden = architektur.aus_view_dateien()
    assert not gefunden, (
        "Dateien ohne Views importieren aus Dateien mit Views (Funktion in ein Fachmodul "
        f"verschieben oder die View in eine eigene Datei, siehe docs/architektur.md): {gefunden}"
    )


def test_der_waechter_erkennt_views_am_inhalt():
    """Viele Dateien mit Views heißen nicht ``views.py``; der Wächter darf sich nicht auf den
    Namen verlassen."""
    views = architektur.view_dateien()
    assert "members.views" in views
    assert "music.settlement" in views
    assert "members.listing" not in views
