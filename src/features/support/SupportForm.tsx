import { Button, Input, Textarea } from '@id-sk/react'
import { type FormEvent, useState } from 'react'
import { addSupportMessage } from '@/data/contentStore'
import { ErrorSummary, type FieldError, Hint } from '@/shared/ui'
import { SupportSuccess } from './SupportSuccess'
import './SupportForm.scss'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(email: string, description: string): FieldError[] {
  const errors: FieldError[] = []
  if (!email.trim()) errors.push({ fieldId: 'podpora-email', message: 'Zadajte e-mail, aby sme vám mohli odpovedať.' })
  else if (!emailPattern.test(email.trim()))
    errors.push({ fieldId: 'podpora-email', message: 'Zadajte e-mail v správnom tvare, napríklad meno@gmail.com.' })
  if (!description.trim()) errors.push({ fieldId: 'podpora-popis', message: 'Opíšte, čo sa stalo.' })
  return errors
}

/** Formulár podpory: chyby pri poli aj v súhrne nad formulárom, po odoslaní potvrdenie. */
export function SupportForm({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState<FieldError[]>([])
  const [attempts, setAttempts] = useState(0)
  const [sent, setSent] = useState(false)

  const errorFor = (fieldId: string) => errors.find((error) => error.fieldId === fieldId)?.message

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const found = validate(email, description)
    setErrors(found)
    setAttempts((count) => count + 1)
    if (found.length) return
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
        tooltip={{ content: 'Na tento e-mail vám pošleme odpoveď.', ariaLabel: 'Načo je e-mail' }}
        data-autofocus
        type="email"
        label="E-mail"
        required
        autoComplete="email"
        description="Odpovieme vám na tento e-mail."
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        variant={errorFor('podpora-email') ? 'error' : 'default'}
        errorDescription={errorFor('podpora-email')}
      />
      <Textarea
        id="podpora-popis"
        tooltip={{ content: 'Napíšte, čo sa stalo alebo čo potrebujete vybaviť. Ak ste niečo stratili, napíšte čo, kedy a kde.', ariaLabel: 'Čo napísať' }}
        label="Čo sa stalo?"
        placeholder="Opíšte svoju situáciu vlastnými slovami."
        required
        maxLength={1000}
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        variant={errorFor('podpora-popis') ? 'error' : 'default'}
        errorDescription={errorFor('podpora-popis')}
      />
      <Hint text="Odpovieme vám e-mailom do 2 pracovných dní" side="top">
        <Button type="submit" className="support-form__submit">Odoslať</Button>
      </Hint>
    </form>
  )
}
