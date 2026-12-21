// Kontaktkarte des Vereins in der Übersicht des Mitgliederbereichs.
import { useState } from 'react'
import { saveBlob } from '../../api/client.ts'
import { portalApi } from '../../api/portal.ts'
import type { PortalDetail } from '../../api/portal.ts'
import { errorMessage } from '../../components/forms.ts'
import { Alert } from '../../components/ui.tsx'
import { vcardName } from '../../components/vcard.ts'
import { useTerms } from '../../org/terms.ts'
import { t } from '../../i18n/index.ts'

export function ClubContact({ club, accessId }: { club: PortalDetail['club']; accessId: number }) {
  const tm = useTerms()
  const [error, setError] = useState('')
  const reachable = Boolean(club.email || club.phone || club.street)
  return (
    <div className="card card-wide">
      <h2>
        {t('Kontakt')} {tm.e_zum}
      </h2>
      <p>
        {club.name}
        <br />
        {club.address_extra && (
          <>
            {club.address_extra}
            <br />
          </>
        )}
        {club.street && (
          <>
            {club.street}
            <br />
          </>
        )}
        {club.postal_code} {club.city}
      </p>
      {club.email && (
        <p>
          <a href={`mailto:${club.email}`}>{club.email}</a>
        </p>
      )}
      {club.phone && <p>{club.phone}</p>}
      {club.website && (
        <p>
          <a href={club.website} target="_blank" rel="noreferrer">
            {club.website}
          </a>
        </p>
      )}
      {error && <Alert kind="error">{error}</Alert>}
      {reachable && (
        <div className="button-row">
          <button
            type="button"
            className="button button-ghost"
            onClick={() => {
              setError('')
              portalApi
                .clubVcard(accessId)
                .then((blob) => saveBlob(blob, vcardName(club.name)))
                .catch((err: unknown) => setError(errorMessage(err)))
            }}
          >
            {t('Kontakt speichern')}
          </button>
        </div>
      )}
    </div>
  )
}
