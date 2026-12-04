import { Button, Input } from '@id-sk/react'
import { SendHorizontal } from 'lucide-react'
import { Hint } from '@/shared/ui'
import type { FormEvent } from 'react'
import './ChatInput.scss'

type ChatInputProps = { value: string; onChange: (value: string) => void; onSend: () => void }

/** Pole chatu: prázdnu správu odoslať nemožno (tlačidlo je neaktívne). */
export function ChatInput({ value, onChange, onSend }: ChatInputProps) {
  const empty = !value.trim()

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!empty) onSend()
  }

  return (
    <form className="chat-input" onSubmit={submit}>
      <Input
        aria-label="Správa pre chatbota"
        data-autofocus
        placeholder="Napíšte správu"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <Hint text="Odoslať správu (Enter)" side="top">
        <Button type="submit" iconOnly aria-label="Odoslať správu" disabled={empty}>
          <SendHorizontal size={24} aria-hidden="true" />
        </Button>
      </Hint>
    </form>
  )
}
