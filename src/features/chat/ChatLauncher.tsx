import { Button } from '@id-sk/react'
import { MessageCircle } from 'lucide-react'
import { useTexts } from '@/shared/i18n'
import { Hint } from '@/shared/ui'
import { type ChatPlacement, useChatbot } from './chatContext'
import { chatTexts } from './texts'
import './ChatLauncher.scss'

/** Tlačidlo, ktoré otvorí chat. */
export function AskChatbotButton({ placement = 'modal' }: { placement?: ChatPlacement }) {
  const { openChat } = useChatbot()
  const t = useTexts(chatTexts)
  return (
    <Hint text={t.askHint} side="top">
      <Button onClick={() => openChat(placement)} rightIcon={<MessageCircle size={20} aria-hidden="true" />}>
        {t.ask}
      </Button>
    </Hint>
  )
}

/**
 * Vstup do chatu v pravom dolnom rohu obrazovky: len tlačidlo s textom a ikonou (NN/g Chat UX: vpravo dole,
 * kontrastné, text namiesto samotnej ikony; slovo „chatbot“ hovorí, že odpovedá program).
 */
export function ChatLauncher() {
  const t = useTexts(chatTexts)
  return (
    <aside className="chat-launcher" aria-label={t.launcherLabel}>
      <AskChatbotButton placement="corner" />
    </aside>
  )
}
