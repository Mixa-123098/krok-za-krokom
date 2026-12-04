import { Button } from '@id-sk/react'
import { MessageCircle } from 'lucide-react'
import { type ChatPlacement, useChatbot } from './chatContext'
import './ChatLauncher.scss'
import { Hint } from '@/shared/ui'

/** Tlačidlo, ktoré otvorí chat. */
export function AskChatbotButton({ placement = 'modal' }: { placement?: ChatPlacement }) {
  const { openChat } = useChatbot()
  return (
    <Hint text="Pomôže vám nájsť postup, aj keď neviete, ako sa vaša situácia volá" side="top">
      <Button onClick={() => openChat(placement)} rightIcon={<MessageCircle size={20} aria-hidden="true" />}>
        Opýtajte sa chatbota
      </Button>
    </Hint>
  )
}

/** Vstup do chatu v pravom dolnom rohu stránky. */
export function ChatLauncher({ prompt = 'Neviete, ako sa to volá?' }: { prompt?: string }) {
  return (
    <aside className="chat-launcher" aria-label="Chatbot">
      <p>{prompt}</p>
      <AskChatbotButton placement="corner" />
    </aside>
  )
}
