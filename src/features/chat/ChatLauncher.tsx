import { Button } from '@id-sk/react'
import { useEffect, useRef } from 'react'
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

/** Vstup do chatu v pravom dolnom rohu stránky. */
export function ChatLauncher({ prompt }: { prompt?: string }) {
  const t = useTexts(chatTexts)
  const ref = useRef<HTMLElement>(null)

  // Keď sa pri posúvaní objaví pätička, karta sa zdvihne nad ňu: nikdy ju neprekrýva
  // a je jasné, že chatbot nie je súčasťou pätičky.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      // Na mobile je pätička skrytá (výška 0), vtedy karta zostáva dole.
      const box = document.querySelector('.site-footer')?.getBoundingClientRect()
      const lift = box?.height ? Math.max(0, window.innerHeight - box.top) : 0
      ref.current?.style.setProperty('--chat-lift', `${lift}px`)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <aside ref={ref} className="chat-launcher" aria-label={t.launcherLabel}>
      <p>{prompt ?? t.launcherPrompt}</p>
      <AskChatbotButton placement="corner" />
    </aside>
  )
}
