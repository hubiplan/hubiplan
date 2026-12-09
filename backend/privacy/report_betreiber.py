"""PDFs des Betreibers (Datenschutzkonzept Stufe 5): Verzeichnis als Auftragsverarbeiter nach
Art. 30 Abs. 2 DSGVO und Muster eines Vertrags zur Auftragsverarbeitung (Art. 28 Abs. 3)."""

from __future__ import annotations

from xml.sax.saxutils import escape

from django.utils import timezone
from django.utils.translation import gettext as _
from django.utils.translation import gettext_noop
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.platypus import KeepTogether, Paragraph, Spacer

from core import berichte
from organizations.platform_public import instance_name
from organizations.theme import effective_theme

from . import betreiber, konzept
from .catalog import retention_facts
from .report import _fields, _h2, _styles, _text

PLACEHOLDER = gettext_noop("[bitte eintragen]")


def _primary(org):
    return colors.HexColor(effective_theme(org.ancestors())["primary"])


def _operator_fields(op: dict, settings) -> list[tuple[str, str]]:
    return [
        (_("Name"), op["name"]),
        (_("Anschrift"), op["address"]),
        (_("Vertreten durch"), op["representatives"]),
        (_("Kontakt"), op["contact"]),
        (
            _("Datenschutzbeauftragte/r"),
            " · ".join(p for p in (settings.dpo_name, settings.dpo_contact) if p)
            or _("nicht benannt"),
        ),
    ]


def _measures_story(st, primary, settings) -> list:
    items = konzept.operator_measures()
    rows = [
        (m["label"], m["value"] + (" – " + _("bitte prüfen") if m["state"] == konzept.HINT else ""))
        for m in items
    ]
    story: list = [_fields(rows, st, primary)]
    if settings.toms.strip():
        story += [
            Paragraph(f"<b>{escape(_('Ergänzt vom Betreiber'))}</b>", st["h3"]),
            Paragraph(_text(settings.toms), st["normal"]),
        ]
    return story


def operator_register_pdf() -> bytes:
    """Verzeichnis aller Kategorien von Verarbeitungen im Auftrag (Art. 30 Abs. 2 DSGVO)."""

    org = betreiber.platform()
    st = _styles()
    primary = _primary(org)
    settings = betreiber.settings_for_operator()
    title = _("Verzeichnis als Auftragsverarbeiter")
    story: list = [
        Paragraph(f"<b>{escape(title)}</b>", st["title"]),
        Paragraph(
            escape(_("nach Art. 30 Abs. 2 DSGVO"))
            + " · "
            + escape(instance_name())
            + " · "
            + escape(_("Stand {date}").format(date=f"{timezone.localdate():%d.%m.%Y}")),
            st["small"],
        ),
        Spacer(1, 4 * mm),
        _h2(_("Auftragsverarbeiter"), st),
        _fields(_operator_fields(betreiber.operator(), settings), st, primary),
        _h2(_("Verantwortliche und Kategorien von Verarbeitungen"), st),
    ]
    entries = betreiber.register()
    if not entries:
        story.append(Paragraph(escape(_("Noch keine Vereine angelegt.")), st["normal"]))
    for i, c in enumerate(entries, start=1):
        story.append(
            KeepTogether(
                [
                    Paragraph(f"<b>{i}. {escape(c['name'])}</b>", st["h3"]),
                    _fields(
                        [
                            (_("Anschrift"), c["address"]),
                            (_("Vertreten durch"), c["representatives"]),
                            (_("Kategorien von Verarbeitungen"), "\n".join(c["activities"])),
                            (
                                _("Übermittlung in Drittländer"),
                                "\n".join(c["third_countries"]) or _("keine"),
                            ),
                        ],
                        st,
                        primary,
                    ),
                ]
            )
        )
    story += [
        _h2(_("Unterauftragsverarbeiter"), st),
        Paragraph(_text(settings.subprocessors or _(PLACEHOLDER)), st["normal"]),
        _h2(_("Technische und organisatorische Maßnahmen (Art. 32 DSGVO)"), st),
        *_measures_story(st, primary, settings),
    ]
    return berichte.build_pdf(org, title, story)


