import './MessageSuggestions.scss'

type MessageSuggestionsProps = { items: string[]; onSelect: (text: string) => void }

/** Navrhnuté správy nad poľom chatu; klik správu hneď odošle. */
export function MessageSuggestions({ items, onSelect }: MessageSuggestionsProps) {
  return (
    <ul className="message-suggestions" aria-label="Navrhnuté správy">
      {items.map((text) => (
        <li key={text}>
          <button type="button" onClick={() => onSelect(text)}>{text}</button>
        </li>
      ))}
    </ul>
  )
}
