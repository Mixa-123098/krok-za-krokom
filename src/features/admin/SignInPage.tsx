import { Button, Input } from '@id-sk/react'
import { type FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { demoAccounts, demoPassword, type Role, signIn } from '@/data/accountStore'
import { ErrorSummary, type FieldError, Hint, Notice, Page, PasswordInput } from '@/shared/ui'
import './AuthPage.scss'

const demoLabels: Record<Role, string> = { author: 'Autor', reviewer: 'Kontrolór', support: 'Podpora' }

/** Prihlásenie do správy obsahu; po prihlásení presmeruje AdminApp na pôvodne otvorenú stránku. */
export function SignInPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FieldError[]>([])
  const [attempts, setAttempts] = useState(0)
  const [busy, setBusy] = useState(false)

  const errorFor = (fieldId: string) => errors.find((error) => error.fieldId === fieldId)?.message

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const found: FieldError[] = []
    if (!email.trim()) found.push({ fieldId: 'prihlasenie-email', message: 'Zadajte e-mail.' })
    if (!password) found.push({ fieldId: 'prihlasenie-heslo', message: 'Zadajte heslo.' })
    if (!found.length) {
      setBusy(true)
      const ok = await signIn(email, password)
      setBusy(false)
      if (ok) return
      found.push({ fieldId: 'prihlasenie-heslo', message: 'E-mail alebo heslo nie je správne.' })
    }
    setErrors(found)
    setAttempts((count) => count + 1)
  }

  return (
    <Page title="Prihlásenie – Správa obsahu" className="auth-page">
      <h1>Prihlásenie</h1>
      <p className="auth-page__lead">Správa obsahu je pre autorov, kontrolórov a podporu.</p>
      <Notice title="Ukážkové účty">
        Každá úloha vidí len svoju časť správy obsahu.
        {demoAccounts.map((demo) => (
          <span key={demo.email} className="auth-page__demo">
            {demoLabels[demo.role]}: {demo.email}
          </span>
        ))}
        <span className="auth-page__demo">Heslo: {demoPassword}</span>
      </Notice>

      <form className="auth-page__form" onSubmit={submit} noValidate>
        {errors.length > 0 && <ErrorSummary errors={errors} focusKey={attempts} />}
        <Input
          id="prihlasenie-email"
          type="email"
          label="E-mail"
          autoComplete="username"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          variant={errorFor('prihlasenie-email') ? 'error' : 'default'}
          errorDescription={errorFor('prihlasenie-email')}
        />
        <PasswordInput
          id="prihlasenie-heslo"
          label="Heslo"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          variant={errorFor('prihlasenie-heslo') ? 'error' : 'default'}
          errorDescription={errorFor('prihlasenie-heslo')}
        />
        <Button type="submit" disabled={busy}>Prihlásiť sa</Button>
      </form>

      <p>
        Nemáte účet? <Hint text="Účet sa uloží len v tomto prehliadači">
          <Link to="/admin/registracia" className="auth-page__link">Zaregistrujte sa</Link>
        </Hint>
      </p>
    </Page>
  )
}
