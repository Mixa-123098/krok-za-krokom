import { createContext, useContext, useSyncExternalStore } from 'react'

/**
 * Jazyk verejného webu: slovenčina, angličtina, ukrajinčina.
 * Voľba sa uloží v prehliadači; správa obsahu je vždy po slovensky (ForceLang v AdminApp).
 */
export type Lang = 'sk' | 'en' | 'uk'

export const languages: { value: Lang; label: string; name: string }[] = [
  { value: 'sk', label: 'SK', name: 'Slovenčina' },
  { value: 'en', label: 'EN', name: 'English' },
  { value: 'uk', label: 'UA', name: 'Українська' },
]

const storageKey = 'krok-za-krokom-jazyk'
const listeners = new Set<() => void>()

function initial(): Lang {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved === 'sk' || saved === 'en' || saved === 'uk') return saved
  } catch {
    // Bez úložiska začíname po slovensky.
  }
  return 'sk'
}

let lang: Lang = initial()

export function setLang(next: Lang) {
  lang = next
  try {
    localStorage.setItem(storageKey, next)
  } catch {
    // Bez úložiska platí voľba len do obnovenia stránky.
  }
  listeners.forEach((listener) => listener())
}

function useStoredLang() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => lang,
  )
}

/** Jazyk vnútený časťou aplikácie (správa obsahu je po slovensky). */
export const ForcedLang = createContext<Lang | null>(null)

/** Aktuálny jazyk; vo vnútri ForcedLang ten vnútený. */
export function useLang(): Lang {
  const stored = useStoredLang()
  return useContext(ForcedLang) ?? stored
}

/** Texty jednej časti aplikácie vo všetkých jazykoch; typ zaručí, že preklad nič nevynechá. */
export function defineTexts<T>(texts: { sk: T; en: NoInfer<T>; uk: NoInfer<T> }) {
  return texts
}

/** Texty v aktuálnom jazyku. */
export function useTexts<T>(texts: Record<Lang, T>): T {
  return texts[useLang()]
}
