import { getSituations } from '@/data/contentStore'
import type { Situation } from '@/data/situations'
import type { Lang } from '@/shared/i18n'

const normalize = (text: string) =>
  text
    .toLocaleLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

// Písmená aj cyrilika (ukrajinčina); slová kratšie ako 3 znaky sa ignorujú.
const words = (text: string) =>
  normalize(text)
    .split(/[^\p{L}\p{N}]+/u)
    .filter((word) => word.length > 2)

/**
 * Jednoduché vyhľadávanie v názvoch situácií.
 * Situácia sa zobrazí, ak sa s jej názvom zhoduje aspoň jedno slovo dopytu;
 * pri návrhoch počas písania stačí začiatok slova.
 * Hľadá sa v názve v jazyku webu aj v slovenskom názve (slovenské slová z úradov fungujú vždy).
 */
export function searchSituations(query: string, { prefix = false, lang = 'sk' as Lang } = {}): Situation[] {
  const queryWords = words(query)
  if (!queryWords.length) return []

  const matches = (titleWord: string, queryWord: string) =>
    prefix ? titleWord.startsWith(queryWord) : titleWord === queryWord

  const slovak = getSituations()
  return getSituations(undefined, lang)
    .map((situation, index) => {
      const titleWords = [...words(situation.title), ...(lang === 'sk' ? [] : words(slovak[index].title))]
      const score = queryWords.filter((queryWord) => titleWords.some((titleWord) => matches(titleWord, queryWord))).length
      return { situation, score }
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ situation }) => situation)
}

/**
 * Rozdelí názov na časti a označí začiatky slov, ktoré sa zhodujú s dopytom
 * (rovnako ako návrhy: bez ohľadu na veľké písmená a diakritiku).
 */
export function matchParts(title: string, query: string) {
  const queryWords = words(query)
  return title
    .split(/([^\p{L}\p{N}]+)/u)
    .filter(Boolean)
    .flatMap((part) => {
      const length = Math.max(0, ...queryWords.filter((word) => normalize(part).startsWith(word)).map((word) => word.length))
      return length
        ? [
            { text: part.slice(0, length), match: true },
            { text: part.slice(length), match: false },
          ]
        : [{ text: part, match: false }]
    })
    .filter((part) => part.text)
}
