export type Theme = {
  name: string
  slug: string
  description: string
  /** Názov ikony z knižnice Lucide. */
  icon: 'file-text' | 'calendar' | 'info' | 'book-open'
}

export const themes: Theme[] = [
  { name: 'Strata dokladov', slug: 'strata-dokladov', description: 'Doklad o pobyte, pas, karta poistenca', icon: 'file-text' },
  { name: 'Pobyt', slug: 'pobyt', description: 'Predĺženie, zmena, prerušenie štúdia', icon: 'calendar' },
  { name: 'Zdravie', slug: 'zdravie', description: 'Lekár, poistenie', icon: 'info' },
  { name: 'Štúdium', slug: 'studium', description: 'Prerušenie a ukončenie štúdia', icon: 'book-open' },
]
