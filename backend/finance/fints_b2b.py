"""SEPA-Firmensammellastschrift (B2B) über FinTS einreichen (HKBME).

python-fints kennt nur die Basis- und die COR1-Sammellastschrift. Die Firmenlastschrift hat
nach FinTS 3.0 (Multibankfähige Geschäftsvorfälle) denselben Aufbau wie die Basislastschrift
(HKDME1) und dieselben Parameter (HIDMES1), nur einen eigenen Geschäftsvorfall: HKBME1, die
Bank bestätigt mit HIBME1 und nennt die Parameter in HIBMES1. Die Klassen müssen bekannt sein,
bevor die Bankparameter gelesen werden, deshalb lädt ``fints_weg`` dieses Modul vor dem Client.

Bietet die Bank HKBME nicht an, bleibt der Weg über die Datei im Online-Banking.
"""

from __future__ import annotations

from decimal import Decimal

from django.utils.translation import gettext
from fints.exceptions import FinTSUnsupportedOperation
from fints.fields import DataElementGroupField
from fints.formals import ScheduledBatchDebitParameter1
from fints.segments.base import ParameterSegment
from fints.segments.debit import BatchDebitBase, DebitResponseBase

from .bankweg import BankError


class HKBME1(BatchDebitBase):
    """Einreichung terminierter SEPA-Firmensammellastschrift, Version 1"""


class HIBME1(DebitResponseBase):
    """Einreichung terminierter SEPA-Firmensammellastschrift bestätigen, Version 1"""


class HIBMES1(ParameterSegment):
    """Terminierte SEPA-Firmensammellastschrift einreichen, Parameter, Version 1"""

    parameter = DataElementGroupField(
        type=ScheduledBatchDebitParameter1,
        _d="Parameter terminierte SEPA-Firmensammellastschrift einreichen",
    )


def debit(client, account, xml: str, total: Decimal, descriptor: str):
    """Firmensammellastschrift senden; Antwort wie ``client.sepa_debit``."""
    with client._get_dialog() as dialog:
        try:
            params, hkbme = client._find_highest_supported_command(
                HKBME1, return_parameter_segment=True
            )
        except FinTSUnsupportedOperation as exc:
            raise BankError(
                "unsupported",
                gettext(
                    "Die Bank nimmt Firmenlastschriften (B2B) über diesen Zugang nicht an. "
                    "Bitte die Datei herunterladen und im Online-Banking hochladen."
                ),
            ) from exc
        seg = hkbme(
            account=hkbme._fields["account"].type.from_sepa_account(account),
            sepa_descriptor=descriptor,
            sepa_pain_message=xml.encode(),
        )
        parameter = getattr(params, "parameter", None)
        if total or getattr(parameter, "sum_amount_required", False):
            seg.sum_amount.amount = total
            seg.sum_amount.currency = "EUR"
        return client._send_with_possible_retry(dialog, seg, client._continue_sepa_debit)
