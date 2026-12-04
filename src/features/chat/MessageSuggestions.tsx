import { useTexts } from '@/shared/i18n'
import { Hint } from '@/shared/ui'
import { chatTexts } from './texts'
import './MessageSuggestions.scss'

type MessageSuggestionsProps = { items: string[]; onSelect: (text: string) => void }

/** Navrhnuté správy nad poľom chatu; klik správu hneď odošle. */
export function MessageSuggestions({ items, onSelect }: MessageSuggestionsProps) {
  const t = useTexts(chatTexts)
  return (
    <ul className="message-suggestions" aria-label={t.suggestionsLabel}>
      {items.map((text) => (
        <li key={text}>
          <Hint text={t.suggestionHint} side="top">
            <button type="button" onClick={() => onSelect(text)}>{text}</button>
          </Hint>
        </li>
      ))}
    </ul>
  )
}
