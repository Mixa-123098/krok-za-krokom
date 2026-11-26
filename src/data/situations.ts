export type Situation = {
  title: string
  description: string
  slug: string
  /** Postup je hotový a má vlastnú stránku. */
  ready?: boolean
}

export const situations: Situation[] = [
  {
    title: 'Strata dokladu o pobyte',
    description: 'Stratili ste kartu pobytu alebo vám ju ukradli.',
    ready: true,
    slug: 'strata-dokladu-o-pobyte',
  },
  {
    title: 'Strata cestovného pasu',
    description: 'Stratili ste pas alebo vám ho ukradli.',
    ready: false,
    slug: 'strata-cestovneho-pasu',
  },
  {
    title: 'Strata karty poistenca',
    description: 'Stratili ste kartu zdravotného poistenia.',
    ready: false,
    slug: 'strata-karty-poistenca',
  },
  {
    title: 'Poškodenie dokladu o pobyte',
    description: 'Doklad je zničený alebo nečitateľný.',
    ready: false,
    slug: 'poskodenie-dokladu-o-pobyte',
  },
]
