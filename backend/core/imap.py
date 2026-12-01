"""Kleine Hilfen für das Abholen von Mails per IMAP (Rechnungs- und Rundschreiben-Postfach)."""

from __future__ import annotations

import re


def size_of(info) -> int | None:
    """``RFC822.SIZE`` aus der IMAP-Antwort; ``None``, wenn der Server keine nennt."""
    for part in info or []:
        line = part[0] if isinstance(part, tuple) else part
        if isinstance(line, bytes):
            found = re.search(rb"RFC822\.SIZE (\d+)", line)
            if found:
                return int(found.group(1))
    return None
