import { Button, Input, Radio, RadioGroup } from '@id-sk/react'
import { Trash2 } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import {
  type Account,
  type AccountStatus,
  removeAccount,
  type Role,
  roleLabels,
  updateAccount,
} from '@/data/accountStore'
import { ErrorSummary, type FieldError, Hint, Notice, PasswordInput } from '@/shared/ui'
import { emailPattern, minPasswordLength, roleOptions, statusLabels } from './accountLabels'

const editableStatuses: AccountStatus[] = ['active', 'blocked']

type Props = {
  account: Account
  /** Vlastný účet: bez zmeny úlohy, stavu a odstránenia, aby sa administrátor nezamkol. */
  isSelf: boolean
  onDone: (message: string) => void
  onCancel: () => void
}

/**
 * Úprava účtu administrátorom (v okne): meno, e-mail, úloha, stav (aktívny alebo zablokovaný), nové heslo
 * a odstránenie účtu s potvrdením.
 */
export function AccountEditor({ account, isSelf, onDone, onCancel }: Props) {
  const [name, setName] = useState(account.name)
  const [email, setEmail] = useState(account.email)
  const [role, setRole] = useState<Role>(account.role)
  const [status, setStatus] = useState<AccountStatus>(account.status === 'blocked' ? 'blocked' : 'active')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FieldError[]>([])
  const [attempts, setAttempts] = useState(0)
  const [busy, setBusy] = useState(false)
  const [confirmRemove, setConfirmRemove] = useState(false)

  const errorFor = (fieldId: string) => errors.find((error) => error.fieldId === fieldId)?.message

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const found: FieldError[] = []
    if (!name.trim()) found.push({ fieldId: 'upravit-meno', message: 'Zadajte meno a priezvisko.' })
    if (!email.trim()) found.push({ fieldId: 'upravit-email', message: 'Zadajte e-mail.' })
    else if (!emailPattern.test(email.trim()))
      found.push({ fieldId: 'upravit-email', message: 'Zadajte e-mail v správnom tvare, napríklad meno@gmail.com.' })
    if (password && password.length < minPasswordLength)
      found.push({ fieldId: 'upravit-heslo', message: `Heslo musí mať aspoň ${minPasswordLength} znakov.` })
    if (!found.length) {
      setBusy(true)
      const saved = await updateAccount(account.email, { name, email, role, status, password: password || undefined })
      setBusy(false)
      if (saved) {
        onDone(`Zmeny účtu ${name.trim()} sú uložené.`)
        return
      }
      found.push({ fieldId: 'upravit-email', message: 'Účet s týmto e-mailom už existuje.' })
    }
    setErrors(found)
    setAttempts((count) => count + 1)
  }

  const remove = () => {
    removeAccount(account.email)
    onDone(`Účet ${account.name} je odstránený.`)
  }

  return (
    <form className="account-editor" onSubmit={submit} noValidate>
      {errors.length > 0 && <ErrorSummary errors={errors} focusKey={attempts} />}
      <Input
        id="upravit-meno"
        data-autofocus
        label="Meno a priezvisko"
        autoComplete="off"
        required
        value={name}
        onChange={(event) => setName(event.target.value)}
        variant={errorFor('upravit-meno') ? 'error' : 'default'}
        errorDescription={errorFor('upravit-meno')}
      />
      <Input
        id="upravit-email"
        type="email"
        label="E-mail"
        autoComplete="off"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        variant={errorFor('upravit-email') ? 'error' : 'default'}
        errorDescription={errorFor('upravit-email')}
      />
      {/* Prepínače, nie rozbaľovací zoznam: zoznam ID-SK sa otvára mimo modálneho okna a myšou sa nedal vybrať. */}
      <RadioGroup legend="Úloha" hint={isSelf ? 'Svoju úlohu nemôžete zmeniť.' : undefined}>
        {roleOptions.map((option) => (
          <Radio
            key={option.value}
            id={`upravit-uloha-${option.value}`}
            name="upravit-uloha"
            label={option.label}
            disabled={isSelf}
            checked={role === option.value}
            onChange={() => setRole(option.value)}
          />
        ))}
      </RadioGroup>
      <RadioGroup
        legend="Stav účtu"
        hint={isSelf ? 'Svoj účet nemôžete zablokovať.' : 'Zablokovaný účet sa nedá použiť na prihlásenie.'}
      >
        {editableStatuses.map((value) => (
          <Radio
            key={value}
            id={`upravit-stav-${value}`}
            name="upravit-stav"
            label={statusLabels[value].label}
            disabled={isSelf}
            checked={status === value}
            onChange={() => setStatus(value)}
          />
        ))}
      </RadioGroup>
      <PasswordInput
        id="upravit-heslo"
        label="Nové heslo"
        description={`Nechajte prázdne, ak heslo nemeníte. Aspoň ${minPasswordLength} znakov.`}
        autoComplete="new-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        variant={errorFor('upravit-heslo') ? 'error' : 'default'}
        errorDescription={errorFor('upravit-heslo')}
      />
      <div className="account-editor__actions">
        <Button type="submit" disabled={busy}>Uložiť zmeny</Button>
        <Button type="button" variant="secondary" onClick={onCancel}>Zrušiť</Button>
      </div>

      {!isSelf && (
        <div className="account-editor__danger">
          {confirmRemove ? (
            <>
              <Notice title="Naozaj odstrániť účet?" tone="error">
                {account.name} ({roleLabels[account.role]}) sa už neprihlási. Odstránenie sa nedá vrátiť.
              </Notice>
              <div className="account-editor__actions">
                <Button type="button" className="danger-action danger-action--filled" onClick={remove}>Áno, odstrániť</Button>
                <Button type="button" variant="tertiary" onClick={() => setConfirmRemove(false)}>Nie, ponechať</Button>
              </div>
            </>
          ) : (
            <Hint text="Pred odstránením sa ešte spýtame">
              <Button type="button" variant="secondary" className="danger-action" onClick={() => setConfirmRemove(true)}>
                <Trash2 size={18} aria-hidden="true" />
                Odstrániť účet
              </Button>
            </Hint>
          )}
        </div>
      )}
    </form>
  )
}
