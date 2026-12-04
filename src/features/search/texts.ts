import { defineTexts } from '@/shared/i18n'

/** Texty vyhľadávania a výsledkov. */
export const searchTexts = defineTexts({
  sk: {
    fieldLabel: 'Vyhľadať životnú situáciu',
    placeholder: 'Napríklad: strata dokladu o pobyte',
    clear: 'Vymazať',
    clearHint: 'Vymazať hľadaný text',
    search: 'Hľadať',
    frequent: 'Časté situácie',
    suggestions: 'Návrhy',
    pageTitle: 'Hľadanie',
    found: 'Nájdené situácie',
    notFoundPrompt: 'Nenašli ste, čo hľadáte?',
    nothingFound: 'Nič sme nenašli',
    tryOther: 'Skúste iné slová alebo sa opýtajte chatbota.',
    openHint: 'Otvoriť postup krok za krokom',
    count: (n: number) =>
      n === 1 ? 'Našli sme 1 situáciu.' : n >= 2 && n <= 4 ? `Našli sme ${n} situácie.` : `Našli sme ${n} situácií.`,
  },
  en: {
    fieldLabel: 'Search for a life situation',
    placeholder: 'For example: lost residence permit',
    clear: 'Clear',
    clearHint: 'Clear the search text',
    search: 'Search',
    frequent: 'Common situations',
    suggestions: 'Suggestions',
    pageTitle: 'Search',
    found: 'Situations found',
    notFoundPrompt: 'Did not find what you are looking for?',
    nothingFound: 'We found nothing',
    tryOther: 'Try other words or ask the chatbot.',
    openHint: 'Open the step-by-step guide',
    count: (n: number) => (n === 1 ? 'We found 1 situation.' : `We found ${n} situations.`),
  },
  uk: {
    fieldLabel: 'Шукати життєву ситуацію',
    placeholder: 'Наприклад: втрата посвідки на проживання',
    clear: 'Очистити',
    clearHint: 'Очистити текст пошуку',
    search: 'Шукати',
    frequent: 'Часті ситуації',
    suggestions: 'Пропозиції',
    pageTitle: 'Пошук',
    found: 'Знайдені ситуації',
    notFoundPrompt: 'Не знайшли, що шукаєте?',
    nothingFound: 'Нічого не знайдено',
    tryOther: 'Спробуйте інші слова або запитайте чат-бота.',
    openHint: 'Відкрити покрокову інструкцію',
    count: (n: number) => {
      const last = n % 10
      const lastTwo = n % 100
      if (last === 1 && lastTwo !== 11) return `Ми знайшли ${n} ситуацію.`
      if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return `Ми знайшли ${n} ситуації.`
      return `Ми знайшли ${n} ситуацій.`
    },
  },
})
