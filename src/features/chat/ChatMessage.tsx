import type { ReactNode } from 'react'
import './ChatMessage.scss'

type ChatMessageProps = { from: 'user' | 'bot'; children: ReactNode }

/** Správa v chate: používateľ vpravo (svetlomodrá), chatbot vľavo (sivá). */
export function ChatMessage({ from, children }: ChatMessageProps) {
  return (
    <div className={`chat-message chat-message--${from}`}>
      <p className="chat-message__bubble">
        <span className="sr-only">{from === 'user' ? 'Vy: ' : 'Pomocník Alex: '}</span>
        {children}
      </p>
    </div>
  )
}
