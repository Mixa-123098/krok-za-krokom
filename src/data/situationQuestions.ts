import type { Lang } from '@/shared/i18n'
import { localizeDetail } from './localized'
import { findSituationDetail, type Institution, type SituationDetail } from './situationDetail'

/** Možnosti otázok pred postupom; hodnoty sú aj v adrese (napr. ?pobyt=studium). */
export const answerOptions = {
  pobyt: ['studium', 'utocisko', 'trvaly', 'iny'],
  poistenie: ['verejne', 'komercne', 'ziadne'],
} as const

export type QuestionId = keyof typeof answerOptions
export type Answers = { [Id in QuestionId]?: (typeof answerOptions)[Id][number] }

/**
 * Otázka, od ktorej postup závisí. Pri predĺžení pobytu na štúdium sa poistenie nedokladá
 * (§ 34 ods. 3 zákona č. 404/2011 Z. z.), preto sa naň nepýtame.
 */
const questionBySlug: Record<string, QuestionId> = {
  'predlzenie-pobytu': 'pobyt',
  'lekar-bez-poistenia': 'poistenie',
}

export function questionFor(slug: string): QuestionId | undefined {
  return questionBySlug[slug]
}

/** Odpovede z adresy; neznáma hodnota sa berie ako nezodpovedaná otázka. */
export function readAnswers(params: URLSearchParams): Answers {
  return {
    pobyt: answerOptions.pobyt.find((option) => option === params.get('pobyt')),
    poistenie: answerOptions.poistenie.find((option) => option === params.get('poistenie')),
  }
}

/** Postup predĺženia je overený len pre štúdium; pri inom pobyte platia iné doklady a lehoty. */
export function isOtherResidence(slug: string, answers: Answers) {
  return slug === 'predlzenie-pobytu' && answers.pobyt !== undefined && answers.pobyt !== 'studium'
}

type DoctorTexts = {
  showCard: SituationDetail['steps'][number]
  publicDocument: string
  askPrice: SituationDetail['steps'][number]
  getInsurance: SituationDetail['steps'][number]
  money: string
  newInsurer: Pick<Institution, 'name' | 'details'>
}

/**
 * Lekár bez verejného poistenia: texty pre iné odpovede ako komerčné poistenie (to je základné znenie).
 * Zdroje: zákon č. 404/2011 Z. z. § 111 ods. 1 písm. d), zákon č. 580/2004 Z. z. § 3 ods. 3, IOM MIC (2025).
 */
const doctorTexts: Record<Lang, DoctorTexts> = {
  sk: {
    showCard: { title: 'Ukážte lekárovi kartu poistenca', text: 'Pri verejnom poistení to stačí.' },
    publicDocument: 'Karta poistenca',
    askPrice: { title: 'Opýtajte sa na cenu vopred', text: 'Bez poistenia platíte ošetrenie celé sami.' },
    getInsurance: {
      title: 'Uzavrite si zdravotné poistenie',
      text: 'Musíte ho mať do 3 pracovných dní od prevzatia dokladu o pobyte. Polícii ho neposielate, ale pri kontrole sa ním musíte preukázať.',
    },
    money: 'Peniaze alebo platobná karta',
    newInsurer: {
      name: 'Poisťovňa, v ktorej si uzavriete poistenie',
      details: [
        { label: 'Ak máte nárok na verejné poistenie', value: ['Všeobecná zdravotná poisťovňa, Dôvera alebo Union'] },
        { label: 'Ak nárok nemáte', value: ['Komerčná poisťovňa, ktorú si vyberiete'] },
      ],
    },
  },
  en: {
    showCard: { title: 'Show the doctor your insurance card', text: 'With public insurance, that is enough.' },
    publicDocument: 'Insurance card',
    askPrice: { title: 'Ask about the price in advance', text: 'Without insurance you pay the full cost of treatment yourself.' },
    getInsurance: {
      title: 'Get health insurance',
      text: 'You must have it within 3 working days of receiving your residence permit. You do not send it to the police, but you must be able to prove it if they check.',
    },
    money: 'Cash or a payment card',
    newInsurer: {
      name: 'The insurance company you choose',
      details: [
        { label: 'If you are entitled to public insurance', value: ['Všeobecná zdravotná poisťovňa, Dôvera or Union'] },
        { label: 'If you are not', value: ['A commercial insurance company of your choice'] },
      ],
    },
  },
  uk: {
    showCard: { title: 'Покажіть лікарю картку застрахованої особи', text: 'Якщо маєте державне страхування, цього достатньо.' },
    publicDocument: 'Картка застрахованої особи',
    askPrice: { title: 'Запитайте про ціну заздалегідь', text: 'Без страхування ви оплачуєте лікування повністю самі.' },
    getInsurance: {
      title: 'Оформіть медичне страхування',
      text: 'Його потрібно мати протягом 3 робочих днів після отримання посвідки на проживання. Поліції його надсилати не треба, але під час перевірки ви маєте його підтвердити.',
    },
    money: 'Готівка або платіжна картка',
    newInsurer: {
      name: 'Страхова компанія, у якій ви оформите страхування',
      details: [
        { label: 'Якщо маєте право на державне страхування', value: ['Všeobecná zdravotná poisťovňa, Dôvera або Union'] },
        { label: 'Якщо не маєте', value: ['Комерційна страхова компанія на ваш вибір'] },
      ],
    },
  },
}

/**
 * Postup podľa odpovedí. Základné znenie (aj s úpravami zo správy obsahu) platí pre štúdium a komerčné poistenie;
 * spoločné kroky, doklady a inštitúcie sa berú z neho, aby boli na jednom mieste.
 */
export function applyAnswers(detail: SituationDetail, answers: Answers, lang: Lang): SituationDetail {
  const base = findSituationDetail(detail.slug)
  if (detail.slug !== 'lekar-bez-poistenia' || !base) return detail
  const texts = doctorTexts[lang]
  const original = localizeDetail(base, lang)
  const [emergency, checkPublicInsurance] = original.steps
  const passport = original.documents[1]

  if (answers.poistenie === 'verejne') {
    const lostCard = findSituationDetail('strata-karty-poistenca')
    return {
      ...detail,
      steps: [emergency, texts.showCard],
      documents: [texts.publicDocument, passport],
      // Poznámka o dočasnom útočisku zostáva z pôvodnej inštitúcie: verejné poistenie je pri ňom obmedzené.
      institution: { ...(lostCard ? localizeDetail(lostCard, lang).institution : detail.institution), note: original.institution.note },
    }
  }
  if (answers.poistenie === 'ziadne') {
    return {
      ...detail,
      steps: [emergency, texts.askPrice, checkPublicInsurance, texts.getInsurance],
      documents: [passport, texts.money],
      institution: { ...texts.newInsurer, note: original.institution.note },
    }
  }
  // Komerčné poistenie: kto si ho vybral, už nemusí zisťovať, či je verejne poistený (je to v pomoci pri otázke).
  return { ...detail, steps: detail.steps.filter((step) => step.title !== checkPublicInsurance.title) }
}
