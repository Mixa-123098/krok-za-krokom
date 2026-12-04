import type { ReactNode } from 'react'
import './Tag.scss'

export type TagTone = 'success' | 'warning' | 'error' | 'info' | 'neutral'

/** Štítok stavu (ID-SK ho v React balíku nemá): farba podľa stavu, text vždy hovorí aj bez farby. */
export function Tag({ tone, children }: { tone: TagTone; children: ReactNode }) {
  return <span className={`tag tag--${tone}`}>{children}</span>
}
