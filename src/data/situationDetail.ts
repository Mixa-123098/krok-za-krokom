import { links } from './links'

export type SectionId = 'lehota' | 'postup' | 'institucia' | 'doklady' | 'objednanie' | 'kontrola'

export const situationSections: { id: SectionId; label: string }[] = [
  { id: 'lehota', label: 'Lehota' },
  { id: 'postup', label: 'Postup' },
  { id: 'institucia', label: 'Inštitúcia' },
  { id: 'doklady', label: 'Potrebné doklady' },
  { id: 'objednanie', label: 'Ako si objednám termín' },
  { id: 'kontrola', label: 'Ako skontrolujem termín' },
]

export type Urgency = 'high' | 'medium' | 'low'

export const residencePermitLoss = {
  title: 'Strata dokladu o pobyte',
  theme: { name: 'Strata dokladov', slug: 'strata-dokladov' },
  deadline: {
    urgency: 'medium' as Urgency,
    title: 'Máte 5 pracovných dní',
    text: 'na ohlásenie straty a žiadosť o nový doklad o pobyte',
  },
  steps: [
    { title: 'Objednajte si termín', text: 'Na oddelení cudzineckej polície si objednajte termín cez objednávací systém.' },
    { title: 'Pripravte si potrebné doklady', text: 'Zoznam nájdete v časti Potrebné doklady.' },
    { title: 'Ohláste stratu a podajte žiadosť', text: 'Na oddelení ohláste stratu dokladu a podajte žiadosť o nový doklad o pobyte.' },
    { title: 'Vyzdvihnite si nový doklad', text: 'Keď bude nový doklad hotový, vyzdvihnete si ho na oddelení.' },
  ],
  institution: {
    name: 'Oddelenie cudzineckej polície PZ Bratislava',
    details: [
      { label: 'Adresa', value: ['Račianska 62, 812 72 Bratislava'] },
      {
        label: 'Otváracie hodiny',
        value: [
          'Pondelok, streda, piatok: 7:30 – 15:30',
          'Utorok: 7:30 – 15:00 (víza)',
          'Štvrtok: 7:30 – 14:00 (víza, dočasné útočisko)',
        ],
      },
      { label: 'Telefón', value: ['+421 9610 36999'] },
      { label: 'Jazyk', value: ['Slovenčina, angličtina'] },
    ],
    note: 'Ak nehovoríte týmito jazykmi, vezmite si so sebou niekoho, kto nimi hovorí.',
    mapUrl: links.officeMap,
  },
  documents: [
    'Platný cestovný pas',
    'Vyplnená žiadosť o vydanie dokladu o pobyte',
    'Doklad o zaplatení správneho poplatku',
  ],
  booking: {
    text: 'V objednávacom systéme ministerstva vnútra vyberte pracovisko cudzineckej polície a voľný termín.',
    url: links.bookingSystem,
  },
  check: 'Po objednaní vám príde potvrdenie e-mailom. Nájdete v ňom dátum, čas a miesto návštevy.',
}
