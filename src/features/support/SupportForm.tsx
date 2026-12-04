import { Button, Input, Textarea } from '@id-sk/react'
import { type FormEvent, useEffect, useState } from 'react'
import { addSupportMessage } from '@/data/contentStore'
import { useTexts } from '@/shared/i18n'
import { ErrorSummary, type FieldError, Hint } from '@/shared/ui'
import { SupportSuccess } from './SupportSuccess'
import { supportTexts } from './texts'
import './SupportForm.scss'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Chyby sa ukladajú ako kľúč textu, aby sa po zmene jazyka preložili. */
type SupportError = { fieldId: string; key: 'emailMissing' | 'emailInvalid' | 'descriptionMissing' }

function validate(email: string, description: string): SupportError[] {
  const errors: SupportError[] = []
  if (!email.trim()) errors.push({ fieldId: 'podpora-email', key: 'emailMissing' })
  else if (!emailPattern.test(email.trim())) errors.push({ fieldId: 'podpora-email', key: 'emailInvalid' })
  if (!description.trim()) errors.push({ fieldId: 'podpora-popis', key: 'descriptionMissing' })
  return errors
}

/** Formulár podpory: chyby pri poli aj v súhrne nad formulárom, po odoslaní potvrdenie. */
export function SupportForm({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState('')
  const [description, setDescription] = useState('')
  const t = useTexts(supportTexts)
  const [found, setFound] = useState<SupportError[]>([])
  const errors: FieldError[] = found.map(({ fieldId, key }) => ({ fieldId, message: t[key] }))
  const [attempts, setAttempts] = useState(0)
  const [sent, setSent] = useState(false)

  // Počítadlo znakov v ID-SK Textarea má text pre čítačku obrazovky len po slovensky:
  // označíme ho jazykom, aby ho čítačka vyslovila správne aj na anglickej a ukrajinskej verzii.
  useEffect(() => {
    const field = document.getElementById('podpora-popis')
    for (const id of field?.getAttribute('aria-describedby')?.split(' ') ?? []) {
      const element = document.getElementById(id)
      if (element?.classList.contains('idsk-character-count-sr')) element.lang = 'sk'
    }
  })

  const errorFor = (fieldId: string) => errors.find((error) => error.fieldId === fieldId)?.message

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const next = validate(email, description)
    setFound(next)
    setAttempts((count) => count + 1)
    if (next.length) return
    // Správa sa zobrazí v správe obsahu v časti Správy.
    addSupportMessage(email.trim(), description.trim())
    setSent(true)
  }

  if (sent) return <SupportSuccess onClose={onClose} />

  return (
    <form className="support-form" onSubmit={submit} noValidate>
      {errors.length > 0 && <ErrorSummary errors={errors} focusKey={attempts} />}
      <Input
        id="podpora-email"
        tooltip={{ content: t.emailTooltip, ariaLabel: t.emailTooltipLabel }}
        data-autofocus
        type="email"
        label={t.email}
        required
        autoComplete="email"
        description={t.emailDescription}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        variant={errorFor('podpora-email') ? 'error' : 'default'}
        errorDescription={errorFor('podpora-email')}
      />
      <Textarea
        id="podpora-popis"
        tooltip={{ content: t.descriptionTooltip, ariaLabel: t.descriptionTooltipLabel }}
        label={t.description}
        placeholder={t.descriptionPlaceholder}
        required
        maxLength={1000}
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        variant={errorFor('podpora-popis') ? 'error' : 'default'}
        errorDescription={errorFor('podpora-popis')}
      />
      <Hint text={t.sendHint} side="top">
        <Button type="submit" className="support-form__submit">{t.send}</Button>
      </Hint>
    </form>
  )
}
