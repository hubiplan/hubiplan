import { t } from '../../i18n/index.ts'

/** 0 = Montag … 6 = Sonntag */
export function weekdayLabel(day: number) {
  return [
    t('Montag'),
    t('Dienstag'),
    t('Mittwoch'),
    t('Donnerstag'),
    t('Freitag'),
    t('Samstag'),
    t('Sonntag'),
  ][day]
}
