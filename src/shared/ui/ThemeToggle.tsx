import { Button } from '@id-sk/react'
import { Moon, Sun } from 'lucide-react'
import { setTheme, useTheme } from '@/shared/theme'
import { Hint } from './Hint'

/** Prepínač tmavého režimu (ikona mesiaca, v tmavom režime slnka). */
export function ThemeToggle() {
  const dark = useTheme() === 'dark'
  const Icon = dark ? Sun : Moon
  return (
    <Hint text={dark ? 'Prepnúť na svetlý režim' : 'Prepnúť na tmavý režim'}>
      <Button variant="tertiary" iconOnly aria-label="Tmavý režim" aria-pressed={dark} onClick={() => setTheme(dark ? 'light' : 'dark')}>
        <Icon size={24} aria-hidden="true" />
      </Button>
    </Hint>
  )
}
