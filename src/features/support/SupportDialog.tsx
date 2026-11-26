import { Button, Input, Textarea } from '@id-sk/react'
import { type FormEvent, useState } from 'react'
import '@/shared/dialog.css'
import './SupportDialog.css'

export function SupportDialog({ success, setSuccess, onClose }: {
  success: boolean
  setSuccess: (value: boolean) => void
  onClose: () => void
}) {
  const [email, setEmail] = useState('')
  const [description, setDescription] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const emailError = submitted
    ? !email ? 'Zadajte e-mail, aby sme vám mohli odpovedať.'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Zadajte platný e-mail, napríklad meno@gmail.com.' : ''
    : ''
  const descriptionError = submitted && !description.trim() ? 'Opíšte, čo sa stalo.' : ''

  const submit = (event: FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && description.trim()) setSuccess(true)
  }

  return (
    <section className="dialog support-dialog" role="dialog" aria-modal="true" aria-labelledby="support-title">
      <header className="dialog-header">
        <h2 id="support-title">Napíšte podpore</h2>
        <Button variant="secondary" iconOnly aria-label="Zavrieť formulár podpory" onClick={onClose}>×</Button>
      </header>
      {success ? (
        <div className="success-state" aria-live="polite">
          <span className="success-icon" aria-hidden="true">✓</span>
          <h3>Správu sme odoslali</h3>
          <p>Odpovieme vám e-mailom do 2 pracovných dní.</p>
          <Button onClick={onClose}>Zavrieť</Button>
        </div>
      ) : (
        <form className="support-form" onSubmit={submit} noValidate>
          <Input
            type="email"
            id="support-email"
            label="E-mail"
            description="Odpovieme vám na tento e-mail."
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            variant={emailError ? 'error' : 'default'}
            errorDescription={emailError}
            aria-invalid={Boolean(emailError)}
          />
          <Textarea
            id="support-description"
            label="Čo sa stalo"
            placeholder="Opíšte svoju situáciu vlastnými slovami."
            maxLength={1000}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            variant={descriptionError ? 'error' : 'default'}
            errorDescription={descriptionError}
            aria-invalid={Boolean(descriptionError)}
          />
          <Button type="submit">Odoslať</Button>
        </form>
      )}
    </section>
  )
}
