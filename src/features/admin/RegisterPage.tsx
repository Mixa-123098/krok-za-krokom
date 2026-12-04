import { Button, Checkbox, Input, Radio, RadioGroup } from '@id-sk/react'
import { type FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { accountExists, register, type Role, roleLabels } from '@/data/accountStore'
import { ErrorSummary, type FieldError, Page } from '@/shared/ui'
import './AuthPage.scss'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const minPasswordLength = 8

/** Čo ktorá úloha v správe obsahu robí (skupiny používateľov z 1. odovzdávky). */
const roleHints: Record<Role, string> = {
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

/** Registrácia lokálneho účtu; po vytvorení je používateľ hneď prihlásený. */
export function RegisterPage() {
  const [form, setForm] = useState<Form>({ name: '', email: '', role: '', password: '', confirm: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<FieldError[]>([])
  const [attempts, setAttempts] = useState(0)
  const [busy, setBusy] = useState(false)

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
  }

  return (
    <Page title="Registrácia – Správa obsahu" className="auth-page">
      <h1>Registrácia</h1>
      <p className="auth-page__lead">Vytvorte si účet do správy obsahu. Účet sa uloží len v tomto prehliadači.</p>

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
          {(Object.keys(roleLabels) as Role[]).map((role) => (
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
        <Input
          id="reg-heslo"
          type={showPassword ? 'text' : 'password'}
          label="Heslo"
          description={`Aspoň ${minPasswordLength} znakov.`}
          autoComplete="new-password"
          required
          value={form.password}
          onChange={(event) => set({ password: event.target.value })}
          variant={errorFor('reg-heslo') ? 'error' : 'default'}
          errorDescription={errorFor('reg-heslo')}
        />
        <Input
          id="reg-heslo-znova"
          type={showPassword ? 'text' : 'password'}
          label="Zopakujte heslo"
          autoComplete="new-password"
          required
          value={form.confirm}
          onChange={(event) => set({ confirm: event.target.value })}
          variant={errorFor('reg-heslo-znova') ? 'error' : 'default'}
          errorDescription={errorFor('reg-heslo-znova')}
        />
        <Checkbox
          id="reg-zobrazit"
          label="Zobraziť heslo"
          checked={showPassword}
          onChange={(event) => setShowPassword(event.target.checked)}
        />
        <Button type="submit" disabled={busy}>Vytvoriť účet</Button>
      </form>

      <p>
        Už máte účet? <Link to="/admin/prihlasenie" className="auth-page__link">Prihláste sa</Link>
      </p>
    </Page>
  )
}
