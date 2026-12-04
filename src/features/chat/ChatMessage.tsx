import type { ReactNode } from 'react'
import { useTexts } from '@/shared/i18n'
import { chatTexts } from './texts'
import './ChatMessage.scss'

type ChatMessageProps = { from: 'user' | 'bot'; children: ReactNode }

/** Správa v chate: používateľ vpravo (svetlomodrá), chatbot vľavo (sivá). */
export function ChatMessage({ from, children }: ChatMessageProps) {
  const t = useTexts(chatTexts)
  return (
    <div className={`chat-message chat-message--${from}`}>
      <p className="chat-message__bubble">
        <span className="sr-only">{from === 'user' ? t.you : t.name}: </span>
        {children}
      </p>
    </div>
  )
}
