import { Button, Input } from '@id-sk/react'
import { Search } from 'lucide-react'
import type { FormEvent } from 'react'
import type { Situation } from '@/data/situations'
import './SearchBox.scss'

type SearchBoxProps = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  /** Návrhy situácií pod poľom (len na úvodnej stránke). */
  suggestions?: Situation[]
  onSuggestionSelect?: (situation: Situation) => void
}

/**
 * Pole vyhľadávania. Prázdne: lupa vľavo je len značka a odoslať sa nedá.
 * Vyplnené: lupa vpravo je tlačidlo Hľadať.
 */
export function SearchBox({ value, onChange, onSubmit, suggestions = [], onSuggestionSelect }: SearchBoxProps) {
  const filled = value.trim().length > 0

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (filled) onSubmit()
  }

  return (
    <form className="search-box" role="search" onSubmit={submit}>
      <div className={filled ? 'search-box__field search-box__field--filled' : 'search-box__field'}>
        {!filled && <Search className="search-box__icon" size={24} aria-hidden="true" />}
        <Input
          type="search"
          aria-label="Vyhľadať životnú situáciu"
          placeholder="Napríklad: strata dokladu o pobyte"
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        {filled && (
          <Button type="submit" iconOnly aria-label="Hľadať" className="search-box__submit">
            <Search size={24} aria-hidden="true" />
          </Button>
        )}
      </div>
      {suggestions.length > 0 && (
        <ul className="search-box__suggestions" aria-label="Návrhy">
          {suggestions.map((situation) => (
            <li key={situation.slug}>
              <button type="button" onClick={() => onSuggestionSelect?.(situation)}>
                {situation.title}
              </button>
            </li>
          ))}
        </ul>
      )}
    </form>
  )
}
