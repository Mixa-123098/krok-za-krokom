import { useSyncExternalStore } from 'react'
import { links } from './links'
import type { Institution, Source } from './situationDetail'

/**
 * Oddelenia cudzineckej polície – spoločné pre všetky postupy, ktoré sa riešia na polícii.
 * Údaje: minv.sk, Kontakty hraničnej a cudzineckej polície (upravené 7. 8. 2025), overené 5. 12. 2026.
 * Bratislava: slovensko.sk uvádza inú adresu (Regrútska 4); platí zdroj ministerstva, rozpor treba overiť telefonicky.
 */
export type City = 'kosice' | 'bratislava'
export const cities: City[] = ['kosice', 'bratislava']

/** Stránkové hodiny sú podľa ministerstva rovnaké na všetkých oddeleniach. */
const officeHours = [
  'Pondelok, streda, piatok: 7:30 – 15:30',
  'Utorok: 7:30 – 15:00 (víza)',
  'Štvrtok: 7:30 – 14:00 (víza, dočasné útočisko)',
]
const note = 'Ak nehovoríte po slovensky, vezmite si so sebou niekoho, kto vám pomôže.'

export const foreignPoliceOffices: Record<City, Institution> = {
  kosice: {
    name: 'Oddelenie cudzineckej polície PZ Košice',
    shortName: 'Cudzinecká polícia Košice',
    details: [
      { label: 'Adresa', value: ['Trieda SNP 35, 040 01 Košice'] },
      { label: 'Úradné hodiny', value: officeHours },
      { label: 'Telefón', value: ['+421 9619 31208'] },
    ],
    note,
    mapUrl: links.officeMapKosice,
  },
  bratislava: {
    name: 'Oddelenie cudzineckej polície PZ Bratislava',
    shortName: 'Cudzinecká polícia Bratislava',
    details: [
      { label: 'Adresa', value: ['Račianska 62, 812 72 Bratislava'] },
      { label: 'Úradné hodiny', value: officeHours },
      { label: 'Telefón', value: ['+421 961 570 635'] },
    ],
    note,
    mapUrl: links.officeMapBratislava,
  },
}

export const foreignPoliceSource: Source = {
  label: 'Kontakty hraničnej a cudzineckej polície (MV SR)',
  url: links.foreignPoliceContacts,
}

/* Vybrané mesto: pamätá sa v prehliadači, predvolené sú Košice (TUKE). */

const storageKey = 'krok-za-krokom-mesto'
const listeners = new Set<() => void>()

function readCity(): City {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved === 'kosice' || saved === 'bratislava') return saved
  } catch {
    // Bez úložiska platí predvolené mesto.
  }
  return 'kosice'
}

let city = readCity()

export function setCity(next: City) {
  city = next
  try {
    localStorage.setItem(storageKey, next)
  } catch {
    // Bez úložiska platí výber len do obnovenia stránky.
  }
  listeners.forEach((listener) => listener())
}

export function useCity() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => city,
  )
}
