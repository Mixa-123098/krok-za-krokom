import { useSyncExternalStore } from 'react'

/**
 * Svetlý alebo tmavý režim. Bez vlastnej voľby platí nastavenie systému;
 * voľba sa uloží v prehliadači. Pred spustením Reactu režim nastaví skript v index.html, aby stránka nezablikala.
 */
export type Theme = 'light' | 'dark'

const storageKey = 'krok-za-krokom-tema'
const systemDark = window.matchMedia('(prefers-color-scheme: dark)')
const listeners = new Set<() => void>()

function saved(): Theme | null {
  try {
    const value = localStorage.getItem(storageKey)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

let theme: Theme = saved() ?? (systemDark.matches ? 'dark' : 'light')

function apply() {
  document.documentElement.dataset.theme = theme
  listeners.forEach((listener) => listener())
}

// Zmena v systéme sa prejaví, len kým si používateľ nevybral sám.
systemDark.addEventListener('change', (event) => {
  if (saved()) return
  theme = event.matches ? 'dark' : 'light'
  apply()
})

export function setTheme(next: Theme) {
  theme = next
  try {
    localStorage.setItem(storageKey, next)
  } catch {
    // Bez úložiska platí voľba len do obnovenia stránky.
  }
  apply()
}

export function useTheme() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => theme,
  )
}
