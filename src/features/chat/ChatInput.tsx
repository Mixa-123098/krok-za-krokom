import { Button, Input } from '@id-sk/react'
import { SendHorizontal } from 'lucide-react'
import { useTexts } from '@/shared/i18n'
import { Hint } from '@/shared/ui'
import { chatTexts } from './texts'
import type { FormEvent } from 'react'
import './ChatInput.scss'

type ChatInputProps = { value: string; onChange: (value: string) => void; onSend: () => void }

/** Pole chatu: prázdnu správu odoslať nemožno (tlačidlo je neaktívne). */
export function ChatInput({ value, onChange, onSend }: ChatInputProps) {
  const t = useTexts(chatTexts)
  const empty = !value.trim()

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!empty) onSend()
  }

  return (
    <form className="chat-input" onSubmit={submit}>
      <Input
        aria-label={t.inputLabel}
        data-autofocus
        placeholder={t.inputPlaceholder}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <Hint text={t.sendHint} side="top">
        <Button type="submit" iconOnly aria-label={t.send} disabled={empty}>
          <SendHorizontal size={24} aria-hidden="true" />
        </Button>
      </Hint>
    </form>
  )
}
