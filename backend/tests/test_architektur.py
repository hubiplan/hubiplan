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


def test_view_methoden_bleiben_kurz():
    """Ein Ablauf über mehrere Schritte gehört in ein Fachmodul, nicht in die View. Ausnahmen
    stehen mit Grund in ``architektur.LANGE_VIEW_METHODEN``."""
    lang = architektur.lange_view_methoden()
    neu = {k: v for k, v in lang.items() if k not in architektur.LANGE_VIEW_METHODEN}
    assert not neu, (
        f"View-Methoden über {architektur.VIEW_METHODE_MAX} Zeilen (Ablauf in ein Fachmodul "
        f"verschieben, siehe docs/architektur.md): {neu}"
    )


def test_ausnahmen_fuer_lange_view_methoden_gelten_noch():
    """Eine Ausnahme, die nicht mehr nötig ist, verschwindet aus der Liste."""
    lang = architektur.lange_view_methoden()
    veraltet = sorted(set(architektur.LANGE_VIEW_METHODEN) - set(lang))
    assert not veraltet, f"Nicht mehr nötige Ausnahmen bitte entfernen: {veraltet}"


def test_view_methoden_schreiben_nur_eine_sorte_objekte():
    """Schreibt eine View-Methode mehrere Sorten von Objekten, ist das ein Fachablauf und gehört
    in ein Fachmodul. Ausnahmen stehen mit Grund in ``architektur.MEHRERE_SCHREIBZIELE``."""
    mehrere = architektur.mehrere_schreibziele()
    neu = {k: v for k, v in mehrere.items() if k not in architektur.MEHRERE_SCHREIBZIELE}
    assert not neu, (
        "View-Methoden, die mehrere Sorten von Objekten selbst schreiben (Ablauf in ein "
        f"Fachmodul verschieben, siehe docs/architektur.md): {neu}"
    )
    veraltet = sorted(set(architektur.MEHRERE_SCHREIBZIELE) - set(mehrere))
    assert not veraltet, f"Nicht mehr nötige Ausnahmen bitte entfernen: {veraltet}"


def test_schreibziele_erkennt_modelle_und_eingaben():
    import ast

    methode = ast.parse(
        "def post(self, request):\n"
        "    ser = ThingInput(data=request.data)\n"
        "    thing = ser.save()\n"
        "    thing.file.save('a', inhalt)\n"
        "    Other.objects.create(thing=thing)\n"
        "    note, _ = Note.objects.get_or_create(thing=thing)\n"
        "    note.save()\n"
        "    helper.save(thing)\n"
    ).body[0]
    assert architektur._schreibziele(methode, frozenset({"helper"})) == {"Other", "Note"}


def test_jedes_fachmodul_hat_einen_platz_in_der_reihenfolge():
    """Ein neues Fachmodul bekommt in ``architektur.FACHMODULE`` seinen Platz; ohne ihn wüsste
    der Wächter nicht, worauf es aufbauen darf."""
    reihe = [modul for _, module in architektur.FACHMODULE for modul in module]
    fachmodule = {b for b in architektur.bereiche() if architektur.schicht(b) == 2}
    assert len(reihe) == len(set(reihe)), "Fachmodul doppelt in FACHMODULE"
    assert set(reihe) == fachmodule, (
        f"Ohne Platz: {sorted(fachmodule - set(reihe))}; "
        f"kein Fachmodul (mehr): {sorted(set(reihe) - fachmodule)}"
    )


def test_feste_paare_halten_die_reihenfolge_ein():
    rang = architektur.fachmodul_rang()
    falsch = [
        f"{oben} baut auf {unten}"
        for oben, unten in architektur.FACHMODULE_BAUT_AUF
        if rang[oben] < rang[unten]
    ]
    assert not falsch, f"Reihenfolge in FACHMODULE widerspricht: {falsch}"


def test_keine_importe_gegen_die_reihenfolge_der_fachmodule():
    """Kein Fachmodul importiert ein höheres, auch nicht in einer Funktion. Braucht ein tieferes
    Fachmodul etwas von einem höheren, meldet sich das höhere an, statt importiert zu werden
    (docs/architektur.md, „Reihenfolge der Fachmodule“)."""
    gefunden = sorted(architektur.fachmodul_rueckwaerts())
    assert not gefunden, (
        "Importe gegen die Reihenfolge der Fachmodule (architektur.FACHMODULE; das höhere "
        f"Modul meldet sich beim tieferen an, siehe docs/architektur.md): {gefunden}"
    )


