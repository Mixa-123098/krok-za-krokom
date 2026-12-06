import { foreignPoliceOffices } from './foreignPolice'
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
  /** Krátky názov pre kontakt na začiatku stránky (inak sa použije name). */
  shortName?: string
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
  /**
   * Situácia sa rieši na cudzineckej polícii: má sekcie Ako si objednám termín a Ako skontrolujem termín
   * a inštitúcia je oddelenie polície podľa vybraného mesta.
   */
  appointment: boolean
  /**
   * Zdroje podľa sekcií. Uvádzajú sa len tam, kde text sekcie so zdrojom súhlasí;
   * sekcia bez zdroja čaká na doplnenie (vidno to v kontrole).
   */
  sources?: Partial<Record<SectionId, Source[]>>
}

/**
 * Pri postupoch na polícii (appointment) stránka zobrazí oddelenie podľa mesta, ktoré si návštevník vyberie
 * (src/data/foreignPolice.ts); tu je predvolené oddelenie pre správu obsahu a typy.
 */
const foreignPolice: Institution = foreignPoliceOffices.kosice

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
/** Komerčné poistenie: väčšina zahraničných študentov nie je verejne poistená (§ 3 ods. 3 zákona č. 580/2004 Z. z.). */
const commercialInsurer: Institution = {
  name: 'Vaša poisťovňa (komerčné poistenie)',
  details: [
    { label: 'Asistenčná linka', value: ['Číslo nájdete na karte poistenca alebo v zmluve.', 'Zavolajte, ak neviete, ku ktorému lekárovi ísť.'] },
    { label: 'Zmluvní lekári', value: ['Zoznam nájdete na webe poisťovne alebo vám ho povedia na asistenčnej linke.'] },
  ],
  note: 'Ak máte dočasné útočisko, Všeobecná zdravotná poisťovňa vám uhrádza neodkladnú starostlivosť, liečbu infekčných a chronických ochorení, očkovanie a starostlivosť v tehotenstve.',
}

