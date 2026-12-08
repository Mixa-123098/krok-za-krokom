import { useSyncExternalStore } from 'react'
import { type Lang, useLang } from '@/shared/i18n'
import { localizeDetail, localizeSituation } from './localized'
import { findSituationDetail, type SituationDetail } from './situationDetail'
import { type Situation, situations as baseSituations } from './situations'

/**
 * Obsah, ktorý sa mení v správe obsahu: úpravy postupov, stav kontroly a správy z podpory.
 * Prototyp nemá server, preto sa všetko ukladá v prehliadači (localStorage).
 */

export type ReviewStatus = 'pending' | 'approved' | 'outdated'
export type Review = { status: ReviewStatus; date: string; note: string }

export type MessageStatus = 'new' | 'done'
export type SupportMessage = { id: string; date: string; email: string; text: string; status: MessageStatus }

type Edit = { detail: SituationDetail; description: string; date: string }

type Content = {
  edits: Record<string, Edit>
  reviews: Record<string, Review>
  messages: SupportMessage[]
}

const storageKey = 'krok-za-krokom-obsah-v2'

export const today = () => new Date().toISOString().slice(0, 10)

/** Východiskový stav: každý postup čaká na overenie odborníkom; nesúlad so zdrojom je označený ako neaktuálny. */
const initialContent: Content = {
  edits: {},
  // Žiadny postup zatiaľ neoveril odborník s oficiálnym znením zákona; poznámky sú z porovnania so zdrojmi 5. 12. 2026.
  reviews: {
    'strata-dokladu-o-pobyte': { status: 'pending', date: '2026-12-05', note: 'Lehota § 111 ods. 1 písm. i), vydanie do 30 dní § 73 ods. 1 písm. c), poplatok 29/54 € podľa položky 24 písm. g) zákona č. 145/1995 (znenie 12/2026). Overiť, či sa doklad doručuje na adresu alebo vyzdvihuje. Adresa v Bratislave: minv.sk uvádza Račianska 62, slovensko.sk Regrútska 4 – overiť telefonicky.' },
    'predlzenie-pobytu': { status: 'pending', date: '2026-12-05', note: 'Doklady podľa § 34 ods. 3 (pri štúdiu sa nedokladá poistenie ani ubytovanie), poplatok 10/39 € podľa položky 24 písm. f), rozhodnutie do 90 dní (§ 33 ods. 8 písm. a)). Overiť polovičný poplatok pri elektronickom podaní (zdroj IOM MIC a EURAXESS, nie zákon).' },
    'lekar-bez-poistenia': { status: 'pending', date: '2026-12-05', note: 'Prepísané pre študenta s komerčným poistením podľa § 3 ods. 3 a § 9h zákona č. 580/2004 a informácií IOM MIC (2025). Lehota súhlasí s § 111 ods. 1 písm. d). Overiť, či zmluvný lekár naozaj neúčtuje nič a ako sa preukazuje cudzinec s dočasným útočiskom. Pre verejné poistenie a bez poistenia má web iné kroky a doklady (src/data/situationQuestions.ts), treba overiť aj tie.' },
    'prerusenie-studia': { status: 'pending', date: '2026-12-05', note: 'Opravené: po prerušení štúdia nemožno podať žiadosť o iný účel na polícii v SR (§ 31 ods. 7 písm. d)), pobyt sa zruší (§ 36 ods. 1 písm. a)). Overiť, či na oznámenie treba termín a aká lehota na vycestovanie platí po zrušení.' },
    'strata-cestovneho-pasu': { status: 'pending', date: '2026-12-05', note: 'Lehoty súhlasia s § 111 ods. 1 písm. g) a i). Overiť, či sa na ohlásenie straty pasu objednáva termín.' },
    'strata-karty-poistenca': { status: 'pending', date: '2026-12-05', note: 'Opravené podľa stránky VšZP. Overiť postup v iných poisťovniach a pri komerčnom poistení.' },
    'poskodenie-dokladu-o-pobyte': { status: 'pending', date: '2026-12-05', note: 'Lehota § 111 ods. 1 písm. i), vydanie do 30 dní § 73 ods. 1 písm. c), poplatok 29/54 € (položka 24 písm. g)). Fotografia sa neprikladá, polícia sníma biometrické údaje (§ 125). Overiť doručenie dokladu.' },
  },
  messages: [
    {
      id: 'ukazka-1',
      date: '2026-12-03',
      email: 'student@example.com',
      text: 'Stratil som kartu, na ktorej je moja fotka a adresa. Neviem, ako sa ten doklad volá.',
      status: 'new',
    },
    {
      id: 'ukazka-2',
      date: '2026-12-02',
      email: 'olena@example.com',
      text: 'Končí mi platnosť pasu. Musím to hlásiť aj na cudzineckej polícii?',
      status: 'new',
    },
  ],
}

