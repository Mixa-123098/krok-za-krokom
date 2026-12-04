import type { MessageStatus, ReviewStatus } from '@/data/contentStore'
import type { TagTone } from '@/shared/ui'

/** Stav kontroly postupu: text a farba štítka. */
export const reviewLabels: Record<ReviewStatus, { label: string; tone: TagTone }> = {
  pending: { label: 'Čaká na kontrolu', tone: 'warning' },
  outdated: { label: 'Treba aktualizovať', tone: 'error' },
  approved: { label: 'Overené', tone: 'success' },
}

export const messageLabels: Record<MessageStatus, { label: string; tone: TagTone }> = {
  new: { label: 'Nová', tone: 'info' },
  done: { label: 'Vybavená', tone: 'neutral' },
}

/** 2026-12-04 → 4. 12. 2026 */
export function formatDate(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  return `${day}. ${month}. ${year}`
}

/** „1 postup / 2 postupy / 5 postupov“ a podobne. */
export function plural(count: number, one: string, few: string, many: string) {
  if (count === 1) return `${count} ${one}`
  if (count >= 2 && count <= 4) return `${count} ${few}`
  return `${count} ${many}`
}
