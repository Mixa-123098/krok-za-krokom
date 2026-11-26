import { type ReactNode, useState } from 'react'
import { SupportForm } from '@/features/support'
import { Dialog } from '@/shared/ui'
import { ChatContext } from './chatContext'
import { ChatConversation } from './ChatConversation'

type View = 'chat' | 'support'

/** Poskytuje otvorenie chatu a formulára podpory všetkým stránkam a vykresľuje dialóg. */
export function ChatbotProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View | null>(null)
  const close = () => setView(null)

  return (
    <ChatContext.Provider value={{ openChat: () => setView('chat'), openSupport: () => setView('support') }}>
      {children}
      <Dialog title={view === 'support' ? 'Kontaktujte podporu' : 'Chatbot'} open={view !== null} onClose={close}>
        {view === 'support' ? (
          <SupportForm onClose={close} />
        ) : (
          <ChatConversation onOpenSupport={() => setView('support')} onClose={close} />
        )}
      </Dialog>
    </ChatContext.Provider>
  )
}
