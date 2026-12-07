"""Gemeinsame Helfer der Online-Bezahlung (Rechnungen und Spenden)."""

from __future__ import annotations

import json

from django.conf import settings

from .models import ProviderConfig


def credentials(cfg: ProviderConfig) -> dict:
    try:
        data = json.loads(cfg.credentials or "{}")
    except ValueError:
        return {}
    return data if isinstance(data, dict) else {}


def hook_url(cfg: ProviderConfig) -> str:
    return f"{settings.FRONTEND_URL.rstrip('/')}/api/public/pay/hook/{cfg.hook_token}/"