# Vertragstext: (Überschrift, Absatz); ``{…}`` wird mit den Angaben gefüllt.
CLAUSES = (
    (
        gettext_noop("1. Gegenstand und Dauer"),
        gettext_noop(
            "Der Auftragnehmer betreibt für den Auftraggeber die Vereinsverwaltung {product} und "
            "verarbeitet dabei personenbezogene Daten im Auftrag. Der Vertrag gilt, solange der "
            "Auftraggeber die Instanz nutzt, und endet mit dem Ende der Nutzung."
        ),
    ),
    (
        gettext_noop("2. Art, Zweck, Daten und Betroffene"),
        gettext_noop(
            "Art und Zweck: Bereitstellung, Speicherung, Sicherung und Versand im Rahmen der "
            "Funktionen, die der Auftraggeber einschaltet. Welche Daten und Betroffenen das sind, "
            "ergibt sich aus den Verarbeitungstätigkeiten in Anlage 1 und dem Verzeichnis des "
            "Auftraggebers."
        ),
    ),
    (
        gettext_noop("3. Weisungen"),
        gettext_noop(
            "Der Auftragnehmer verarbeitet die Daten nur auf dokumentierte Weisung des "
            "Auftraggebers (Art. 28 Abs. 3 lit. a DSGVO). Weisungen sind insbesondere die "
            "Einstellungen und Handlungen des Auftraggebers in der Anwendung. Hält der "
            "Auftragnehmer eine Weisung für rechtswidrig, teilt er das unverzüglich mit."
        ),
    ),
    (
        gettext_noop("4. Vertraulichkeit"),
        gettext_noop(
            "Personen, die beim Auftragnehmer Zugang zu den Daten haben, sind zur Vertraulichkeit "
            "verpflichtet oder unterliegen einer gesetzlichen Verschwiegenheitspflicht (lit. b)."
        ),
    ),
    (
        gettext_noop("5. Sicherheit der Verarbeitung"),
        gettext_noop(
            "Der Auftragnehmer trifft die technischen und organisatorischen Maßnahmen nach "
            "Art. 32 DSGVO, die in Anlage 2 beschrieben sind (lit. c). Er darf sie dem Stand der "
            "Technik anpassen, solange das Schutzniveau nicht sinkt."
        ),
    ),
    (
        gettext_noop("6. Unterauftragsverarbeiter"),
        gettext_noop(
            "Der Auftraggeber genehmigt die Unterauftragsverarbeiter in Anlage 3 (lit. d). Über "
            "beabsichtigte Änderungen informiert der Auftragnehmer vorab; der Auftraggeber kann "
            "aus wichtigem Grund widersprechen. Unterauftragsverarbeiter werden vertraglich in "
            "gleicher Weise verpflichtet."
        ),
    ),
    (
        gettext_noop("7. Unterstützung des Auftraggebers"),
        gettext_noop(
            "Der Auftragnehmer unterstützt den Auftraggeber bei Anträgen Betroffener (lit. e), "
            "bei Sicherheit, Meldungen von Datenpannen, Datenschutz-Folgenabschätzung und "
            "Konsultation (Art. 32 bis 36 DSGVO, lit. f). Eine Verletzung des Schutzes "
            "personenbezogener Daten meldet er unverzüglich."
        ),
    ),
    (
        gettext_noop("8. Löschung und Rückgabe"),
        gettext_noop(
            "Nach dem Ende des Vertrags löscht der Auftragnehmer die Daten des Auftraggebers, "
            "nachdem dieser Gelegenheit zum Export hatte (lit. g). Sicherungskopien werden nach "
            "{backup_days} Tagen überschrieben, soweit keine gesetzliche Pflicht zur Aufbewahrung "
            "besteht."
        ),
    ),
    (
        gettext_noop("9. Nachweise und Kontrollen"),
        gettext_noop(
            "Der Auftragnehmer stellt die Informationen bereit, die zum Nachweis dieser Pflichten "
            "nötig sind, und ermöglicht Überprüfungen durch den Auftraggeber oder einen von ihm "
            "beauftragten Prüfer (lit. h), nach Absprache und in angemessenem Umfang."
        ),
    ),
)


def avv_pdf(club=None) -> bytes:
    """Muster eines Vertrags zur Auftragsverarbeitung zwischen ``club`` (Auftraggeber, ohne:
    Platzhalter) und dem Betreiber der Instanz (Auftragnehmer)."""

    org = club or betreiber.platform()
    st = _styles()
    primary = _primary(org)
    settings = betreiber.settings_for_operator()
    op = betreiber.operator()
    entry = betreiber.club_entry(club) if club else None
    title = _("Vertrag zur Auftragsverarbeitung")
    values = {"product": instance_name(), "backup_days": retention_facts()["backup_days"]}
    client = (
        [
            (_("Name"), entry["name"]),
            (_("Anschrift"), entry["address"]),
            (_("Vertreten durch"), entry["representatives"]),
        ]
        if entry
        else [(_("Name"), _(PLACEHOLDER)), (_("Anschrift"), _(PLACEHOLDER))]
    )
    story: list = [
        Paragraph(f"<b>{escape(title)}</b>", st["title"]),
        Paragraph(escape(_("nach Art. 28 Abs. 3 DSGVO")), st["small"]),
        Paragraph(
            escape(
                _(
                    "Muster aus HUBIplan, keine Rechtsberatung. Beide Seiten prüfen den Text, "
                    "passen ihn an und unterschreiben ihn."
                )
            ),
            st["small"],
        ),
        Spacer(1, 4 * mm),
        _h2(_("Auftraggeber (Verantwortlicher)"), st),
        _fields(client, st, primary),
        _h2(_("Auftragnehmer (Auftragsverarbeiter)"), st),
        _fields(_operator_fields(op, settings)[:4], st, primary),
    ]
    for head, body in CLAUSES:
        story += [
            Paragraph(f"<b>{escape(_(head))}</b>", st["h3"]),
            Paragraph(escape(_(body).format(**values)), st["normal"]),
        ]
    story += [
        Spacer(1, 10 * mm),
        _fields(
            [
                (_("Ort, Datum"), "\n\n"),
                (_("Für den Auftraggeber"), "\n\n"),
                (_("Für den Auftragnehmer"), "\n\n"),
            ],
            st,
            primary,
        ),
        _h2(_("Anlage 1: Verarbeitungstätigkeiten"), st),
        Paragraph(_text("\n".join(entry["activities"]) if entry else _(PLACEHOLDER)), st["normal"]),
        _h2(_("Anlage 2: Technische und organisatorische Maßnahmen"), st),
        *_measures_story(st, primary, settings),
        _h2(_("Anlage 3: Unterauftragsverarbeiter"), st),
        Paragraph(_text(settings.subprocessors or _(PLACEHOLDER)), st["normal"]),
    ]
    return berichte.build_pdf(org, title, story)
