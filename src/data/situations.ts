export type Situation = {
  title: string
  description: string
  slug: string
  /** Témy, v ktorých sa situácia zobrazuje (prvá je hlavná). */
  themes: string[]
  /** Postup je hotový a má vlastnú stránku. */
  ready?: boolean
}

/** Situácie a ich popisy podľa SDS prototypu; poradie zodpovedá zoznamom v témach. */
export const situations: Situation[] = [
  {
    title: 'Strata dokladu o pobyte',
    description: 'Stratili ste kartu pobytu alebo vám ju ukradli.',
    slug: 'strata-dokladu-o-pobyte',
    themes: ['strata-dokladov'],
    ready: true,
  },
  {
    title: 'Strata cestovného pasu',
    description: 'Stratili ste pas alebo vám ho ukradli.',
    slug: 'strata-cestovneho-pasu',
    themes: ['strata-dokladov'],
    ready: true,
  },
  {
    title: 'Lekár bez poistenia',
    description: 'Potrebujete lekára, ale nemáte poistenie.',
    slug: 'lekar-bez-poistenia',
    themes: ['zdravie'],
    ready: true,
  },
  {
    title: 'Strata karty poistenca',
    description: 'Stratili ste kartu zdravotného poistenia.',
    slug: 'strata-karty-poistenca',
    themes: ['strata-dokladov', 'zdravie'],
    ready: true,
  },
  {
    title: 'Predĺženie pobytu',
    description: 'Platnosť dokladu o pobyte sa končí.',
    slug: 'predlzenie-pobytu',
    themes: ['pobyt'],
    ready: true,
  },
  {
    title: 'Prerušenie štúdia',
    description: 'Prerušili ste štúdium alebo ho končíte.',
    slug: 'prerusenie-studia',
    themes: ['studium', 'pobyt'],
    ready: true,
  },
  {
    title: 'Poškodenie dokladu o pobyte',
    description: 'Doklad je zničený alebo nečitateľný.',
    slug: 'poskodenie-dokladu-o-pobyte',
    themes: ['strata-dokladov', 'pobyt'],
    ready: true,
  },
]

/** „Časté situácie“ pod prázdnym vyhľadávaním na úvode (poradie z SDS prototypu). */
export const frequentSituations = ['strata-dokladu-o-pobyte', 'predlzenie-pobytu', 'lekar-bez-poistenia', 'prerusenie-studia']
  .map((slug) => situations.find((situation) => situation.slug === slug))
  .filter((situation): situation is Situation => Boolean(situation))

export function situationPath(situation: Situation) {
  return situation.ready ? `/situacia/${situation.slug}` : `/pripravujeme/${situation.slug}`
}