function load(): Content {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved) return { ...initialContent, ...(JSON.parse(saved) as Partial<Content>) }
  } catch {
    // Poškodené alebo nedostupné úložisko: pokračujeme s východiskovým obsahom.
  }
  return initialContent
}

let content = load()
const listeners = new Set<() => void>()

function update(next: Content) {
  content = next
  try {
    localStorage.setItem(storageKey, JSON.stringify(content))
  } catch {
    // Bez úložiska zmeny platia len do obnovenia stránky.
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Aktuálny obsah; komponent sa prekreslí pri každej zmene. */
export function useContent() {
  return useSyncExternalStore(subscribe, () => content)
}

/* Čítanie */

/** Situácie v danom jazyku; úpravy zo správy obsahu sú v slovenčine, preklady ich zatiaľ nepreberajú. */
export function getSituations(state: Content = content, lang: Lang = 'sk'): Situation[] {
  return baseSituations.map((situation) => {
    if (lang !== 'sk') return localizeSituation(situation, lang)
    const edit = state.edits[situation.slug]
    return edit ? { ...situation, title: edit.detail.title, description: edit.description } : situation
  })
}

/** Situácie v jazyku webu; komponent sa prekreslí pri zmene obsahu aj jazyka. */
export function useSituations() {
  return getSituations(useContent(), useLang())
}

export function getSituationDetail(slug: string | undefined, state: Content = content, lang: Lang = 'sk'): SituationDetail | undefined {
  if (!slug) return undefined
  const base = findSituationDetail(slug)
  if (lang !== 'sk') return base && localizeDetail(base, lang)
  const edited = state.edits[slug]?.detail
  // Úpravy uložené pred zavedením zdrojov zdroje nemajú: preberú sa z pôvodného postupu.
  return edited ? { ...edited, sources: edited.sources ?? base?.sources } : base
}

/** Stav kontroly postupu (overený, čaká, neaktuálny) s dátumom poslednej kontroly. */
export function useReview(slug: string) {
  return useContent().reviews[slug] as Review | undefined
}

/** Postup v jazyku webu; správa obsahu je vo vnútenej slovenčine, takže upravuje slovenský text. */
export function useSituationDetail(slug: string | undefined) {
  return getSituationDetail(slug, useContent(), useLang())
}

/** Dátum poslednej úpravy v správe obsahu (ak bol postup upravený). */
export function editDate(slug: string, state: Content = content) {
  return state.edits[slug]?.date
}

/* Postupy */

/** Uloží upravený postup; zmenený obsah musí znova skontrolovať kontrolór. */
export function saveSituation(detail: SituationDetail, description: string) {
  update({
    ...content,
    edits: { ...content.edits, [detail.slug]: { detail, description, date: today() } },
    reviews: {
      ...content.reviews,
      [detail.slug]: { status: 'pending', date: today(), note: 'Obsah sa zmenil, treba ho skontrolovať.' },
    },
  })
}

/** Vráti postup do pôvodného znenia z prototypu. */
export function resetSituation(slug: string) {
  const edits = { ...content.edits }
  delete edits[slug]
  update({
    ...content,
    edits,
    reviews: { ...content.reviews, [slug]: initialContent.reviews[slug] },
  })
}

/* Kontrola */

export function setReview(slug: string, status: ReviewStatus, note: string) {
  update({ ...content, reviews: { ...content.reviews, [slug]: { status, date: today(), note } } })
}

/* Správy z podpory */

export function addSupportMessage(email: string, text: string) {
  const message: SupportMessage = { id: Date.now().toString(36), date: today(), email, text, status: 'new' }
  update({ ...content, messages: [message, ...content.messages] })
}

export function setMessageStatus(id: string, status: MessageStatus) {
  update({
    ...content,
    messages: content.messages.map((message) => (message.id === id ? { ...message, status } : message)),
  })
}
