import './MessageSuggestions.scss'
import { Hint } from '@/shared/ui'

type MessageSuggestionsProps = { items: string[]; onSelect: (text: string) => void }

/** Navrhnuté správy nad poľom chatu; klik správu hneď odošle. */
export function MessageSuggestions({ items, onSelect }: MessageSuggestionsProps) {
  return (
    <ul className="message-suggestions" aria-label="Navrhnuté správy">
      {items.map((text) => (
        <li key={text}>
          <Hint text="Odoslať túto správu chatbotovi" side="top">
            <button type="button" onClick={() => onSelect(text)}>{text}</button>
          </Hint>
        </li>
      ))}
    </ul>
  )
}
