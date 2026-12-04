export type Theme = {
  name: string
  slug: string
  description: string
  /** Názov ikony z knižnice Lucide (ako v SDS prototype). */
  icon: 'house' | 'heart' | 'book' | 'file-text'
}

/** Poradie a ikony tém podľa SDS prototypu. */
export const themes: Theme[] = [
  { name: 'Pobyt', slug: 'pobyt', description: 'Predĺženie, zmena, prerušenie štúdia', icon: 'house' },
  { name: 'Zdravie', slug: 'zdravie', description: 'Lekár, poistenie', icon: 'heart' },
  { name: 'Štúdium', slug: 'studium', description: 'Prerušenie a ukončenie štúdia', icon: 'book' },
  { name: 'Strata dokladov', slug: 'strata-dokladov', description: 'Doklad o pobyte, pas, karta poistenca', icon: 'file-text' },
]
