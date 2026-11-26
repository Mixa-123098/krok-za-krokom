import { Button, Input, SearchIcon } from '@id-sk/react'
import type { FormEvent } from 'react'
import './SearchBox.css'

type SearchBoxProps = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  large?: boolean
  autoFocus?: boolean
}

export function SearchBox({ value, onChange, onSubmit, large, autoFocus }: SearchBoxProps) {
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (value.trim()) onSubmit()
  }

  return (
    <form className={large ? 'search-box search-large' : 'search-box'} onSubmit={submit} role="search">
      <Input
        aria-label="Vyhľadať životnú situáciu"
        placeholder="Napríklad: strata dokladu o pobyte"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoFocus={autoFocus}
      />
      <Button type="submit" iconOnly aria-label="Hľadať" disabled={!value.trim()}>
        <SearchIcon />
      </Button>
    </form>
  )
}
