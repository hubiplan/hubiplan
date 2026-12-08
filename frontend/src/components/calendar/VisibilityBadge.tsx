import { t } from '../../i18n/index.ts'

export function VisibilityBadge({ visibility }: { visibility: string }) {
  if (visibility === 'members') return null
  return (
    <span className={`badge badge-${visibility}`}>
      {visibility === 'public'
        ? t('nach außen öffentlich')
        : visibility === 'team'
          ? t('nur Mannschaft')
          : t('nur Vorstand')}
    </span>
  )
}
