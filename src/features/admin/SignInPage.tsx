import { Button, Checkbox, Input } from '@id-sk/react'
import { type FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { demoAccount, signIn } from '@/data/accountStore'
import { ErrorSummary, type FieldError, Notice, Page } from '@/shared/ui'
import './AuthPage.scss'

/** Prihlásenie do správy obsahu; po prihlásení presmeruje AdminApp na pôvodne otvorenú stránku. */
export function SignInPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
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
      <Notice title="Ukážkový účet">
        E-mail {demoAccount.email}, heslo {demoAccount.password}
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
        <Input
          id="prihlasenie-heslo"
          type={showPassword ? 'text' : 'password'}
          label="Heslo"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          variant={errorFor('prihlasenie-heslo') ? 'error' : 'default'}
          errorDescription={errorFor('prihlasenie-heslo')}
        />
        <Checkbox
          id="prihlasenie-zobrazit"
          label="Zobraziť heslo"
          checked={showPassword}
          onChange={(event) => setShowPassword(event.target.checked)}
        />
        <Button type="submit" disabled={busy}>Prihlásiť sa</Button>
      </form>

      <p>
        Nemáte účet? <Link to="/admin/registracia" className="auth-page__link">Zaregistrujte sa</Link>
      </p>
    </Page>
  )
}
