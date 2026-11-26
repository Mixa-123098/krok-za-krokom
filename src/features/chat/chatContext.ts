import { createContext, useContext } from 'react'

type ChatContextValue = {
  openChat: () => void
  openSupport: () => void
}

export const ChatContext = createContext<ChatContextValue>({
  openChat: () => undefined,
  openSupport: () => undefined,
})

export function useChatbot() {
  return useContext(ChatContext)
}
