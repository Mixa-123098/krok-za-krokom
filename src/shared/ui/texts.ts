import { defineTexts } from '@/shared/i18n'

/** Texty spoločných komponentov (v správe obsahu vždy po slovensky). */
export const uiTexts = defineTexts({
  sk: {
    close: 'Zavrieť okno',
    closeHint: 'Zavrieť okno (Esc)',
    errorSummary: 'Formulár obsahuje chyby',
    errorLinkHint: 'Prejsť na pole s chybou',
    darkMode: 'Tmavý režim',
    toDark: 'Prepnúť na tmavý režim',
    toLight: 'Prepnúť na svetlý režim',
    showPassword: 'Zobraziť heslo',
    hidePassword: 'Skryť heslo',
  },
  en: {
    close: 'Close window',
    closeHint: 'Close window (Esc)',
    errorSummary: 'There is a problem with the form',
    errorLinkHint: 'Go to the field with the error',
    darkMode: 'Dark mode',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
  },
  uk: {
    close: 'Закрити вікно',
    closeHint: 'Закрити вікно (Esc)',
    errorSummary: 'Форма містить помилки',
    errorLinkHint: 'Перейти до поля з помилкою',
    darkMode: 'Темний режим',
    toDark: 'Увімкнути темний режим',
    toLight: 'Увімкнути світлий режим',
    showPassword: 'Показати пароль',
    hidePassword: 'Сховати пароль',
  },
})
