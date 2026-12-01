// Einstellungen → Datenübernahme (Export und Import). Vereine des Dachverbands: ClubsPage.tsx
import { PERM, orgApi } from '../../api/orgs.ts'
import { ExportSection } from '../../components/ExportSection.tsx'
import { ImportSection } from '../../components/ImportSection.tsx'
import { useLoad } from '../../components/forms.ts'
import { Alert } from '../../components/ui.tsx'
import { useOrg } from '../../org/OrgContext.tsx'
import { t } from '../../i18n/index.ts'

export function DataTransferPage() {
  const { active, can } = useOrg()
  const isClub = active?.type === 'club'
  const departments = useLoad(
    () => (active && isClub ? orgApi.departmentChoices(active.id) : Promise.resolve([])),
    [active?.id],
  )
  if (!active) return null
  const base = { org: active.id }
  const canImport = isClub && can(PERM.settingsEdit)
  return (
    <>
      {can(PERM.exportFull) ? (
        <ExportSection base={base} departments={isClub ? (departments.data ?? []) : undefined} />
      ) : (
        <Alert kind="info">{t('Für den vollständigen Export fehlt dir die Berechtigung.')}</Alert>
      )}
      {canImport && (
        <ImportSection base={base} target="club" onImported={() => void departments.reload()} />
      )}
    </>
  )
}
