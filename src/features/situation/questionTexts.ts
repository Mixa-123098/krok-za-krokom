import { defineTexts } from '@/shared/i18n'

/** Texty otázok pred postupom (typ pobytu, typ poistenia) podľa SDS prototypu. */
export const questionTexts = defineTexts({
  sk: {
    back: 'Vrátiť sa naspäť',
    help: 'Neviem, kde to nájdem?',
    helpHint: 'Ukáže na fotke, kde to máte napísané',
    helpSupport: 'Nenašli ste to? Kontaktujte podporu.',
    helpSupportHint: 'Otvorí formulár, odpovieme e-mailom do 2 pracovných dní',
    helpClose: 'Rozumiem',
    confirm: 'Potvrdiť',
    otherResidenceTitle: 'Tento postup je len pre pobyt na účel štúdia',
    otherResidenceText: 'Pri vašom type pobytu môžu platiť iné doklady a lehoty. Opýtajte sa na ne na cudzineckej polícii.',
    questions: {
      pobyt: {
        title: 'Vyberte typ vášho pobytu',
        placeholder: 'Vyberte si typ pobytu',
        error: 'Vyberte typ pobytu.',
        options: {
          studium: 'Prechodný pobyt na účel štúdia',
          utocisko: 'Dočasné útočisko',
          trvaly: 'Trvalý pobyt',
          iny: 'Prechodný pobyt na iný účel',
        },
        help: {
          title: 'Kde nájdem typ pobytu?',
          photoAlt: 'Vzor dokladu o pobyte s vyznačenými riadkami Druh pobytu a Poznámky',
          marks: ['Typ pobytu', 'Účel pobytu'],
          text: ['Typ pobytu je v riadku Druh pobytu, účel pobytu v riadku Poznámky.'],
        },
      },
      poistenie: {
        title: 'Vyberte svoj typ zdravotného poistenia',
        placeholder: 'Vyberte si typ poistenia',
        error: 'Vyberte typ poistenia.',
        options: {
          verejne: 'Verejné zdravotné poistenie',
          komercne: 'Komerčné zdravotné poistenie',
          ziadne: 'Nemám zdravotné poistenie',
        },
        help: {
          title: 'Kde nájdem typ zdravotného poistenia?',
          photoAlt: 'Vzor preukazu poistenca s vyznačeným textom „verejného zdravotného poistenia“',
          marks: ['Typ poistenia'],
          text: [
            'Je na karte napísané „verejného zdravotného poistenia“? Máte verejné poistenie. Ak nie, máte pravdepodobne komerčné poistenie.',
            'Karta chýba? Verejne poistený ste aj vtedy, ak pracujete s príjmom aspoň vo výške minimálnej mzdy, ste štipendistom vládneho alebo európskeho programu alebo študujete na základe medzinárodnej zmluvy.',
          ],
        },
      },
    },
  },
  en: {
    back: 'Go back',
    help: 'Where can I find this?',
    helpHint: 'Shows on a photo where it is written',
    helpSupport: 'Did not find it? Contact support.',
    helpSupportHint: 'Opens a form; we will reply by e-mail within 2 working days',
    helpClose: 'I understand',
    confirm: 'Confirm',
    otherResidenceTitle: 'This guide is only for residence for study',
    otherResidenceText: 'Your type of residence may need different documents and have different deadlines. Ask the Foreign Police about them.',
    questions: {
      pobyt: {
        title: 'Choose your type of residence',
        placeholder: 'Choose a type of residence',
        error: 'Choose a type of residence.',
        options: {
          studium: 'Temporary residence for study',
          utocisko: 'Temporary protection',
          trvaly: 'Permanent residence',
          iny: 'Temporary residence for another purpose',
        },
        help: {
          title: 'Where can I find my type of residence?',
          photoAlt: 'Sample residence permit with the rows Type of permit and Remarks marked',
          marks: ['Type', 'Purpose'],
          text: ['The type of residence is in the row Druh pobytu (Type of permit), the purpose is in the row Poznámky (Remarks).'],
        },
      },
      poistenie: {
        title: 'Choose your type of health insurance',
        placeholder: 'Choose a type of insurance',
        error: 'Choose a type of insurance.',
        options: {
          verejne: 'Public health insurance',
          komercne: 'Commercial health insurance',
          ziadne: 'I have no health insurance',
        },
        help: {
          title: 'Where can I find my type of health insurance?',
          photoAlt: 'Sample Slovak insurance card with the text “verejného zdravotného poistenia” marked',
          marks: ['Insurance'],
          text: [
            'Does your card say “verejného zdravotného poistenia”? You have public insurance. If not, you probably have commercial insurance.',
            'No card? You also have public insurance if you work and earn at least the minimum wage, hold a scholarship from a Slovak government or EU programme, or study under an international agreement.',
          ],
        },
      },
    },
  },
  uk: {
    back: 'Повернутися назад',
    help: 'Не знаю, де це знайти',
    helpHint: 'Покаже на фото, де це написано',
    helpSupport: 'Не знайшли? Зверніться до підтримки.',
    helpSupportHint: 'Відкриє форму, відповімо електронною поштою протягом 2 робочих днів',
    helpClose: 'Зрозуміло',
    confirm: 'Підтвердити',
    otherResidenceTitle: 'Ця інструкція лише для перебування з метою навчання',
    otherResidenceText: 'Для вашого типу перебування можуть бути потрібні інші документи й діяти інші строки. Запитайте про них у поліції у справах іноземців.',
    questions: {
      pobyt: {
        title: 'Виберіть тип вашого перебування',
        placeholder: 'Виберіть тип перебування',
        error: 'Виберіть тип перебування.',
        options: {
          studium: 'Тимчасове перебування з метою навчання',
          utocisko: 'Тимчасовий захист',
          trvaly: 'Постійне проживання',
          iny: 'Тимчасове перебування з іншою метою',
        },
        help: {
          title: 'Де знайти тип перебування?',
          photoAlt: 'Зразок посвідки на проживання з позначеними рядками Druh pobytu і Poznámky',
          marks: ['Тип', 'Мета'],
          text: ['Тип перебування написано в рядку Druh pobytu, мету перебування — у рядку Poznámky.'],
        },
      },
      poistenie: {
        title: 'Виберіть тип вашого медичного страхування',
        placeholder: 'Виберіть тип страхування',
        error: 'Виберіть тип страхування.',
        options: {
          verejne: 'Державне медичне страхування',
          komercne: 'Комерційне медичне страхування',
          ziadne: 'Не маю медичного страхування',
        },
        help: {
          title: 'Де знайти тип медичного страхування?',
          photoAlt: 'Зразок словацької картки застрахованої особи з позначеним текстом „verejného zdravotného poistenia“',
          marks: ['Страхування'],
          text: [
            'На картці написано „verejného zdravotného poistenia“? У вас державне страхування. Якщо ні, у вас, імовірно, комерційне страхування.',
            'Немає картки? Державне страхування у вас є також, якщо ви працюєте з доходом щонайменше на рівні мінімальної зарплати, отримуєте стипендію урядової або європейської програми чи навчаєтеся на підставі міжнародного договору.',
          ],
        },
      },
    },
  },
})