def test_importe_in_funktionen_werden_nicht_mehr():
    """Ein Import innerhalb einer Funktion umgeht meist einen Kreis und versteckt die
    Abhängigkeit. Ihre Zahl darf nicht steigen; sinkt sie, wird der Bestand gesenkt."""
    erlaubt = architektur.funktionsimporte_bestand()
    gezaehlt = architektur.importe_in_funktionen()
    assert gezaehlt <= erlaubt, (
        f"{gezaehlt - erlaubt} Import(e) zwischen Bereichen neu innerhalb einer Funktion "
        "(Abhängigkeit oben in die Datei, oder über eine Anmeldung lösen, siehe "
        "docs/architektur.md)"
    )
    assert gezaehlt == erlaubt, (
        f"Nur noch {gezaehlt} Importe in Funktionen: bitte in "
        f"{architektur.RUECKWAERTS_DATEI.name} „Importe in Funktionen: {gezaehlt}“ eintragen"
    )


def test_testdateien_importieren_nicht_aus_anderen_testdateien():
    """Eine Testdatei hängt nicht von einer anderen ab: Gemeinsames steht in tests/vorrat/
    (oder conftest.py, factories.py), damit sich Tests einzeln verstehen und auswählen
    lassen."""
    gefunden = architektur.testdateien_aus_testdateien()
    assert not gefunden, (
        "Testdateien importieren aus anderen Testdateien (Fixture oder Helfer nach "
        f"tests/vorrat/ verschieben): {gefunden}"
    )


def test_bereichszugang_nur_ueber_zugang():
    """Eine ``<bereich>/access.py`` lädt Einheit und Rechte nicht selbst, sondern ruft
    ``memberaccess.bereich.zugang`` auf: So gilt überall dieselbe Reihenfolge (fremde Einheit
    404, Modul aus 404, Recht fehlt 403, dann Zeilenschutz)."""
    selbst = {"permissions_in", "department_contexts", "set_rls"}
    gefunden = []
    for datei in sorted(architektur.BACKEND.glob("*/access.py")):
        if datei.parent.name in {"access", "memberaccess"}:
            continue
        baum = architektur.ast.parse(datei.read_text(encoding="utf-8"))
        for knoten in architektur.ast.walk(baum):
            if isinstance(knoten, architektur.ast.FunctionDef) and knoten.name == "scope_for":
                namen = {
                    n.id if isinstance(n, architektur.ast.Name) else n.attr
                    for n in architektur.ast.walk(knoten)
                    if isinstance(n, architektur.ast.Name | architektur.ast.Attribute)
                }
                if namen & selbst:
                    gefunden.append(datei.parent.name)
    assert not gefunden, (
        f"access.py prüft selbst statt über memberaccess.bereich.zugang: {gefunden}"
    )


def test_testdateien_heissen_nach_ihrem_thema():
    """Neue Testdateien heißen nach Bereich oder Ablauf (``test_auslagen_sammelueberweisung.py``),
    nicht nach der Prüfung, aus der sie stammen (``test_audit0511_gobd.py``). Die Prüfkennung
    steht als Kommentar im Test. Der Bestand in tests/data/testnamen_nach_pruefung.txt darf nur
    schrumpfen."""
    gefunden = architektur.testnamen_nach_pruefung()
    bestand = architektur.testnamen_bestand()
    assert not gefunden - bestand, (
        "Testdatei nach ihrem Thema benennen, nicht nach Prüfung oder Datum: "
        f"{sorted(gefunden - bestand)}"
    )
    assert not bestand - gefunden, (
        "Umbenannt oder gelöscht, bitte aus tests/data/testnamen_nach_pruefung.txt streichen: "
        f"{sorted(bestand - gefunden)}"
    )


def test_mails_nur_ueber_den_postausgang():
    """Mails gehen über ``outbox.mail.send`` (Einheit, Art, Sprache, Absendername)."""
    gefunden = architektur.mailversand_am_postausgang_vorbei()
    assert not gefunden, f"Mails am Postausgang vorbei (outbox.mail.send nutzen): {gefunden}"


def test_terminaenderungen_melden_ihre_folgen():
    """Wer Beginn oder Absage eines Termins ändert, ruft ``events.aenderung.geaendert``."""
    gefunden = architektur.terminaenderung_ohne_folgen()
    assert not gefunden, f"Termin geändert ohne events.aenderung.geaendert: {gefunden}"
