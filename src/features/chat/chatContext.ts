import { createContext, useContext } from 'react'

/** corner: malé okno v rohu stránky (z plávajúceho tlačidla), modal: okno v strede (z „Nič sme nenašli“). */
export type ChatPlacement = 'corner' | 'modal'

type ChatContextValue = {
  openChat: (placement?: ChatPlacement) => void
  openSupport: () => void
}

export const ChatContext = createContext<ChatContextValue>({
  openChat: () => undefined,
  openSupport: () => undefined,
})

export function useChatbot() {
  return useContext(ChatContext)
}
