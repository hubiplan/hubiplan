"""Vorprüfung zur Datenschutz-Folgenabschätzung und Hinweis zum Datenschutzbeauftragten
(Datenschutzkonzept Stufe 6, Fachfragen F5 und F9).

Die Vorprüfung nennt Anzeichen für ein hohes Risiko, die HUBIplan am Verein erkennt
(``core.datenschutz.register_risk``). Ob eine Datenschutz-Folgenabschätzung nötig ist,
entscheidet der Verein, etwa anhand der Liste der Aufsichtsbehörden nach Art. 35 Abs. 4 DSGVO.

Nach § 38 BDSG benennt ein Verein eine oder einen Datenschutzbeauftragten, wenn in der Regel
mindestens 20 Personen ständig mit der automatisierten Verarbeitung personenbezogener Daten
beschäftigt sind. HUBIplan zählt dafür die Konten mit einer Rolle; das ist nur ein Anhaltspunkt.
"""

from __future__ import annotations

from django.utils.translation import gettext

from access.modules import active_modules
from core import datenschutz

from .konzept import HINT, INFO, OK, officers

DPO_THRESHOLD = 20


def precheck(org) -> dict:
    modules = active_modules(org)
    items = []
    for r in datenschutz.risks():
        if r.module and r.module not in modules:
            continue
        items.append(
            {
                "key": r.key,
                "label": gettext(r.label),
                "note": gettext(r.note),
                "found": bool(r.found(org)),
            }
        )
    found = sum(1 for i in items if i["found"])
    return {"items": items, "found": found}


def dpo_hint(org, settings) -> dict:
    people = len(officers(org))
    named = bool((settings.dpo_name or "").strip())
    if named:
        state, text = OK, gettext("benannt: {name}").format(name=settings.dpo_name)
    elif people >= DPO_THRESHOLD:
        state = HINT
        text = gettext(
            "{n} Konten mit einer Rolle; ab {limit} Personen, die ständig mit den Daten "
            "arbeiten, ist eine Benennung Pflicht (§ 38 BDSG)"
        ).format(n=people, limit=DPO_THRESHOLD)
    else:
        state = INFO
        text = gettext(
            "{n} Konten mit einer Rolle; Pflicht erst ab {limit} Personen, die ständig mit den "
            "Daten arbeiten (§ 38 BDSG)"
        ).format(n=people, limit=DPO_THRESHOLD)
    return {"label": gettext("Datenschutzbeauftragte/r"), "value": text, "state": state}
