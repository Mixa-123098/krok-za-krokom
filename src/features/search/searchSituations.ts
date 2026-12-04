import { getSituations } from '@/data/contentStore'
import type { Situation } from '@/data/situations'

const normalize = (text: string) =>
  text
    .toLocaleLowerCase('sk')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

const words = (text: string) => normalize(text).split(/[^a-z0-9]+/).filter((word) => word.length > 2)

/**
 * Jednoduché vyhľadávanie v názvoch situácií.
 * Situácia sa zobrazí, ak sa s jej názvom zhoduje aspoň jedno slovo dopytu;
 * pri návrhoch počas písania stačí začiatok slova.
 */
export function searchSituations(query: string, { prefix = false } = {}): Situation[] {
  const queryWords = words(query)
  if (!queryWords.length) return []

  const matches = (titleWord: string, queryWord: string) =>
    prefix ? titleWord.startsWith(queryWord) : titleWord === queryWord

  return getSituations()
    .map((situation) => {
      const titleWords = words(situation.title)
      const score = queryWords.filter((queryWord) => titleWords.some((titleWord) => matches(titleWord, queryWord))).length
      return { situation, score }
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ situation }) => situation)
}

/** „Našli sme 1 situáciu / 2 situácie / 5 situácií.“ */
export function resultCountText(count: number) {
  if (count === 1) return 'Našli sme 1 situáciu.'
  if (count >= 2 && count <= 4) return `Našli sme ${count} situácie.`
  return `Našli sme ${count} situácií.`
}
