import { links } from './links'

export type SectionId = 'lehota' | 'postup' | 'institucia' | 'doklady' | 'objednanie' | 'kontrola'

/** Názvy sekcií postupu podľa SDS prototypu. */
export const sectionLabels: Record<SectionId, string> = {
  lehota: 'Lehota',
  postup: 'Postup',
  institucia: 'Inštitúcia',
  doklady: 'Potrebné doklady',
  objednanie: 'Ako si objednám termín?',
  kontrola: 'Ako skontrolujem termín?',
}

export type Urgency = 'high' | 'medium' | 'low'

type Institution = {
  name: string
  details: { label: string; value: string[] }[]
  note: string
  mapUrl?: string
}

export type SituationDetail = {
  slug: string
  title: string
  theme: { name: string; slug: string }
  /** Lehota: farba podľa naliehavosti (vysoká červená, stredná oranžová, nízka modrá). */
  deadline: { urgency: Urgency; title: string; text: string }
  steps: { title: string; text: string }[]
  institution: Institution
  documents: string[]
  /** Odkaz na tlačivo žiadosti pri potrebných dokladoch (ak existuje). */
  applicationForm?: string
  /** Situácia sa rieši na cudzineckej polícii: má sekcie Ako si objednám termín a Ako skontrolujem termín. */
  appointment: boolean
}

/** Oddelenie cudzineckej polície – spoločné pre situácie okolo pobytu. */
const foreignPoliceBratislava: Institution = {
  name: 'Oddelenie cudzineckej polície PZ Bratislava',
  details: [
    { label: 'Adresa', value: ['Račianska 62, 812 72 Bratislava'] },
    {
      label: 'Úradné hodiny',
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
}

const bookAppointment = {
  title: 'Objednajte si termín',
  text: 'Na oddelení cudzineckej polície si objednajte termín cez objednávací systém.',
}
const prepareDocuments = { title: 'Pripravte si potrebné doklady', text: 'Zoznam nájdete v časti Potrebné doklady.' }
const waitForDecision = { title: 'Počkajte na rozhodnutie', text: 'Polícia rozhodne do 30 dní od podania úplnej žiadosti.' }

/** Kroky objednania termínu (rovnaké pre všetky situácie na cudzineckej polícii). */
export const bookingSteps = ['Otvorte objednávací systém', 'Vyberte oddelenie', 'Vyberte dátum a čas', 'Stlačte tlačidlo Objednať termín']

/** Obsah postupov podľa SDS prototypu. */
export const situationDetails: SituationDetail[] = [
  {
    slug: 'strata-dokladu-o-pobyte',
    title: 'Strata dokladu o pobyte',
    theme: { name: 'Strata dokladov', slug: 'strata-dokladov' },
    deadline: {
      urgency: 'medium',
      title: 'Máte 5 pracovných dní',
      text: 'na ohlásenie straty a žiadosť o nový doklad o pobyte',
    },
    steps: [
      bookAppointment,
      prepareDocuments,
      { title: 'Ohláste stratu a podajte žiadosť', text: 'Na oddelení ohláste stratu dokladu a podajte žiadosť o nový doklad o pobyte.' },
      { title: 'Vyzdvihnite si nový doklad', text: 'Keď bude nový doklad hotový, vyzdvihnete si ho na oddelení.' },
    ],
    institution: foreignPoliceBratislava,
    documents: ['Platný cestovný pas', 'Vyplnená žiadosť o vydanie dokladu o pobyte', 'Doklad o zaplatení správneho poplatku'],
    applicationForm: links.applicationForm,
    appointment: true,
  },
  {
    slug: 'predlzenie-pobytu',
    title: 'Predĺženie pobytu',
    theme: { name: 'Pobyt', slug: 'pobyt' },
    deadline: {
      urgency: 'low',
      title: 'Podajte žiadosť najneskôr v posledný deň platnosti dokladu o pobyte',
      text: 'na predĺženie pobytu',
    },
    steps: [
      bookAppointment,
      prepareDocuments,
      { title: 'Podajte žiadosť o predĺženie pobytu', text: 'Na oddelení cudzineckej polície podajte žiadosť a zaplaťte správny poplatok.' },
      waitForDecision,
    ],
    institution: foreignPoliceBratislava,
    documents: ['Platný cestovný pas', 'Potvrdenie školy o pokračovaní v štúdiu', 'Potvrdenie o verejnom zdravotnom poistení'],
    appointment: true,
  },
  {
    slug: 'lekar-bez-poistenia',
    title: 'Lekár bez poistenia',
    theme: { name: 'Zdravie', slug: 'zdravie' },
    deadline: {
      urgency: 'high',
      title: 'Poistenie musíte mať do 3 pracovných dní',
      text: 'od prevzatia dokladu o pobyte',
    },
    steps: [
      { title: 'Vezmite si kartu poistenca', text: 'Lekár podľa nej overí vaše poistenie.' },
      { title: 'Povedzte, že ste verejne poistený', text: 'Pri registrácii uveďte poisťovňu.' },
      { title: 'Zaplaťte len doplatky', text: 'Ošetrenie hradí poisťovňa, vy platíte len doplatky, napríklad za lieky.' },
      { title: 'Uschovajte si doklady', text: 'Doklady o doplatkoch si ponechajte.' },
    ],
    institution: {
      name: 'Zdravotná poisťovňa',
      details: [
        { label: 'Adresa', value: ['Adresu nájdete na karte poistenca alebo v zmluve.'] },
        { label: 'Úradné hodiny', value: ['Podľa vašej poisťovne'] },
        { label: 'Telefón', value: ['Číslo nájdete na karte poistenca alebo v zmluve.'] },
        { label: 'Jazyk', value: ['Podľa vašej poisťovne'] },
      ],
      note: 'Ak nehovoríte po slovensky, vezmite si so sebou niekoho, kto vám pomôže.',
    },
    documents: ['Platný cestovný pas', 'Zmluva o poistení', 'Doklad o zaplatení poistného'],
    appointment: false,
  },
  {
    slug: 'prerusenie-studia',
    title: 'Prerušenie štúdia',
    theme: { name: 'Štúdium', slug: 'studium' },
    deadline: {
      urgency: 'low',
      title: 'Podajte žiadosť najneskôr v posledný deň platnosti dokladu o pobyte',
      text: 'ak chcete na Slovensku zostať z iného dôvodu',
    },
    steps: [
      { title: 'Oznámte prerušenie škole', text: 'Požiadajte školu o potvrdenie o prerušení štúdia.' },
      bookAppointment,
      { title: 'Podajte žiadosť o zmenu účelu pobytu', text: 'Na oddelení cudzineckej polície podajte žiadosť o zmenu účelu pobytu.' },
      waitForDecision,
    ],
    institution: foreignPoliceBratislava,
    documents: ['Platný cestovný pas', 'Potvrdenie školy o prerušení štúdia', 'Doklad o zaplatení správneho poplatku'],
    appointment: true,
  },
]

export function findSituationDetail(slug: string | undefined) {
  return situationDetails.find((detail) => detail.slug === slug)
}

/** Sekcie stránky situácie v poradí; bez cudzineckej polície chýba objednanie a kontrola termínu. */
export function sectionsOf(detail: SituationDetail) {
  const ids: SectionId[] = ['lehota', 'postup', 'institucia', 'doklady']
  if (detail.appointment) ids.push('objednanie', 'kontrola')
  return ids.map((id) => ({ id, label: sectionLabels[id] }))
}
