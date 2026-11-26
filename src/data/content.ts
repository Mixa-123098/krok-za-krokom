export const searchResults = [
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

export const themes = [
  { name: 'Pobyt', slug: 'pobyt', icon: '⌂' },
  { name: 'Zdravie', slug: 'zdravie', icon: '♡' },
  { name: 'Štúdium', slug: 'studium', icon: '▣' },
  { name: 'Strata dokladov', slug: 'strata-dokladov', icon: '▤' },
]

export const situationSections = [
  { id: 'lehota', label: 'Lehota', icon: '◷' },
  { id: 'postup', label: 'Postup', icon: '☷' },
  { id: 'institucia', label: 'Inštitúcia', icon: '⌖' },
  { id: 'doklady', label: 'Potrebné doklady', icon: '▤' },
  { id: 'objednanie', label: 'Ako si objednám termín', icon: '□' },
  { id: 'kontrola', label: 'Ako skontrolujem termín', icon: '✓' },
]

export const requiredDocuments = [
  'Platný cestovný pas',
  'Vyplnená žiadosť o vydanie dokladu o pobyte',
  'Doklad o zaplatení správneho poplatku',
]
