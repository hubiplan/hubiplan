// Name der Seite für Seitenkopf und Browser-Reiter ohne Oberfläche (Layout ruft ihn nur auf;
// geprüft in test/Seitentitel.test.ts).
import { ACCOUNT_PATH, accountSectionLabel } from '../pages/settings/accountNav.ts'
import { t } from '../i18n/index.ts'
import { trailTitle, type TrailItem } from './navTrail.ts'

// Seiten außerhalb der Bereiche in der Seitenleiste
export const OTHER_PAGES: Record<string, string> = {
  '/mein-konto': t('Mein Konto'),
  '/hilfe': t('Hilfe'),
  '/hilfe/anleitungen': t('{label} · {modLabel}', {
    label: t('Anleitungen'),
    modLabel: t('Hilfe'),
  }),
  '/hilfe/seiten': t('{label} · {modLabel}', { label: t('Seiten'), modLabel: t('Hilfe') }),
  '/hilfe/begriffe': t('{label} · {modLabel}', { label: t('Begriffe'), modLabel: t('Hilfe') }),
  '/hilfe/neuigkeiten': t('{label} · {modLabel}', {
    label: t('Neuigkeiten'),
    modLabel: t('Hilfe'),
  }),
  '/briefvorlage': t('Briefvorlage'),
}

/** In einem Bereich der Seitenleiste der Pfad dorthin (``trail``), sonst: Unterseite von „Mein
 * Konto“, Übersicht eines Bereichs oder eine der übrigen Seiten; unbekannt null. */
export function pageTitle(
  pathname: string,
  trail: TrailItem[] | null,
  overview: { overview: boolean; areaLabel: string | null },
): string | null {
  if (trail) return trailTitle(trail)
  const section = accountSectionLabel(pathname)
  if (section && pathname !== ACCOUNT_PATH) return t('{section} · Mein Konto', { section })
  if (overview.overview) return overview.areaLabel
  return OTHER_PAGES[pathname] ?? null
}
