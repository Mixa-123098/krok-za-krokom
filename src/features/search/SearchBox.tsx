import { Button, Input } from '@id-sk/react'
import { Search, X } from 'lucide-react'
import { Hint } from '@/shared/ui'
import { type FocusEvent, type FormEvent, type KeyboardEvent, useId, useRef, useState } from 'react'
import type { Situation } from '@/data/situations'
import { useTexts } from '@/shared/i18n'
import { matchParts } from './searchSituations'
import { searchTexts } from './texts'
import './SearchBox.scss'

type SearchBoxProps = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  /** Návrhy pod poľom, keď je niečo napísané (len na úvodnej stránke). */
  suggestions?: Situation[]
  /** Časté situácie pod prázdnym poľom vo fokuse (len na úvodnej stránke). */
  frequent?: Situation[]
  onSuggestionSelect?: (situation: Situation) => void
  /** Keď je zadané, vyplnené pole má vpravo krížik na vymazanie namiesto lupy (stránka výsledkov). */
  onClear?: () => void
}

/**
 * Pole vyhľadávania podľa SDS prototypu, v jazyku ID-SK.
 * Prázdne: lupa vľavo je len značka. Vyplnené: lupa vpravo odošle hľadanie,
 * na stránke výsledkov je tam krížik na vymazanie (hľadá sa klávesom Enter).
 */
export function SearchBox({ value, onChange, onSubmit, suggestions = [], frequent = [], onSuggestionSelect, onClear }: SearchBoxProps) {
  const [open, setOpen] = useState(false)
  const t = useTexts(searchTexts)
  const inputRef = useRef<HTMLInputElement>(null)
  const listId = useId()
  const filled = value.trim().length > 0
  const items = filled ? suggestions : frequent
  const showList = open && items.length > 0

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (filled) onSubmit()
  }

  // Zoznam zostane otvorený, kým je fokus v poli alebo v návrhoch.
  const closeIfOutside = (event: FocusEvent<HTMLFormElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false)
  }

  // Klávesnica: šípky prechádzajú medzi poľom a návrhmi, Esc zoznam zavrie a vráti fokus do poľa.
  const handleKeys = (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.key === 'Escape' && showList) {
      setOpen(false)
      inputRef.current?.focus()
      return
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    if (!showList) {
      if (event.key === 'ArrowDown' && items.length) setOpen(true)
      return
    }
    const options = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('.search-box__suggestions button'))
    const current = options.indexOf(document.activeElement as HTMLButtonElement)
    const next = event.key === 'ArrowDown' ? Math.min(current + 1, options.length - 1) : current - 1
    event.preventDefault()
    if (next < 0) inputRef.current?.focus()
    else options[next]?.focus()
  }

  const clear = () => {
    onClear?.()
    inputRef.current?.focus()
  }

  return (
    <form
      className="search-box"
      role="search"
      onSubmit={submit}
      onFocus={() => setOpen(true)}
      onBlur={closeIfOutside}
      onKeyDown={handleKeys}
    >
      <div className={filled ? 'search-box__field search-box__field--filled' : 'search-box__field'}>
        {!filled && <Search className="search-box__icon" size={24} aria-hidden="true" />}
        <Input
          ref={inputRef}
          type="search"
          aria-label={t.fieldLabel}
          // Pole s návrhmi pod ním (vzor combobox): čítačka oznámi, či je zoznam návrhov otvorený.
          role="combobox"
          aria-autocomplete="list"
          aria-controls={showList ? listId : undefined}
          aria-expanded={showList}
          placeholder={t.placeholder}
          autoComplete="off"
          value={value}
          onChange={(event) => {
            onChange(event.target.value)
            setOpen(true)
          }}
        />
        {filled &&
          (onClear ? (
            <Hint text={t.clearHint}>
              <Button type="button" variant="tertiary" iconOnly aria-label={t.clear} className="search-box__action" onClick={clear}>
                <X size={24} aria-hidden="true" />
              </Button>
            </Hint>
          ) : (
            <Hint text={t.search}>
              <Button type="submit" variant="tertiary" iconOnly aria-label={t.search} className="search-box__action">
                <Search size={24} aria-hidden="true" />
              </Button>
            </Hint>
          ))}
      </div>
      {showList && (
        <div className="search-box__suggestions" id={listId}>
          {!filled && <p className="search-box__suggestions-title">{t.frequent}</p>}
          <ul aria-label={filled ? t.suggestions : t.frequent}>
            {items.map((situation) => (
              <li key={situation.slug}>
                <button type="button" onClick={() => onSuggestionSelect?.(situation)}>
                  {filled
                    ? matchParts(situation.title, value).map((part, index) =>
                        part.match ? <strong key={index}>{part.text}</strong> : part.text,
                      )
                    : situation.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </form>
  )
}
