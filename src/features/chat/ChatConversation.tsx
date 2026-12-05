import { Button } from '@id-sk/react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSituations } from '@/data/contentStore'
import { useTexts } from '@/shared/i18n'
import { Hint, Notice } from '@/shared/ui'
import { ChatInput } from './ChatInput'
import { ChatMessage } from './ChatMessage'
import { DocumentPhoto } from './DocumentPhoto'
import { MessageSuggestions } from './MessageSuggestions'
import { SuggestedSituation } from './SuggestedSituation'
import { chatTexts } from './texts'
import './ChatConversation.scss'

/** Vetvy rozhovoru podľa SDS prototypu: akú situáciu chatbot navrhne a či ukáže fotku dokladu. */
const topics = {
  document: { photo: true, slug: 'strata-dokladu-o-pobyte' },
  stay: { photo: false, slug: 'predlzenie-pobytu' },
  doctor: { photo: false, slug: 'lekar-bez-poistenia' },
}
type Topic = keyof typeof topics

const normalize = (text: string) => text.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

/**
 * Jednoduché rozpoznanie témy z voľného textu (simulácia, slovensky, anglicky aj ukrajinsky);
 * inak sa chatbot pýta na stratený doklad.
 */
function detectTopic(text: string): Topic {
  const words = normalize(text)
  if (/(pobyt|predlz|konci|skonc|platnost|viz|stay|extend|expir|residence|visa|перебув|продов|закінч|віз)/.test(words)) return 'stay'
  if (/(lekar|poisten|chor|zdrav|osetr|nemocnic|doctor|insur|sick|health|hospital|лікар|страхув|хвор|здоров)/.test(words)) return 'doctor'
  return 'document'
}

type Attachment = 'photo' | 'yes-no' | 'suggestion' | 'support-choice'
/** Texty chatbota a odpovede tlačidlami sa ukladajú ako kľúč, aby sa po zmene jazyka preložili aj staršie správy. */
type Phrase = 'question' | 'retry' | 'support' | 'yes' | 'no' | 'notIt'
type Message = { id: number; from: 'user' | 'bot'; text?: string; phrase?: Phrase; attachment?: Attachment }
type Stage = 'intro' | 'question' | 'suggested' | 'retry' | 'support-choice'

type ChatConversationProps = {
  onOpenSupport: () => void
  onClose: () => void
}

/**
 * Rozhovor s chatbotom podľa SDS: chatbot sa podľa správy dopytuje (pri doklade hneď s fotkou),
 * Áno → navrhnutá situácia, prvé Nie → skúsiť inými slovami, druhé Nie → podpora alebo znova.
 */
export function ChatConversation({ onOpenSupport, onClose }: ChatConversationProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [stage, setStage] = useState<Stage>('intro')
  const [topic, setTopic] = useState<Topic>('document')
  const [noCount, setNoCount] = useState(0)
  const [draft, setDraft] = useState('')
  const logRef = useRef<HTMLDivElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const started = useRef(false)
  const navigate = useNavigate()
  const t = useTexts(chatTexts)
  const situations = useSituations()
  const phraseText = (phrase: Phrase) => (phrase === 'question' ? t.questions[topic] : t[phrase])

  // Nová správa: posunie sa len zoznam správ (pole na písanie stojí na mieste).
  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [messages])

  // Klávesnica: po odpovedi chatbota fokus na prvú možnosť odpovede (Áno, Otvoriť postup, Kontaktovať podporu),
  // pri „Skúsme to inak“ späť do poľa správy.
  useEffect(() => {
    const root = rootRef.current
    // Pri otvorení okna fokus nastaví Dialog (data-autofocus); tu len pri zmene rozhovoru.
    if (!started.current) {
      started.current = true
      return
    }
    if (!root) return
    const target =
      stage === 'retry' || stage === 'intro'
        ? root.querySelector<HTMLElement>('[data-autofocus]')
        : Array.from(root.querySelectorAll('.chat-conversation__entry')).at(-1)?.querySelector<HTMLElement>('button')
    target?.focus({ preventScroll: true })
  }, [messages, stage])

  const add = (...items: Omit<Message, 'id'>[]) =>
    setMessages((current) => [...current, ...items.map((item, index) => ({ ...item, id: current.length + index }))])

  const send = (text: string) => {
    const next = detectTopic(text)
    setTopic(next)
    add({ from: 'user', text }, { from: 'bot', phrase: 'question', attachment: topics[next].photo ? 'photo' : 'yes-no' })
    setDraft('')
    setStage('question')
  }

  const answerYes = () => {
    add({ from: 'user', phrase: 'yes' }, { from: 'bot', attachment: 'suggestion' })
    setStage('suggested')
  }

  const answerNo = (phrase: Phrase = 'no') => {
    if (noCount === 0) {
      add({ from: 'user', phrase }, { from: 'bot', phrase: 'retry' })
      setStage('retry')
    } else {
      add({ from: 'user', phrase }, { from: 'bot', phrase: 'support', attachment: 'support-choice' })
      setStage('support-choice')
    }
    setNoCount((count) => count + 1)
  }

  const restart = () => {
    setMessages([])
    setNoCount(0)
    setStage('intro')
  }

  const openSituation = () => {
    onClose()
    navigate(`/situacia/${topics[topic].slug}`)
  }

  const isLast = (message: Message) => message.id === messages.length - 1
  const yesNo = (
    <div className="chat-conversation__actions">
      <Hint text={t.yesHint} side="top">
        <Button variant="secondary" onClick={answerYes}>{t.yes}</Button>
      </Hint>
      <Hint text={noCount === 0 ? t.noHint : t.noSupportHint} side="top">
        <Button variant="secondary" onClick={() => answerNo()}>{t.no}</Button>
      </Hint>
    </div>
  )

  return (
    <div className="chat-conversation" ref={rootRef}>
      <div className="chat-conversation__log" aria-live="polite" ref={logRef}>
        {stage === 'intro' && (
          <>
            <Notice title={t.noticeTitle}>{t.notice}</Notice>
            <ChatMessage from="bot">{t.intro}</ChatMessage>
          </>
        )}
        {messages.map((message) => (
          <div key={message.id} className="chat-conversation__entry">
            {(message.text || message.phrase) && (
              <ChatMessage from={message.from}>{message.phrase ? phraseText(message.phrase) : message.text}</ChatMessage>
            )}
            {message.attachment === 'photo' && <DocumentPhoto />}
            {(message.attachment === 'photo' || message.attachment === 'yes-no') && isLast(message) && stage === 'question' && yesNo}
            {message.attachment === 'suggestion' && (
              <SuggestedSituation
                title={situations.find((situation) => situation.slug === topics[topic].slug)?.title ?? ''}
                onOpen={openSituation}
                onReject={isLast(message) ? () => answerNo('notIt') : undefined}
              />
            )}
            {message.attachment === 'support-choice' && isLast(message) && (
              <div className="chat-conversation__actions">
                <Hint text={t.contactSupportHint} side="top">
                  <Button onClick={onOpenSupport}>{t.contactSupport}</Button>
                </Hint>
                <Hint text={t.tryAgainHint} side="top">
                  <Button variant="secondary" onClick={restart}>{t.tryAgain}</Button>
                </Hint>
              </div>
            )}
          </div>
        ))}
      </div>

      {stage !== 'support-choice' && (
        <div className="chat-conversation__footer">
          {stage === 'intro' && !draft && <MessageSuggestions items={t.suggestions} onSelect={send} />}
          <ChatInput value={draft} onChange={setDraft} onSend={() => send(draft.trim())} />
        </div>
      )}
    </div>
  )
}
