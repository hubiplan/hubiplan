// Unterpunkte des Arbeitsbereichs einer Untereinheit in der Seitenleiste, wie bei allen
// anderen Bereichen (Menüprüfung 2, N-07; UX-Audit W09).
import { PERM } from '../../api/orgs.ts'
import type { DeptSummary } from '../../api/portal.ts'
import { t } from '../../i18n/index.ts'

export function departmentSections(dept: DeptSummary | null): { to: string; label: string }[] {
  if (!dept) return []
  const can = (p: string) => dept.permissions.includes(p)
  return [
    ...(can(PERM.membersView) || !can(PERM.billingView)
      ? [{ to: '/abteilung', label: t('Mitglieder') }]
      : []),
    ...(can(PERM.membersView) ? [{ to: '/abteilung/entwicklung', label: t('Entwicklung') }] : []),
    ...(can(PERM.billingView)
      ? [
          {
            to: can(PERM.membersView) ? '/abteilung/rechnungen' : '/abteilung',
            label: t('Rechnungen'),
          },
        ]
      : []),
    ...(can(PERM.rolesView) || can(PERM.rolesEdit)
      ? [{ to: '/abteilung/rollen', label: t('Ämter') }]
      : []),
    ...(can(PERM.entriesEdit) ? [{ to: '/abteilung/meldungen', label: t('Meldungen') }] : []),
    ...(can(PERM.exportLists) ? [{ to: '/abteilung/export', label: t('Export') }] : []),
  ]
}
