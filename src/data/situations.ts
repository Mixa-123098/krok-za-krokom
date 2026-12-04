export type Situation = {
  title: string
  description: string
  slug: string
  /** Témy, v ktorých sa situácia zobrazuje (prvá je hlavná). */
  themes: string[]
  /** Postup je hotový a má vlastnú stránku. */
  ready?: boolean
  /** Ukáže sa v zozname „Časté situácie“ pod prázdnym vyhľadávaním (SDS prototyp). */
  frequent?: boolean
}

export const situations: Situation[] = [
  {
    title: 'Strata dokladu o pobyte',
    description: 'Stratili ste kartu pobytu alebo vám ju ukradli.',
    slug: 'strata-dokladu-o-pobyte',
    themes: ['strata-dokladov'],
    ready: true,
    frequent: true,
  },
  {
    title: 'Strata cestovného pasu',
    description: 'Stratili ste pas alebo vám ho ukradli.',
    slug: 'strata-cestovneho-pasu',
    themes: ['strata-dokladov'],
  },
  {
    title: 'Strata karty poistenca',
    description: 'Stratili ste kartu zdravotného poistenia.',
    slug: 'strata-karty-poistenca',
    themes: ['strata-dokladov', 'zdravie'],
  },
  {
    title: 'Poškodenie dokladu o pobyte',
    description: 'Doklad je zničený alebo nečitateľný.',
    slug: 'poskodenie-dokladu-o-pobyte',
    themes: ['strata-dokladov', 'pobyt'],
  },
  {
    title: 'Predĺženie pobytu',
    description: 'Čo urobiť pred skončením pobytu.',
    slug: 'predlzenie-pobytu',
    themes: ['pobyt'],
    frequent: true,
  },
  {
    title: 'Prerušenie štúdia',
    description: 'Ako prerušenie ovplyvní váš pobyt.',
    slug: 'prerusenie-studia',
    themes: ['studium', 'pobyt'],
    frequent: true,
  },
]

export const frequentSituations = situations.filter((situation) => situation.frequent)

export function situationPath(situation: Situation) {
  return situation.ready ? `/situacia/${situation.slug}` : `/pripravujeme/${situation.slug}`
}
