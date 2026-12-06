"""Schlüssel je Zweck für Geheimnisse mit dem MFA-Schlüssel (Gesamtaudit 15.11., OPS-18).

Stufe 2 (Sicherheitsprüfung 06.12.2026, M-01): Die Fassung schreibt enc2 (je Zweck) und
schlüsselt den Bestand um; enc1 liest sie noch (Rückweg). Erfundene Werte.
"""

import ast
from pathlib import Path

import pytest
from django.core.exceptions import ImproperlyConfigured

from accounts import mfa

BACKEND = Path(__file__).resolve().parent.parent
FUNCS = {"encrypt", "decrypt", "ensure_encrypted", "rotate"}


def test_stufe_2_schreibt_enc2():
    assert mfa.WRITE_PURPOSE_KEYS is True
    value = mfa.encrypt("geheim", purpose="nextcloud")
    assert value.startswith("enc2:nextcloud:")
    assert mfa.decrypt(value, purpose="nextcloud") == "geheim"


def test_enc1_bleibt_lesbar_und_wird_umgeschluesselt(monkeypatch):
    monkeypatch.setattr(mfa, "WRITE_PURPOSE_KEYS", False)
    alt = mfa.encrypt("geheim", purpose="kalender")
    monkeypatch.setattr(mfa, "WRITE_PURPOSE_KEYS", True)
    assert alt.startswith("enc1:") and mfa.is_legacy(alt)
    assert mfa.decrypt(alt, purpose="kalender") == "geheim"
    neu = mfa.rotate(alt, purpose="kalender")
    assert neu.startswith("enc2:kalender:")
    assert mfa.decrypt(neu, purpose="kalender") == "geheim"


@pytest.mark.django_db
def test_bestand_umschluesseln(monkeypatch):
    """Migration accounts 0022: enc1 aus 2FA und Fremdkalendern wird enc2."""
    from allauth.mfa.models import Authenticator
    from allauth.mfa.totp.internal.auth import TOTP
    from django.apps import apps
    from django.db import transaction

    from accounts.zweckschluessel import umschluesseln
    from core.tenancy import rls_bypass
    from events.models import ExternalCalendar

    from .factories import make_org, make_user

    monkeypatch.setattr(mfa, "WRITE_PURPOSE_KEYS", False)
    user = make_user("zweck@example.org")
    TOTP.activate(user, "JBSWY3DPEHPK3PXP")
    org = make_org("Musterverein Zweck")
    with rls_bypass():
        cal = ExternalCalendar.objects.create(
            organization=org,
            name="Muster",
            kind=ExternalCalendar.Kind.choices[0][0],
            token=mfa.encrypt("tok", purpose="kalender"),
        )
    monkeypatch.setattr(mfa, "WRITE_PURPOSE_KEYS", True)
    with transaction.atomic(), rls_bypass():
        assert umschluesseln(apps.get_model, nur_alte=True) >= 2
        assert umschluesseln(apps.get_model, nur_alte=True) == 0
        cal.refresh_from_db()
    secret = Authenticator.objects.get(user=user, type="totp").data["secret"]
    assert secret.startswith("enc2:mfa:")
    assert mfa.decrypt(secret, purpose="mfa") == "JBSWY3DPEHPK3PXP"
    assert cal.token.startswith("enc2:kalender:")
    assert mfa.decrypt(cal.token, purpose="kalender") == "tok"


def test_enc2_nur_fuer_den_eigenen_zweck(monkeypatch):
    monkeypatch.setattr(mfa, "WRITE_PURPOSE_KEYS", True)
    totp = mfa.encrypt("JBSWY3DPEHPK3PXP", purpose="mfa")
    assert totp.startswith("enc2:mfa:")
    assert mfa.decrypt(totp, purpose="mfa") == "JBSWY3DPEHPK3PXP"
    with pytest.raises(ImproperlyConfigured):
        mfa.decrypt(totp, purpose="nextcloud")
    # Auch ein umetikettiertes Chiffrat hilft nicht: anderer Schlüssel
    umetikettiert = totp.replace("enc2:mfa:", "enc2:nextcloud:", 1)
    with pytest.raises(ImproperlyConfigured):
        mfa.decrypt(umetikettiert, purpose="nextcloud")
    assert mfa.rotate(totp, purpose="mfa").startswith("enc2:mfa:")


def test_unbekannter_zweck():
    with pytest.raises(ImproperlyConfigured):
        mfa.encrypt("x", purpose="irgendwas")


def _calls(tree, names, module_alias):
    for node in ast.walk(tree):
        if not isinstance(node, ast.Call):
            continue
        func = node.func
        target = None
        if isinstance(func, ast.Name) and func.id in names:
            target = node
        elif (
            isinstance(func, ast.Attribute)
            and func.attr in FUNCS
            and isinstance(func.value, ast.Name)
            and func.value.id in module_alias
        ):
            target = node
        elif (
            isinstance(func, ast.Name)
            and func.id == "partial"
            and node.args
            and isinstance(node.args[0], ast.Name)
            and node.args[0].id in names
        ):
            target = node
        if target is not None:
            yield target


def test_jeder_aufruf_nennt_genau_einen_bekannten_zweck():
    missing = []
    for path in BACKEND.rglob("*.py"):
        if "tests" in path.parts or path.name == "mfa.py":
            continue
        text = path.read_text(encoding="utf-8")
        if "accounts.mfa" not in text and "accounts import mfa" not in text:
            continue
        tree = ast.parse(text)
        names, alias = set(), set()
        for node in ast.walk(tree):
            if isinstance(node, ast.ImportFrom) and node.module == "accounts.mfa":
                names |= {a.asname or a.name for a in node.names if a.name in FUNCS}
            if isinstance(node, ast.ImportFrom) and node.module == "accounts":
                alias |= {a.asname or a.name for a in node.names if a.name == "mfa"}
        for call in _calls(tree, names, alias):
            purpose = next((k.value for k in call.keywords if k.arg == "purpose"), None)
            if not isinstance(purpose, ast.Constant) or purpose.value not in mfa.PURPOSES:
                missing.append(f"{path.relative_to(BACKEND)}:{call.lineno}")
    assert missing == []
