import { Button, Input, Select } from '@id-sk/react'
import { type FormEvent, useState } from 'react'
import {
  type Account,
  accountExists,
  approveAccount,
  createAccount,
  isPending,
  removeAccount,
  type Role,
  roleLabels,
  useAccounts,
  useCurrentAccount,
} from '@/data/accountStore'
import { Dialog, ErrorSummary, type FieldError, Hint, Page, PasswordInput, Tag } from '@/shared/ui'
import { AccountEditor } from './AccountEditor'
import { emailPattern, minPasswordLength, roleOptions, statusLabels } from './accountLabels'
import './AdminTable.scss'
import './AccountsPage.scss'

/** Výber úlohy v riadku tabuľky; viditeľný názov dáva stĺpec, čítačke ho povie skrytý label. */
function RoleSelect({ account, value, onChange }: { account: Account; value: Role; onChange: (role: Role) => void }) {
  const id = `uloha-${account.email.replace(/[^a-z0-9]/g, '-')}`
  return (
    <div className="accounts-page__role">
      <label htmlFor={id} className="sr-only">Úloha: {account.name}</label>
      <Select id={id} size="sm" options={roleOptions} value={value} onValueChange={(next) => onChange(next as Role)} />
    </div>
  )
}

type Form = { name: string; email: string; role: Role | ''; password: string }
const emptyForm: Form = { name: '', email: '', role: '', password: '' }

function validate(form: Form): FieldError[] {
  const errors: FieldError[] = []
  if (!form.name.trim()) errors.push({ fieldId: 'ucet-meno', message: 'Zadajte meno a priezvisko.' })
  if (!form.email.trim()) errors.push({ fieldId: 'ucet-email', message: 'Zadajte e-mail.' })
  else if (!emailPattern.test(form.email.trim()))
    errors.push({ fieldId: 'ucet-email', message: 'Zadajte e-mail v správnom tvare, napríklad meno@gmail.com.' })
  else if (accountExists(form.email)) errors.push({ fieldId: 'ucet-email', message: 'Účet s týmto e-mailom už existuje.' })
  if (!form.role) errors.push({ fieldId: 'ucet-uloha', message: 'Vyberte úlohu.' })
  if (form.password.length < minPasswordLength)
    errors.push({ fieldId: 'ucet-heslo', message: `Heslo musí mať aspoň ${minPasswordLength} znakov.` })
  return errors
}

/**
 * Účty (len administrátor): potvrdenie žiadostí z registrácie, úprava každého účtu v okne
 * (meno, e-mail, úloha, zablokovanie, nové heslo, odstránenie) a nový účet.
 * Pri žiadosti je predvolená úloha, o ktorú človek požiadal; administrátor ju môže pred potvrdením zmeniť.
 */
