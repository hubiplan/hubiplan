// Kontaktkarte des Vereins in der Übersicht des Mitgliederbereichs.
import type { PortalDetail } from '../../api/portal.ts'
import { useTerms } from '../../org/terms.ts'
import { t } from '../../i18n/index.ts'

export function ClubContact({ club }: { club: PortalDetail['club'] }) {
  const tm = useTerms()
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
    </div>
  )
}
