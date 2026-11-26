import { createContext, useContext } from 'react'

type ChatContextValue = { openChat: () => void }

export const ChatContext = createContext<ChatContextValue>({ openChat: () => undefined })

export function useChatbot() {
  return useContext(ChatContext)
}
