import { Input } from '@id-sk/react'
import { Eye, EyeOff } from 'lucide-react'
import { type ComponentProps, useLayoutEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTexts } from '@/shared/i18n'
import { Hint } from './Hint'
import { uiTexts } from './texts'
import './PasswordInput.scss'

type PasswordInputProps = Omit<ComponentProps<typeof Input>, 'type'> & { id: string }

/**
 * Pole hesla ID-SK s tlačidlom „oko“ priamo v poli (zaužívaný vzor).
 * ID-SK Input nemá miesto na ikonu, preto sa tlačidlo vloží do jeho obalu poľa.
 */
export function PasswordInput(props: PasswordInputProps) {
  const [visible, setVisible] = useState(false)
  const t = useTexts(uiTexts)
  const [wrapper, setWrapper] = useState<HTMLElement | null>(null)

  useLayoutEffect(() => {
    setWrapper(document.getElementById(props.id)?.parentElement ?? null)
  }, [props.id])

  const Icon = visible ? EyeOff : Eye

  return (
    <div className="password-input">
      <Input {...props} type={visible ? 'text' : 'password'} />
      {wrapper &&
        createPortal(
          <Hint text={visible ? t.hidePassword : t.showPassword}>
            <button
              type="button"
              className="password-input__toggle"
              aria-controls={props.id}
              aria-label={visible ? t.hidePassword : t.showPassword}
              onClick={() => setVisible((current) => !current)}
            >
              <Icon size={24} aria-hidden="true" />
            </button>
          </Hint>,
          wrapper,
        )}
    </div>
  )
}
