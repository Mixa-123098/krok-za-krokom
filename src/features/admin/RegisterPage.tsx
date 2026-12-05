import { Button, Input, Radio, RadioGroup } from '@id-sk/react'
import { type FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { accountExists, register, requestableRoles, type Role, roleLabels } from '@/data/accountStore'
import { ErrorSummary, type FieldError, Hint, Notice, Page, PasswordInput } from '@/shared/ui'
import './AuthPage.scss'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const minPasswordLength = 8

/** Čo ktorá úloha v správe obsahu robí (skupiny používateľov z 1. odovzdávky). */
const roleHints: Record<Role, string> = {
  admin: 'Spravujete účty a máte prístup ku všetkému.',
  author: 'Píšete a upravujete postupy.',
  reviewer: 'Overujete, či sú postupy správne a aktuálne.',
  support: 'Odpovedáte na správy študentov.',
}

type Form = { name: string; email: string; role: Role | ''; password: string; confirm: string }

function validate(form: Form): FieldError[] {
  const errors: FieldError[] = []
  if (!form.name.trim()) errors.push({ fieldId: 'reg-meno', message: 'Zadajte meno a priezvisko.' })
  if (!form.email.trim()) errors.push({ fieldId: 'reg-email', message: 'Zadajte e-mail.' })
  else if (!emailPattern.test(form.email.trim()))
    errors.push({ fieldId: 'reg-email', message: 'Zadajte e-mail v správnom tvare, napríklad meno@gmail.com.' })
  else if (accountExists(form.email))
    errors.push({ fieldId: 'reg-email', message: 'Účet s týmto e-mailom už existuje. Prihláste sa.' })
  if (!form.role) errors.push({ fieldId: 'reg-uloha-author', message: 'Vyberte svoju úlohu.' })
  if (form.password.length < minPasswordLength)
    errors.push({ fieldId: 'reg-heslo', message: `Heslo musí mať aspoň ${minPasswordLength} znakov.` })
  else if (form.confirm !== form.password) errors.push({ fieldId: 'reg-heslo-znova', message: 'Heslá sa nezhodujú.' })
  return errors
}

/**
 * Žiadosť o účet: človek vyplní údaje a vyberie úlohu, účet potom potvrdí administrátor
 * (inak by si ktokoľvek mohol vytvoriť účet a meniť obsah webu).
 */
export function RegisterPage() {
  const [form, setForm] = useState<Form>({ name: '', email: '', role: '', password: '', confirm: '' })
  const [errors, setErrors] = useState<FieldError[]>([])
  const [attempts, setAttempts] = useState(0)
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)

  const errorFor = (fieldId: string) => errors.find((error) => error.fieldId === fieldId)?.message
  const set = (patch: Partial<Form>) => setForm((current) => ({ ...current, ...patch }))

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const found = validate(form)
    setErrors(found)
    setAttempts((count) => count + 1)
    if (found.length || !form.role) return
    setBusy(true)
    await register(form.name, form.email, form.role, form.password)
    setBusy(false)
    setSent(true)
  }

  if (sent) {
    return (
      <Page title="Žiadosť o účet odoslaná – Správa obsahu" className="auth-page">
        <h1>Žiadosť o účet sme odoslali</h1>
        <Notice title="Účet čaká na potvrdenie" tone="success">
          Administrátor skontroluje vašu žiadosť a potvrdí účet. Potom sa prihlásite e-mailom {form.email.trim()} a svojím heslom.
        </Notice>
        <p>
          <Link to="/admin/prihlasenie" className="auth-page__link">Prejsť na prihlásenie</Link>
        </p>
      </Page>
    )
  }

  return (
    <Page title="Registrácia – Správa obsahu" className="auth-page">
      <h1>Registrácia</h1>
      <p className="auth-page__lead">Požiadajte o účet do správy obsahu. Účet potvrdí administrátor. Údaje sa uložia len v tomto prehliadači.</p>

      <form className="auth-page__form" onSubmit={submit} noValidate>
        {errors.length > 0 && <ErrorSummary errors={errors} focusKey={attempts} />}
        <Input
          id="reg-meno"
          label="Meno a priezvisko"
          autoComplete="name"
          required
          value={form.name}
          onChange={(event) => set({ name: event.target.value })}
          variant={errorFor('reg-meno') ? 'error' : 'default'}
          errorDescription={errorFor('reg-meno')}
        />
        <Input
          id="reg-email"
          type="email"
          label="E-mail"
          autoComplete="email"
          required
          value={form.email}
          onChange={(event) => set({ email: event.target.value })}
          variant={errorFor('reg-email') ? 'error' : 'default'}
          errorDescription={errorFor('reg-email')}
        />
        <RadioGroup legend="Vaša úloha" required errorMessage={errorFor('reg-uloha-author')}>
          {requestableRoles.map((role) => (
            <Radio
              key={role}
              id={`reg-uloha-${role}`}
              name="uloha"
              label={roleLabels[role]}
              hint={roleHints[role]}
              checked={form.role === role}
              onChange={() => set({ role })}
            />
          ))}
        </RadioGroup>
        <PasswordInput
          id="reg-heslo"
          label="Heslo"
          description={`Aspoň ${minPasswordLength} znakov.`}
          autoComplete="new-password"
          required
          value={form.password}
          onChange={(event) => set({ password: event.target.value })}
          variant={errorFor('reg-heslo') ? 'error' : 'default'}
          errorDescription={errorFor('reg-heslo')}
        />
        <PasswordInput
          id="reg-heslo-znova"
          label="Zopakujte heslo"
          autoComplete="new-password"
          required
          value={form.confirm}
          onChange={(event) => set({ confirm: event.target.value })}
          variant={errorFor('reg-heslo-znova') ? 'error' : 'default'}
          errorDescription={errorFor('reg-heslo-znova')}
        />
        <Hint text="Administrátor potom účet potvrdí">
          <Button type="submit" disabled={busy}>Požiadať o účet</Button>
        </Hint>
      </form>

      <p>
        Už máte účet? <Link to="/admin/prihlasenie" className="auth-page__link">Prihláste sa</Link>
      </p>
    </Page>
  )
}
