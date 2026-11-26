import { Button } from '@id-sk/react'
import { useChatbot } from './Chatbot'

export function ChatLauncher({ prompt = 'Neviete, ako sa to volá?' }: { prompt?: string }) {
  const { openChat } = useChatbot()
  return (
    <aside className="chat-launcher">
      <p>{prompt}</p>
      <Button onClick={openChat} leftIcon="◯">Opýtajte sa chatbota</Button>
    </aside>
  )
}
