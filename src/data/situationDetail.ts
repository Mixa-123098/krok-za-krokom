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

export type Institution = {
  name: string
  details: { label: string; value: string[] }[]
  note: string
  mapUrl?: string
}

/** Oficiálny zdroj údaja: paragraf zákona alebo stránka úradu. */
export type Source = { label: string; url: string }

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
  /**
   * Zdroje podľa sekcií. Uvádzajú sa len tam, kde text sekcie so zdrojom súhlasí;
   * sekcia bez zdroja čaká na doplnenie (vidno to v kontrole).
   */
  sources?: Partial<Record<SectionId, Source[]>>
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

/** Zdravotná poisťovňa – kontakty sú na karte poistenca alebo v zmluve. */
const healthInsurer: Institution = {
  name: 'Zdravotná poisťovňa',
  details: [
    { label: 'Adresa', value: ['Adresu nájdete na karte poistenca alebo v zmluve.'] },
    { label: 'Úradné hodiny', value: ['Podľa vašej poisťovne'] },
    { label: 'Telefón', value: ['Číslo nájdete na karte poistenca alebo v zmluve.'] },
    { label: 'Jazyk', value: ['Podľa vašej poisťovne'] },
  ],
  note: 'Ak nehovoríte po slovensky, vezmite si so sebou niekoho, kto vám pomôže.',
}

/** Zdroje (overené v znení zákona č. 404/2011 Z. z. platnom od 1. 10. 2026). */
const law404 = (paragraph: string): Source => ({ label: `${paragraph} zákona č. 404/2011 Z. z.`, url: links.residenceAct })
const bookingSource: Source = { label: 'Objednávací systém na OCP (MV SR)', url: links.bookingSystem }
const formsSource: Source = { label: 'Pobyt cudzinca – tlačivá (MV SR)', url: links.applicationForm }
const reportLoss = law404('§ 111 ods. 1 písm. i)')
const purposeEnded = law404('§ 111 ods. 1 písm. n)')

const bookAppointment = {
  title: 'Objednajte si termín',
  text: 'Na oddelení cudzineckej polície si objednajte termín cez objednávací systém.',
}
const prepareDocuments = { title: 'Pripravte si potrebné doklady', text: 'Zoznam nájdete v časti Potrebné doklady.' }
const waitForDecision = {
  title: 'Počkajte na rozhodnutie',
  text: 'Polícia rozhodne do 90 dní od podania žiadosti. Kým nerozhodne, môžete na Slovensku zostať.',
}

/** Kroky objednania termínu (rovnaké pre všetky situácie na cudzineckej polícii). */
export const bookingSteps = ['Otvorte objednávací systém', 'Vyberte oddelenie', 'Vyberte dátum a čas', 'Stlačte tlačidlo Objednať termín']

