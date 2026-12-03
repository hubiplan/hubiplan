"""Gemeinsame Testvoraussetzungen, vorher in test_virenscan.py."""

import socket
import struct
import threading

import pytest

from tests.vorrat.documents import base, board_fed, folder, setup  # noqa: F401

EICAR = b"X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*"


class FakeClamd:
    """Antwortet wie clamd auf zINSTREAM: FOUND bei der EICAR-Testzeichenkette."""

    def __init__(self, path):
        self.path = str(path)
        self.server = socket.socket(socket.AF_UNIX, socket.SOCK_STREAM)
        self.server.bind(self.path)
        self.server.listen(5)
        self.scanned = []
        self.thread = threading.Thread(target=self.run, daemon=True)
        self.thread.start()

    def run(self):
        while True:
            try:
                conn, _ = self.server.accept()
            except OSError:
                return
            with conn:
                data = b""
                while not data.endswith(b"\0"):
                    data += conn.recv(1)
                assert data == b"zINSTREAM\0"
                body = b""
                while True:
                    head = b""
                    while len(head) < 4:
                        part = conn.recv(4 - len(head))
                        if not part:
                            break
                        head += part
                    if len(head) < 4:
                        break
                    (size,) = struct.unpack("!L", head)
                    if size == 0:
                        self.scanned.append(body)
                        reply = (
                            b"stream: Eicar-Test-Signature FOUND\0"
                            if EICAR in body
                            else b"stream: OK\0"
                        )
                        conn.sendall(reply)
                        break
                    chunk = b""
                    while len(chunk) < size:
                        chunk += conn.recv(size - len(chunk))
                    body += chunk

    def close(self):
        self.server.close()


@pytest.fixture
def clamd(settings, tmp_path):
    settings.SECURITY_ALERTS = True
    settings.SECURITY_ALERT_EMAIL = "alarm@example.org"
    fake = FakeClamd(tmp_path / "clamd.ctl")
    settings.CLAMD_SOCKET = fake.path
    yield fake
    fake.close()


def _upload(api, board_fed, setup, file):
    c = api(board_fed)
    b = base(setup["federation"])
    f = folder(c, b)
    return c.post(f"{b}folders/{f['id']}/documents/", {"title": "Protokoll", "file": file})
