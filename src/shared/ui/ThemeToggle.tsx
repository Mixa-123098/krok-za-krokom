import { Button } from '@id-sk/react'
import { Moon, Sun } from 'lucide-react'
import { useTexts } from '@/shared/i18n'
import { setTheme, useTheme } from '@/shared/theme'
import { Hint } from './Hint'
import { uiTexts } from './texts'

/** Prepínač tmavého režimu (ikona mesiaca, v tmavom režime slnka). */
export function ThemeToggle() {
  const dark = useTheme() === 'dark'
  const t = useTexts(uiTexts)
  const Icon = dark ? Sun : Moon
  return (
    <Hint text={dark ? t.toLight : t.toDark}>
      <Button variant="tertiary" iconOnly aria-label={t.darkMode} aria-pressed={dark} onClick={() => setTheme(dark ? 'light' : 'dark')}>
        <Icon size={24} aria-hidden="true" />
      </Button>
    </Hint>
  )
}