export function AccountsPage() {
  const accounts = useAccounts()
  const me = useCurrentAccount()
  const pending = accounts.filter(isPending)
  const others = accounts.filter((account) => !isPending(account))
  const [editing, setEditing] = useState<string | null>(null)
  const editedAccount = accounts.find((account) => account.email === editing)
  const [chosen, setChosen] = useState<Record<string, Role>>({})
  const [announcement, setAnnouncement] = useState('')
  const [form, setForm] = useState<Form>(emptyForm)
  const [errors, setErrors] = useState<FieldError[]>([])
  const [attempts, setAttempts] = useState(0)
  const [busy, setBusy] = useState(false)

  const errorFor = (fieldId: string) => errors.find((error) => error.fieldId === fieldId)?.message
  const set = (patch: Partial<Form>) => setForm((current) => ({ ...current, ...patch }))
  const roleOf = (account: Account) => chosen[account.email] ?? account.role

  const approve = (account: Account) => {
    approveAccount(account.email, roleOf(account))
    setAnnouncement(`Účet ${account.name} je potvrdený.`)
  }
  const reject = (account: Account) => {
    removeAccount(account.email)
    setAnnouncement(`Žiadosť ${account.name} je zamietnutá.`)
  }
  const finishEdit = (message: string) => {
    setEditing(null)
    setAnnouncement(message)
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const found = validate(form)
    setErrors(found)
    setAttempts((count) => count + 1)
    if (found.length || !form.role) return
    setBusy(true)
    await createAccount(form.name, form.email, form.role, form.password)
    setBusy(false)
    setAnnouncement(`Účet ${form.name.trim()} je vytvorený. Pošlite mu e-mail a heslo.`)
    setForm(emptyForm)
  }

  return (
    <Page title="Účty – Správa obsahu" className="admin-page accounts-page">
      <h1>Účty</h1>
      <p className="admin-page__lead">
        Potvrďte nové žiadosti o účet, zmeňte úlohu alebo vytvorte účet pre nového kolegu.
      </p>
      <p className="sr-only" role="status">{announcement}</p>

      <section className="accounts-page__section" aria-labelledby="ucty-ziadosti">
        <h2 id="ucty-ziadosti">Čakajú na potvrdenie ({pending.length})</h2>
        {pending.length === 0 ? (
          <p className="accounts-page__empty">Žiadne nové žiadosti.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr><th>Meno a e-mail</th><th>Úloha</th><th>Akcia</th></tr>
            </thead>
            <tbody>
              {pending.map((account) => (
                <tr key={account.email}>
                  <td>
                    <strong>{account.name}</strong>
                    <span className="admin-table__secondary">{account.email}</span>
                  </td>
                  <td data-label="Úloha">
                    <RoleSelect account={account} value={roleOf(account)} onChange={(role) => setChosen((current) => ({ ...current, [account.email]: role }))} />
                  </td>
                  <td data-label="Akcia">
                    <div className="accounts-page__actions">
                      <Hint text="Človek sa potom môže prihlásiť s vybranou úlohou">
                        <Button size="sm" onClick={() => approve(account)}>Potvrdiť</Button>
                      </Hint>
                      <Hint text="Žiadosť sa odstráni a účet nevznikne">
                        <Button size="sm" variant="secondary" className="danger-action" onClick={() => reject(account)}>Zamietnuť</Button>
                      </Hint>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="accounts-page__section" aria-labelledby="ucty-vsetky">
        <h2 id="ucty-vsetky">Všetky účty ({others.length})</h2>
        <table className="admin-table">
          <thead>
            <tr><th>Meno a e-mail</th><th>Úloha</th><th>Stav</th><th>Akcia</th></tr>
          </thead>
          <tbody>
            {others.map((account) => {
              const status = statusLabels[account.status ?? 'active']
              return (
                <tr key={account.email}>
                  <td>
                    <strong>{account.name}{account.email === me?.email && ' (vy)'}</strong>
                    <span className="admin-table__secondary">{account.email}</span>
                  </td>
                  <td data-label="Úloha">{roleLabels[account.role]}</td>
                  <td data-label="Stav"><Tag tone={status.tone}>{status.label}</Tag></td>
                  <td data-label="Akcia">
                    <Hint text="Meno, e-mail, úloha, heslo, zablokovanie alebo odstránenie">
                      <Button size="sm" variant="secondary" onClick={() => setEditing(account.email)}>
                        Upraviť<span className="sr-only"> účet {account.name}</span>
                      </Button>
                    </Hint>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>

      <section className="accounts-page__section" aria-labelledby="ucty-novy">
        <h2 id="ucty-novy">Vytvoriť účet</h2>
        <p className="admin-page__lead">Účet platí hneď. E-mail a heslo pošlite kolegovi.</p>
        <form className="accounts-page__form" onSubmit={submit} noValidate>
          {errors.length > 0 && <ErrorSummary errors={errors} focusKey={attempts} />}
          <Input
            id="ucet-meno"
            label="Meno a priezvisko"
            autoComplete="off"
            required
            value={form.name}
            onChange={(event) => set({ name: event.target.value })}
            variant={errorFor('ucet-meno') ? 'error' : 'default'}
            errorDescription={errorFor('ucet-meno')}
          />
          <Input
            id="ucet-email"
            type="email"
            label="E-mail"
            autoComplete="off"
            required
            value={form.email}
            onChange={(event) => set({ email: event.target.value })}
            variant={errorFor('ucet-email') ? 'error' : 'default'}
            errorDescription={errorFor('ucet-email')}
          />
          <Select
            id="ucet-uloha"
            label="Úloha"
            required
            placeholder="Vyberte úlohu"
            options={roleOptions}
            value={form.role}
            onValueChange={(role) => set({ role: role as Role })}
            variant={errorFor('ucet-uloha') ? 'error' : 'default'}
            errorDescription={errorFor('ucet-uloha')}
          />
          <PasswordInput
            id="ucet-heslo"
            label="Heslo"
            description={`Aspoň ${minPasswordLength} znakov.`}
            autoComplete="new-password"
            required
            value={form.password}
            onChange={(event) => set({ password: event.target.value })}
            variant={errorFor('ucet-heslo') ? 'error' : 'default'}
            errorDescription={errorFor('ucet-heslo')}
          />
          <Button type="submit" disabled={busy}>Vytvoriť účet</Button>
        </form>
      </section>
      <Dialog title="Upraviť účet" open={Boolean(editedAccount)} onClose={() => setEditing(null)} contentKey={editing ?? undefined}>
        {editedAccount && (
          <AccountEditor
            key={editedAccount.email}
            account={editedAccount}
            isSelf={editedAccount.email === me?.email}
            onDone={finishEdit}
            onCancel={() => setEditing(null)}
          />
        )}
      </Dialog>
    </Page>
  )
}