/**
 * Obsah postupov: prvé štyri podľa SDS prototypu, ostatné z výskumu v 3. odovzdávke
 * (zákon č. 404/2011 Z. z. § 73 a § 111, zákon č. 580/2004 Z. z. § 22, FAQ cudzineckej polície, poisťovne).
 */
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
    sources: { lehota: [reportLoss], doklady: [formsSource], objednanie: [bookingSource] },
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
    sources: { lehota: [law404('§ 34 ods. 2')], postup: [law404('§ 34 ods. 14 a 16')], objednanie: [bookingSource] },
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
    institution: healthInsurer,
    documents: ['Platný cestovný pas', 'Zmluva o poistení', 'Doklad o zaplatení poistného'],
    appointment: false,
    sources: { lehota: [law404('§ 111 ods. 1 písm. d)')] },
  },
  {
    slug: 'prerusenie-studia',
    title: 'Prerušenie štúdia',
    theme: { name: 'Štúdium', slug: 'studium' },
    deadline: {
      urgency: 'high',
      title: 'Máte 3 pracovné dni',
      text: 'na oznámenie polícii, že ste prestali študovať',
    },
    steps: [
      { title: 'Požiadajte školu o potvrdenie', text: 'Škola vám vydá potvrdenie o prerušení štúdia.' },
      {
        title: 'Do 3 pracovných dní to oznámte polícii',
        text: 'Na oddelení cudzineckej polície oznámte, že účel vášho pobytu (štúdium) zanikol.',
      },
      {
        title: 'Ak chcete zostať, podajte novú žiadosť',
        text: 'Pobyt platí len na jeden účel. Na iný účel, napríklad prácu, podajte novú žiadosť o prechodný pobyt. Termín si objednajte v objednávacom systéme.',
      },
      waitForDecision,
    ],
    institution: foreignPoliceBratislava,
    documents: ['Platný cestovný pas', 'Potvrdenie školy o prerušení štúdia', 'Doklad o zaplatení správneho poplatku'],
    appointment: true,
    sources: { lehota: [purposeEnded], postup: [purposeEnded, law404('§ 20 ods. 2'), law404('§ 33 ods. 8 a 12')], objednanie: [bookingSource] },
  },
  {
    slug: 'strata-cestovneho-pasu',
    title: 'Strata cestovného pasu',
    theme: { name: 'Strata dokladov', slug: 'strata-dokladov' },
    deadline: {
      urgency: 'medium',
      title: 'Máte 5 pracovných dní',
      text: 'na ohlásenie straty pasu na cudzineckej polícii',
    },
    steps: [
      bookAppointment,
      { title: 'Ohláste stratu pasu', text: 'Na oddelení cudzineckej polície ohláste stratu alebo krádež pasu.' },
      { title: 'Požiadajte o nový pas', text: 'Nový pas vydáva veľvyslanectvo alebo konzulát vašej krajiny.' },
      { title: 'Nahláste nový pas', text: 'Do 5 pracovných dní od vydania nového pasu to nahláste na oddelení cudzineckej polície.' },
    ],
    institution: foreignPoliceBratislava,
    documents: ['Doklad o pobyte', 'Nový cestovný pas, keď ho budete nahlasovať'],
    appointment: true,
    sources: { lehota: [reportLoss], postup: [law404('§ 111 ods. 1 písm. g)')], objednanie: [bookingSource] },
  },
  {
    slug: 'strata-karty-poistenca',
    title: 'Strata karty poistenca',
    theme: { name: 'Strata dokladov', slug: 'strata-dokladov' },
    deadline: {
      urgency: 'low',
      title: 'Nahláste to čo najskôr',
      text: 'poisťovni, ktorá vám kartu vydala',
    },
    steps: [
      {
        title: 'Nahláste stratu poisťovni',
        text: 'Pri verejnom poistení cez elektronickú pobočku, aplikáciu alebo na pobočke. Pri komerčnom poistení tomu, kto vám poistenie predal.',
      },
      { title: 'Požiadajte o novú kartu', text: 'Všeobecná zdravotná poisťovňa vydá nový preukaz najneskôr do 30 dní. Iné poisťovne majú vlastné lehoty.' },
      {
        title: 'Kým karta nepríde, požiadajte o náhradný certifikát',
        text: 'Vo Všeobecnej zdravotnej poisťovni ho dostanete hneď na ktorejkoľvek pobočke. Platí 3 mesiace.',
      },
    ],
    institution: healthInsurer,
    documents: ['Doklad o pobyte alebo cestovný pas', 'Číslo poistnej zmluvy, ak máte komerčné poistenie'],
    appointment: false,
    sources: { postup: [{ label: 'Preukaz poistenca (VšZP)', url: links.insuranceCard }] },
  },
  {
    slug: 'poskodenie-dokladu-o-pobyte',
    title: 'Poškodenie dokladu o pobyte',
    theme: { name: 'Strata dokladov', slug: 'strata-dokladov' },
    deadline: {
      urgency: 'medium',
      title: 'Máte 5 pracovných dní',
      text: 'na ohlásenie poškodenia a žiadosť o nový doklad o pobyte',
    },
    steps: [
      bookAppointment,
      prepareDocuments,
      {
        title: 'Ohláste poškodenie a podajte žiadosť',
        text: 'Na oddelení ohláste poškodenie, odovzdajte poškodený doklad a podajte žiadosť o nový doklad o pobyte.',
      },
      { title: 'Vyzdvihnite si nový doklad', text: 'Keď bude nový doklad hotový, vyzdvihnete si ho na oddelení.' },
    ],
    institution: foreignPoliceBratislava,
    documents: [
      'Platný cestovný pas',
      'Poškodený doklad o pobyte',
      'Vyplnená žiadosť o vydanie dokladu o pobyte',
      'Jedna farebná fotografia 3 × 3,5 cm',
      'Doklad o zaplatení správneho poplatku',
    ],
    applicationForm: links.applicationForm,
    appointment: true,
    sources: { lehota: [reportLoss], doklady: [formsSource], objednanie: [bookingSource] },
  },
]

export function findSituationDetail(slug: string | undefined) {
  return situationDetails.find((detail) => detail.slug === slug)
}
