import type { Institution, SectionId, SituationDetail } from '@/data/situationDetail'

export type { Institution }

/** Preklad obsahu do jedného jazyka; kľúče sú slugy tém a situácií (tie sa neprekladajú). */
export type ContentTranslation = {
  sectionLabels: Record<SectionId, string>
  bookingSteps: string[]
  themes: Record<string, { name: string; description: string }>
  situations: Record<string, { title: string; description: string; detail: Omit<SituationDetail, 'slug' | 'title' | 'theme'> }>
}
