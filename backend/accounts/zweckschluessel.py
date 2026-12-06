"""Bestand der Geheimnisse mit dem MFA-Schlüssel neu verschlüsseln (OPS-18, Stufe 2).

Seit der Sicherheitsprüfung vom 06.12.2026 (M-01) schreibt HUBIplan diese Geheimnisse mit
dem Schlüssel ihres Zwecks (``enc2:<zweck>:``). Die Migration ``accounts 0022`` schlüsselt
den Bestand um (``nur_alte=True``); ``mfa_schluessel_wechseln`` nutzt dieselbe Liste für den
Wechsel des MFA-Schlüssels. Die Fassung davor (2026.11.1) liest ``enc2`` schon, der Rückweg
bleibt also offen.
"""

from __future__ import annotations

from functools import partial

from accounts.mfa import is_legacy, rotate, transform_data

# (App, Modell, Feld, Umschlüsseln) für Geheimnisse außerhalb von allauth. Der Zweck steht je
# Eintrag fest (tests/test_ops18_zweckschluessel.py prüft jeden Aufruf am Quelltext).
FELDER = (
    ("oidc", "Client", "service_password", partial(rotate, purpose="nextcloud")),
    ("oidc", "TalkRoom", "password", partial(rotate, purpose="nextcloud")),
    ("events", "ExternalCalendar", "token", partial(rotate, purpose="kalender")),
    ("events", "ExternalCalendar", "secret", partial(rotate, purpose="kalender")),
    ("website", "SocialFeed", "app_secret", partial(rotate, purpose="meta")),
    ("website", "SocialFeed", "access_token", partial(rotate, purpose="meta")),
    ("website", "SocialFeed", "pending_pages", partial(rotate, purpose="meta")),
)
MFA = partial(rotate, purpose="mfa")


def umschluesseln(get_model, *, nur_alte: bool) -> int:
    """Alle Geheimnisse neu verschlüsseln; mit ``nur_alte`` nur die mit enc1. Schreibt direkt
    in die Spalten (keine Signale, ``updated_at`` bleibt). Liefert die Zahl geänderter Zeilen.
    Der Aufrufer sorgt für Transaktion und ``rls_bypass``."""
    changed = 0

    def neu(func, value):
        if not value or (nur_alte and not is_legacy(value)):
            return value
        return func(value)

    authenticator = get_model("mfa", "Authenticator")
    for item in authenticator.objects.select_for_update().order_by("pk"):
        data = transform_data(item.type, item.data, partial(neu, MFA))
        if data != item.data:
            authenticator.objects.filter(pk=item.pk).update(data=data)
            changed += 1
    for app, name, field, func in FELDER:
        model = get_model(app, name)
        rows = (
            model._base_manager.select_for_update()
            .exclude(**{field: ""})
            .order_by("pk")
            .values_list("pk", field)
        )
        for pk, value in rows:
            fresh = neu(func, value)
            if fresh != value:
                model._base_manager.filter(pk=pk).update(**{field: fresh})
                changed += 1
    return changed
