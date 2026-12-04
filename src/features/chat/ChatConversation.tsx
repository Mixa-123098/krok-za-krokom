import { Button } from '@id-sk/react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Hint, Notice } from '@/shared/ui'
import { ChatInput } from './ChatInput'
import { ChatMessage } from './ChatMessage'
import { DocumentPhoto } from './DocumentPhoto'
import { MessageSuggestions } from './MessageSuggestions'
import { SuggestedSituation } from './SuggestedSituation'
import './ChatConversation.scss'

/** Vetvy rozhovoru podľa SDS prototypu: na čo sa chatbot dopytuje a akú situáciu navrhne. */
const topics = {
  document: { question: 'Vyzerá váš stratený doklad takto?', photo: true, slug: 'strata-dokladu-o-pobyte', title: 'Strata dokladu o pobyte' },
  stay: { question: 'Chcete zostať na Slovensku aj po skončení platnosti dokladu?', photo: false, slug: 'predlzenie-pobytu', title: 'Predĺženie pobytu' },
  doctor: { question: 'Ste bez zdravotného poistenia?', photo: false, slug: 'lekar-bez-poistenia', title: 'Lekár bez poistenia' },
}
type Topic = keyof typeof topics

const normalize = (text: string) => text.toLocaleLowerCase('sk').normalize('NFD').replace(/[̀-ͯ]/g, '')

/** Jednoduché rozpoznanie témy z voľného textu (simulácia); inak sa chatbot pýta na stratený doklad. */
function detectTopic(text: string): Topic {
  const words = normalize(text)
  if (/(pobyt|predlz|konci|skonc|platnost|viz)/.test(words)) return 'stay'
  if (/(lekar|poisten|chor|zdrav|osetr|nemocnic)/.test(words)) return 'doctor'
  return 'document'
}

type Attachment = 'photo' | 'yes-no' | 'suggestion' | 'support-choice'
type Message = { id: number; from: 'user' | 'bot'; text: string; attachment?: Attachment }
type Stage = 'intro' | 'question' | 'suggested' | 'retry' | 'support-choice'

const suggestions = ['Stratil som kartu s fotkou a adresou.', 'Končí sa mi pobyt', 'Potrebujem lekára']
const texts = {
  intro: 'Napíšte vlastnými slovami, čo sa stalo.',
  retry: 'Skúsme to inak. Môžete situáciu opísať inými slovami?',
  support: 'Zatiaľ sa nám nepodarilo nájsť riešenie. Chcete kontaktovať podporu, alebo to skúsite ešte raz?',
}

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
  const endRef = useRef<HTMLDivElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const started = useRef(false)
  const navigate = useNavigate()

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' })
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
    add({ from: 'user', text }, { from: 'bot', text: topics[next].question, attachment: topics[next].photo ? 'photo' : 'yes-no' })
    setDraft('')
    setStage('question')
  }

  const answerYes = () => {
    add({ from: 'user', text: 'Áno' }, { from: 'bot', text: '', attachment: 'suggestion' })
    setStage('suggested')
  }

  const answerNo = (text = 'Nie') => {
    if (noCount === 0) {
      add({ from: 'user', text }, { from: 'bot', text: texts.retry })
      setStage('retry')
    } else {
      add({ from: 'user', text }, { from: 'bot', text: texts.support, attachment: 'support-choice' })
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
      <Hint text="Ukážem vám postup pre túto situáciu" side="top">
        <Button variant="secondary" onClick={answerYes}>Áno</Button>
      </Hint>
      <Hint text={noCount === 0 ? 'Skúsime to inými slovami' : 'Ponúknem vám kontakt na podporu'} side="top">
        <Button variant="secondary" onClick={() => answerNo()}>Nie</Button>
      </Hint>
    </div>
  )

  return (
    <div className="chat-conversation" ref={rootRef}>
      <div className="chat-conversation__log" aria-live="polite">
        {stage === 'intro' && (
          <>
            <Notice title="Pomôžem nájsť situáciu.">Nedávam právne rady.</Notice>
            <ChatMessage from="bot">{texts.intro}</ChatMessage>
          </>
        )}
        {messages.map((message) => (
          <div key={message.id} className="chat-conversation__entry">
            {message.text && <ChatMessage from={message.from}>{message.text}</ChatMessage>}
            {message.attachment === 'photo' && <DocumentPhoto />}
            {(message.attachment === 'photo' || message.attachment === 'yes-no') && isLast(message) && stage === 'question' && yesNo}
            {message.attachment === 'suggestion' && (
              <SuggestedSituation
                title={topics[topic].title}
                onOpen={openSituation}
                onReject={isLast(message) ? () => answerNo('Nie je to ono') : undefined}
              />
            )}
            {message.attachment === 'support-choice' && isLast(message) && (
              <div className="chat-conversation__actions">
                <Hint text="Otvorí formulár; odpovieme e-mailom do 2 pracovných dní" side="top">
                  <Button onClick={onOpenSupport}>Kontaktovať podporu</Button>
                </Hint>
                <Hint text="Začať rozhovor odznova" side="top">
                  <Button variant="secondary" onClick={restart}>Skúsiť znova</Button>
                </Hint>
              </div>
            )}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {stage !== 'support-choice' && (
        <div className="chat-conversation__footer">
          {stage === 'intro' && !draft && <MessageSuggestions items={suggestions} onSelect={send} />}
          <ChatInput value={draft} onChange={setDraft} onSend={() => send(draft.trim())} />
        </div>
      )}
    </div>
  )
}
