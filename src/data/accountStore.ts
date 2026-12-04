import { useSyncExternalStore } from 'react'

/**
 * Účty do správy obsahu. Prototyp nemá server ani databázu:
 * účty sú len v tomto prehliadači (localStorage) a heslo sa ukladá ako odtlačok SHA-256, nie ako text.
 */

export type Role = 'author' | 'reviewer' | 'support'
export type Account = { name: string; email: string; role: Role; passwordHash: string }

export const roleLabels: Record<Role, string> = {
  author: 'Autor obsahu',
  reviewer: 'Kontrolór správnosti a aktuálnosti',
  support: 'Podpora',
}

/** Ukážkový účet, aby sa dalo prihlásiť aj bez registrácie (heslo: krokzakrokom). */
export const demoAccount = { email: 'redaktor@krokzakrokom.sk', password: 'krokzakrokom' }
const demoHash = 'aa641ad1e32453c31b443b54e0809bb9c2053829b09e54e6b41f0ba77e181a75'

type State = { accounts: Account[]; signedIn: string | null }

const storageKey = 'krok-za-krokom-ucty-v1'
const initialState: State = {
  accounts: [{ name: 'Ukážkový redaktor', email: demoAccount.email, role: 'author', passwordHash: demoHash }],
  signedIn: null,
}

function load(): State {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved) return { ...initialState, ...(JSON.parse(saved) as Partial<State>) }
  } catch {
    // Poškodené alebo nedostupné úložisko: začíname s ukážkovým účtom.
  }
  return initialState
}

let state = load()
const listeners = new Set<() => void>()

function update(next: State) {
  state = next
  try {
    localStorage.setItem(storageKey, JSON.stringify(state))
  } catch {
    // Bez úložiska prihlásenie platí len do obnovenia stránky.
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

async function hash(password: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(password))
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

const normalizeEmail = (email: string) => email.trim().toLowerCase()

/** Prihlásený používateľ alebo null. */
export function useCurrentAccount() {
  const current = useSyncExternalStore(subscribe, () => state)
  return current.accounts.find((account) => account.email === current.signedIn) ?? null
}

export function accountExists(email: string) {
  return state.accounts.some((account) => account.email === normalizeEmail(email))
}

/** Vytvorí účet a rovno prihlási. Vráti false, ak účet s týmto e-mailom už existuje. */
export async function register(name: string, email: string, role: Role, password: string) {
  const address = normalizeEmail(email)
  if (accountExists(address)) return false
  const account: Account = { name: name.trim(), email: address, role, passwordHash: await hash(password) }
  update({ accounts: [...state.accounts, account], signedIn: address })
  return true
}

/** Prihlási, ak e-mail a heslo sedia. */
export async function signIn(email: string, password: string) {
  const address = normalizeEmail(email)
  const account = state.accounts.find((item) => item.email === address)
  if (!account || account.passwordHash !== (await hash(password))) return false
  update({ ...state, signedIn: address })
  return true
}

export function signOut() {
  update({ ...state, signedIn: null })
}
