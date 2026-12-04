import { type ReactNode, useState } from 'react'
import { SupportForm } from '@/features/support'
import { Dialog } from '@/shared/ui'
import { ChatContext, type ChatPlacement } from './chatContext'
import { ChatConversation } from './ChatConversation'

type View = 'chat' | 'support'

/** Meno chatbota podľa SDS prototypu. */
export const chatbotName = 'Pomocník Alex'

/** Poskytuje otvorenie chatu a formulára podpory všetkým stránkam a vykresľuje okno. */
export function ChatbotProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View | null>(null)
  const [placement, setPlacement] = useState<ChatPlacement>('modal')
  const close = () => setView(null)

  const openChat = (where: ChatPlacement = 'modal') => {
    setPlacement(where)
    setView('chat')
  }

  const openSupport = () => {
    setPlacement('modal')
    setView('support')
  }

  return (
    <ChatContext.Provider value={{ openChat, openSupport }}>
      {children}
      <Dialog
        title={view === 'support' ? 'Napíšte podpore' : chatbotName}
        open={view !== null}
        onClose={close}
        placement={view === 'chat' ? placement : 'modal'}
        contentKey={view ?? undefined}
      >
        {view === 'support' ? (
          <SupportForm onClose={close} />
        ) : (
          <ChatConversation onOpenSupport={openSupport} onClose={close} />
        )}
      </Dialog>
    </ChatContext.Provider>
  )
}
