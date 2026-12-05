import type { Lang } from '@/shared/i18n'
import { type City, foreignPoliceOffices } from './foreignPolice'
import { bookingSteps, type SectionId, sectionLabels, type SituationDetail } from './situationDetail'
import type { Situation } from './situations'
import { type Theme, themes } from './themes'
import { en } from './translations/en'
import { uk } from './translations/uk'
import type { ContentTranslation } from './translations/types'

/**
 * Obsah v jazyku webu. Slovenčina je pôvodný obsah (aj s úpravami zo správy obsahu),
 * angličtina a ukrajinčina sú preklady; čo v preklade chýba, zostane po slovensky.
 */
const translations: Record<Exclude<Lang, 'sk'>, ContentTranslation> = { en, uk }

export function getThemes(lang: Lang): Theme[] {
  if (lang === 'sk') return themes
  return themes.map((theme) => ({ ...theme, ...translations[lang].themes[theme.slug] }))
}

export function localizeSituation(situation: Situation, lang: Lang): Situation {
  if (lang === 'sk') return situation
  const translated = translations[lang].situations[situation.slug]
  return translated ? { ...situation, title: translated.title, description: translated.description } : situation
}

export function localizeDetail(detail: SituationDetail, lang: Lang): SituationDetail {
  if (lang === 'sk') return detail
  const translated = translations[lang].situations[detail.slug]
  if (!translated) return detail
  const theme = getThemes(lang).find((item) => item.slug === detail.theme.slug)
  return {
    ...translated.detail,
    slug: detail.slug,
    title: translated.title,
    // Zdroje sú slovenské paragrafy a stránky úradov, rovnaké vo všetkých jazykoch.
    sources: detail.sources,
    theme: { slug: detail.theme.slug, name: theme?.name ?? detail.theme.name },
  }
}

/** Sekcie stránky situácie v poradí; bez cudzineckej polície chýba objednanie a kontrola termínu. */
export function sectionsOf(detail: SituationDetail, lang: Lang) {
  const labels = lang === 'sk' ? sectionLabels : translations[lang].sectionLabels
  const ids: SectionId[] = ['lehota', 'postup', 'institucia', 'doklady']
  if (detail.appointment) ids.push('objednanie', 'kontrola')
  return ids.map((id) => ({ id, label: labels[id] }))
}

/** Kroky objednania termínu (rovnaké pre všetky situácie na cudzineckej polícii). */
export function bookingStepsFor(lang: Lang) {
  return lang === 'sk' ? bookingSteps : translations[lang].bookingSteps
}

/** Oddelenie cudzineckej polície vo vybranom meste a jazyku. */
export function foreignPoliceFor(city: City, lang: Lang) {
  return lang === 'sk' ? foreignPoliceOffices[city] : translations[lang].foreignPolice[city]
}