const law404 = (paragraph: string): Source => ({ label: `${paragraph} zákona č. 404/2011 Z. z.`, url: links.residenceAct })
const bookingSource: Source = { label: 'Objednávací systém na OCP (MV SR)', url: links.bookingSystem }
const formsSource: Source = { label: 'Pobyt cudzinca – tlačivá (MV SR)', url: links.applicationForm }
const law580 = (paragraph: string): Source => ({ label: `${paragraph} zákona č. 580/2004 Z. z.`, url: links.healthInsuranceAct })
const micStudents: Source = { label: 'Informácie pre študentov (IOM MIC, 2025)', url: links.micStudents }
const fees145 = (item: string): Source => ({ label: `${item} zákona č. 145/1995 Z. z. o správnych poplatkoch`, url: links.feesAct })
const micStudy: Source = { label: 'Prechodný pobyt – štúdium (IOM MIC, 2025)', url: links.micStudy }
const renewalChecklist: Source = { label: 'Obnovenie pobytu na účel štúdia – zoznam dokladov (EURAXESS SAV, 2026)', url: links.renewalChecklist }
const replacementFee = fees145('Položka 24 písm. g)')
const newCard = law404('§ 73 ods. 1 písm. c)')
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
      {
        title: 'Ohláste stratu a podajte žiadosť',
        text: 'Na oddelení ohláste stratu dokladu a podajte žiadosť o nový doklad. Fotografiu a odtlačky prstov vám nasnímajú priamo tam. Poplatok zaplatíte e-kolkom: kúpite ho v automate na oddelení alebo na pošte. Ak ste doklad stratili druhýkrát za dva roky, poplatok je 54 € (do 2 pracovných dní 79 €).',
      },
      {
        title: 'Počkajte na nový doklad',
        text: 'Polícia ho vydá do 30 dní od podania žiadosti, za vyšší poplatok do 2 pracovných dní. Pri podaní sa opýtajte, či vám ho doručia na adresu, alebo si ho vyzdvihnete.',
      },
    ],
    institution: foreignPolice,
    documents: [
      'Platný cestovný pas',
      'Vyplnená žiadosť o vydanie dokladu o pobyte (v slovenčine)',
      'E-kolok na správny poplatok 29 € (za vydanie do 2 pracovných dní 54 €)',
    ],
    applicationForm: links.applicationForm,
    appointment: true,
    sources: { lehota: [reportLoss], postup: [newCard, replacementFee], doklady: [formsSource, replacementFee], objednanie: [bookingSource] },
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
      {
        title: 'Podajte žiadosť o predĺženie pobytu',
        text: 'Žiadosť podáte na oddelení alebo elektronicky na portáli ministerstva vnútra. Za podanie sa neplatí, platíte len vydanie nového dokladu; pri elektronickom podaní polovicu. Ak vám niektorý doklad chýba, doložte ho do 30 dní.',
      },
      waitForDecision,
    ],
    institution: foreignPolice,
    documents: [
      'Platný cestovný pas',
      'Súčasný doklad o pobyte',
      'Vyplnená žiadosť o obnovenie prechodného pobytu (v slovenčine)',
      'Potvrdenie školy o pokračovaní v štúdiu, nie staršie ako 90 dní',
      'E-kolok 10 € za vydanie dokladu (do 2 pracovných dní 39 €)',
    ],
    applicationForm: links.applicationForm,
    appointment: true,
    sources: {
      lehota: [law404('§ 34 ods. 2')],
      postup: [law404('§ 34 ods. 2, 4, 14 a 16'), micStudy],
      doklady: [law404('§ 34 ods. 3'), fees145('Položka 24 písm. f)'), renewalChecklist],
      objednanie: [bookingSource],
    },
  },
  {
    slug: 'lekar-bez-poistenia',
    title: 'Lekár bez verejného poistenia',
    theme: { name: 'Zdravie', slug: 'zdravie' },
    deadline: {
      urgency: 'high',
      title: 'Poistenie musíte mať do 3 pracovných dní',
      text: 'od prevzatia dokladu o pobyte. Bez poistenia platíte ošetrenie celé sami.',
    },
    steps: [
      { title: 'Pri ohrození života volajte 155 alebo 112', text: 'Najprv pomoc, poistenie riešte až potom.' },
      {
        title: 'Zistite, či ste verejne poistený',
        text: 'Verejne poistený ste, ak pracujete s príjmom aspoň vo výške minimálnej mzdy, ste štipendistom vládneho alebo európskeho programu alebo študujete na základe medzinárodnej zmluvy. Vtedy stačí ukázať lekárovi kartu poistenca. Ostatní študenti majú komerčné poistenie.',
      },
      { title: 'Nájdite zmluvného lekára', text: 'Zoznam nájdete na webe svojej poisťovne alebo zavolajte na asistenčnú linku.' },
      {
        title: 'Ukážte lekárovi kartu poistenca alebo zmluvu',
        text: 'U zmluvného lekára zvyčajne neplatíte. U iného lekára ošetrenie zaplatíte a poisťovňa vám ho preplatí podľa zmluvy.',
      },
      {
        title: 'Uschovajte si faktúry a lekárske správy',
        text: 'Bez nich vám poisťovňa ošetrenie nepreplatí. Lehotu na ich poslanie nájdete v zmluve.',
      },
    ],
    institution: commercialInsurer,
    documents: ['Karta poistenca alebo poistná zmluva', 'Cestovný pas alebo doklad o pobyte', 'Peniaze alebo platobná karta, ak lekár nie je zmluvný'],
    appointment: false,
    sources: {
      lehota: [law404('§ 111 ods. 1 písm. d)'), micStudents],
      postup: [law580('§ 3 ods. 3 písm. a), d) a l)'), micStudents],
      institucia: [law580('§ 9h ods. 2 a 3 a § 9 ods. 8')],
    },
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
        title: 'Počítajte so zrušením pobytu',
        text: 'Keď pominie účel pobytu, polícia prechodný pobyt zruší. Na oddelení sa opýtajte, dokedy môžete na Slovensku zostať.',
      },
      {
        title: 'Pobyt na iný účel si vybavte zo zahraničia',
        text: 'Kým ste štúdium neukončili, žiadosť o pobyt na iný účel, napríklad prácu, na polícii na Slovensku podať nemôžete. Podáva sa na zastupiteľskom úrade Slovenska v zahraničí. Ak ste štúdium riadne ukončili, môžete na polícii požiadať o pobyt na iný účel alebo o predĺženie pobytu na 9 mesiacov na hľadanie práce.',
      },
    ],
    institution: foreignPolice,
    documents: [
      'Platný cestovný pas',
      'Doklad o pobyte',
      'Potvrdenie školy o prerušení štúdia',
    ],
    appointment: true,
    sources: {
      lehota: [purposeEnded],
      postup: [purposeEnded, law404('§ 36 ods. 1 písm. a)'), law404('§ 31 ods. 7 písm. d)'), micStudy],
      objednanie: [bookingSource],
    },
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
      {
        title: 'Nahláste nový pas',
        text: 'Do 5 pracovných dní od vydania nového pasu to nahláste na oddelení cudzineckej polície.',
      },
    ],
    institution: foreignPolice,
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
      {
        title: 'Požiadajte o novú kartu',
        text: 'Všeobecná zdravotná poisťovňa vydá nový preukaz najneskôr do 30 dní. Iné poisťovne majú vlastné lehoty.',
      },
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
        text: 'Na oddelení ohláste poškodenie, odovzdajte poškodený doklad a podajte žiadosť o nový. Fotografiu a odtlačky prstov vám nasnímajú priamo tam. Poplatok zaplatíte e-kolkom: kúpite ho v automate na oddelení alebo na pošte.',
      },
      {
        title: 'Počkajte na nový doklad',
        text: 'Polícia ho vydá do 30 dní od podania žiadosti, za vyšší poplatok do 2 pracovných dní. Pri podaní sa opýtajte, či vám ho doručia na adresu, alebo si ho vyzdvihnete.',
      },
    ],
    institution: foreignPolice,
    documents: [
      'Platný cestovný pas',
      'Poškodený doklad o pobyte',
      'Vyplnená žiadosť o vydanie dokladu o pobyte (v slovenčine)',
      'E-kolok na správny poplatok 29 € (za vydanie do 2 pracovných dní 54 €)',
    ],
    applicationForm: links.applicationForm,
    appointment: true,
    sources: { lehota: [reportLoss], postup: [newCard, replacementFee], doklady: [formsSource, replacementFee], objednanie: [bookingSource] },
  },
]

export function findSituationDetail(slug: string | undefined) {
  return situationDetails.find((detail) => detail.slug === slug)
}
