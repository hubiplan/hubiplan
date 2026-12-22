// „Meine Leitung“: Trainings, Kurse und Dienste, die das Konto selbst leitet. `base` kommt vom
// Server (`/api/leading/<Beschäftigung>/` oder `/api/portal/<Zugang>/`).
import { api } from './client.ts'
import type { MyDuty } from './helpers.ts'
import type { CourseList } from './registrations.ts'
import type { LedTrainings } from './training.ts'

export interface LedCourseRow {
  event: number
  title: string
  location: string
  next_day: string | null
  days: number
}

export const leadingApi = {
  /** Anfang der Trainingsadressen (Anwesenheit, Einchecken) */
  trainingBase: (base: string) => `${base}training/manage/`,
  trainings: (base: string) => api.get<LedTrainings>(`${base}training/manage/`),
  courses: (base: string) => api.get<{ courses: LedCourseRow[] }>(`${base}courses/`),
  course: (base: string, event: number) =>
    api.get<CourseList & LedCourseRow>(`${base}courses/${event}/`),
  setCourseDay: (base: string, event: number, day: string, present: number[]) =>
    api.put<CourseList & LedCourseRow>(`${base}courses/${event}/`, { day, present }),
  duties: (base: string) => api.get<{ mine: MyDuty[] }>(`${base}helpers/`),
}
