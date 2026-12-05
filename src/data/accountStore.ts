import { useSyncExternalStore } from 'react'

/**
 * Účty do správy obsahu. Prototyp nemá server ani databázu:
 * účty sú len v tomto prehliadači (localStorage) a heslo sa ukladá ako odtlačok SHA-256, nie ako text.
 * Nový účet z registrácie čaká, kým ho administrátor potvrdí; dovtedy sa s ním nedá prihlásiť.
 */

export type Role = 'admin' | 'author' | 'reviewer' | 'support'
export type Section = 'postupy' | 'kontrola' | 'spravy' | 'ucty'
/** pending: čaká na potvrdenie administrátorom; blocked: zablokoval ho administrátor. Starší účet bez stavu je aktívny. */
export type AccountStatus = 'pending' | 'active' | 'blocked'
export type Account = { name: string; email: string; role: Role; passwordHash: string; status?: AccountStatus }

export const roleLabels: Record<Role, string> = {
  admin: 'Administrátor',
  author: 'Autor obsahu',
  reviewer: 'Kontrolór správnosti a aktuálnosti',
  support: 'Podpora',
}

/** O tieto úlohy sa dá požiadať pri registrácii; administrátora môže určiť len iný administrátor. */
export const requestableRoles: Role[] = ['author', 'reviewer', 'support']

/** Každá úloha vidí len svoju časť správy obsahu; administrátor vidí všetko. */
const roleSections: Record<Role, Section[]> = {
  admin: ['postupy', 'kontrola', 'spravy', 'ucty'],
  author: ['postupy'],
  reviewer: ['kontrola'],
  support: ['spravy'],
}

export function isActive(account: Account) {
  return (account.status ?? 'active') === 'active'
}

export function isPending(account: Account) {
  return account.status === 'pending'
}

export function canAccess(account: Account | null, section: Section) {
  return account && isActive(account) ? roleSections[account.role].includes(section) : false
}

/** Ukážkové účty pre každú úlohu, aby sa dalo prihlásiť aj bez registrácie; heslo majú rovnaké. */
export const demoPassword = 'krokzakrokom'
const demoHash = 'aa641ad1e32453c31b443b54e0809bb9c2053829b09e54e6b41f0ba77e181a75'
export const demoAccounts: Account[] = [
  { name: 'Ukážkový administrátor', email: 'admin@krokzakrokom.sk', role: 'admin', passwordHash: demoHash },
  { name: 'Ukážkový autor', email: 'autor@krokzakrokom.sk', role: 'author', passwordHash: demoHash },
  { name: 'Ukážkový kontrolór', email: 'kontrolor@krokzakrokom.sk', role: 'reviewer', passwordHash: demoHash },
  { name: 'Ukážková podpora', email: 'podpora@krokzakrokom.sk', role: 'support', passwordHash: demoHash },
]

type State = { accounts: Account[]; signedIn: string | null }

// v2: administrátor môže meniť aj ukážkové účty, preto sa po prvom načítaní berú z úložiska, nie z kódu.
const storageKey = 'krok-za-krokom-ucty-v2'
const oldStorageKey = 'krok-za-krokom-ucty-v1'
const initialState: State = {
  accounts: demoAccounts,
  signedIn: null,
}

function load(): State {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved) return { ...initialState, ...(JSON.parse(saved) as Partial<State>) }
    // Účty zaregistrované v staršej verzii prototypu sa prenesú k ukážkovým účtom.
    const old = localStorage.getItem(oldStorageKey)
    if (old) {
      const { accounts = [], signedIn = null } = JSON.parse(old) as Partial<State>
      const demoEmails = [...demoAccounts.map((account) => account.email), 'redaktor@krokzakrokom.sk']
      const registered = accounts.filter((account) => !demoEmails.includes(account.email))
      return { accounts: [...demoAccounts, ...registered], signedIn }
    }
  } catch {
    // Poškodené alebo nedostupné úložisko: začíname s ukážkovými účtami.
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

/** Prihlásený používateľ alebo null; zablokovaný alebo odstránený účet sa tým hneď odhlási. */
export function useCurrentAccount() {
  const current = useSyncExternalStore(subscribe, () => state)
  const account = current.accounts.find((item) => item.email === current.signedIn)
  return account && isActive(account) ? account : null
}

export function accountExists(email: string) {
  return state.accounts.some((account) => account.email === normalizeEmail(email))
}

/** Všetky účty (pre administrátora). */
export function useAccounts() {
  return useSyncExternalStore(subscribe, () => state).accounts
}

async function addAccount(name: string, email: string, role: Role, password: string, status: AccountStatus) {
  const address = normalizeEmail(email)
  if (accountExists(address)) return false
  const account: Account = { name: name.trim(), email: address, role, passwordHash: await hash(password), status }
  update({ ...state, accounts: [...state.accounts, account] })
  return true
}

/** Žiadosť o účet z registrácie: účet čaká na potvrdenie, nikoho neprihlási. Vráti false, ak e-mail už existuje. */
export function register(name: string, email: string, role: Role, password: string) {
  return addAccount(name, email, role, password, 'pending')
}

/** Účet, ktorý vytvorí administrátor: platí hneď. */
export function createAccount(name: string, email: string, role: Role, password: string) {
  return addAccount(name, email, role, password, 'active')
}

const changeAccount = (email: string, patch: Partial<Account>) =>
  update({ ...state, accounts: state.accounts.map((account) => (account.email === email ? { ...account, ...patch } : account)) })

/** Administrátor potvrdí žiadosť, prípadne s inou úlohou, než o akú človek požiadal. */
export function approveAccount(email: string, role: Role) {
  changeAccount(email, { role, status: 'active' })
}

export type AccountChanges = { name: string; email: string; role: Role; status: AccountStatus; password?: string }

/** Úprava účtu administrátorom. Vráti false, ak nový e-mail už má iný účet. */
export async function updateAccount(email: string, changes: AccountChanges) {
  const address = normalizeEmail(changes.email)
  if (address !== email && accountExists(address)) return false
  const { password, ...rest } = changes
  const patch: Partial<Account> = { ...rest, name: rest.name.trim(), email: address }
  if (password) patch.passwordHash = await hash(password)
  update({
    accounts: state.accounts.map((account) => (account.email === email ? { ...account, ...patch } : account)),
    signedIn: state.signedIn === email ? address : state.signedIn,
  })
  return true
}

/** Zamietnutie žiadosti aj odstránenie účtu. */
export function removeAccount(email: string) {
  update({ ...state, accounts: state.accounts.filter((account) => account.email !== email) })
}

export type SignInResult = 'ok' | 'wrong' | 'pending' | 'blocked'

/** Prihlási, ak e-mail a heslo sedia a administrátor účet už potvrdil. */
export async function signIn(email: string, password: string): Promise<SignInResult> {
  const address = normalizeEmail(email)
  const account = state.accounts.find((item) => item.email === address)
  if (!account || account.passwordHash !== (await hash(password))) return 'wrong'
  if (account.status === 'pending' || account.status === 'blocked') return account.status
  update({ ...state, signedIn: address })
  return 'ok'
}

export function signOut() {
  update({ ...state, signedIn: null })
}
