import { Button } from '@id-sk/react'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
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
  damaged: { photo: false, slug: 'poskodenie-dokladu-o-pobyte' },
  passport: { photo: false, slug: 'strata-cestovneho-pasu' },
  insuranceCard: { photo: false, slug: 'strata-karty-poistenca' },
  stay: { photo: false, slug: 'predlzenie-pobytu' },
  studies: { photo: false, slug: 'prerusenie-studia' },
  doctor: { photo: false, slug: 'lekar-bez-poistenia' },
}
type Topic = keyof typeof topics

const normalize = (text: string) => text.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

// Kľúčové slová bez diakritiky (normalize odstráni aj й → и a ї → і).
const lost = /(strat|ukradl|odcudz|lost|lose|stolen|втрат|загуб|вкрал|викрал)/
const insurance = /(poisten|insur|страх)/
const passport = /(\bpas(u|om|y)?\b|cestovn|passport|паспорт)/
const damaged = /(poskod|zlomen|rozbit|zniceny|necitateln|damag|broken|unreadable|torn|пошкод|злам|зіпсов)/
const lostDocument = /(doklad|kart|preukaz|card|permit|document|документ|картк|посвідк)/
const studies = /(prerus|zanech|ukoncenie studia|koncim (so )?studi|interrupt|quit|drop out|stop studying|finish(ing)? (my )?stud|перерв|відрахув|кинув навчання|академвідпуст|завершую навчання)/
const stay = /(pobyt|predlz|konci|skonc|platnost|viz|stay|extend|expir|residence|visa|renew|перебув|продов|закінч|віз)/
const doctor = /(lekar|poisten|chor|zdrav|osetr|nemocnic|doctor|insur|sick|ill\b|health|hospital|лікар|страхув|хвор|здоров)/

/**
 * Jednoduché rozpoznanie témy z voľného textu (simulácia, slovensky, anglicky aj ukrajinsky).
 * Ak téma nesedí na žiadnu situáciu, chatbot to povie a nehádže odpoveď naslepo (null).
 */
function detectTopic(text: string): Topic | null {
  const words = normalize(text)
  if (lost.test(words) && insurance.test(words)) return 'insuranceCard'
  if (passport.test(words) && (lost.test(words) || !lostDocument.test(words))) return 'passport'
  if (damaged.test(words) && lostDocument.test(words)) return 'damaged'
  if (lost.test(words)) return 'document'
  if (studies.test(words)) return 'studies'
  if (stay.test(words)) return 'stay'
  if (doctor.test(words)) return 'doctor'
  return null
}

type Attachment = 'photo' | 'yes-no' | 'suggestion' | 'support-choice' | 'situation-list'
/** Texty chatbota a odpovede tlačidlami sa ukladajú ako kľúč, aby sa po zmene jazyka preložili aj staršie správy. */
type Phrase = 'question' | 'retry' | 'support' | 'yes' | 'no' | 'notIt' | 'unknown'
/** Téma sa ukladá do správy, aby staršia otázka nezmenila text, keď sa používateľ opýta na niečo iné. */
type Message = { id: number; from: 'user' | 'bot'; text?: string; phrase?: Phrase; attachment?: Attachment; topic?: Topic }
type Stage = 'intro' | 'question' | 'suggested' | 'retry' | 'support-choice' | 'unknown'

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
  const phraseText = (message: Message) =>
    message.phrase === 'question' ? t.questions[message.topic ?? topic] : t[message.phrase ?? 'retry']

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
      stage === 'retry' || stage === 'intro' || stage === 'unknown'
        ? root.querySelector<HTMLElement>('[data-autofocus]')
        : Array.from(root.querySelectorAll('.chat-conversation__entry')).at(-1)?.querySelector<HTMLElement>('button')
    target?.focus({ preventScroll: true })
  }, [messages, stage])

  const add = (...items: Omit<Message, 'id'>[]) =>
    setMessages((current) => [...current, ...items.map((item, index) => ({ ...item, id: current.length + index }))])

  const send = (text: string) => {
    if (!text) return
    const next = detectTopic(text)
    setDraft('')
    if (!next) {
      add({ from: 'user', text }, { from: 'bot', phrase: 'unknown', attachment: 'situation-list' })
      setStage('unknown')
      return
    }
    setTopic(next)
    add({ from: 'user', text }, { from: 'bot', phrase: 'question', topic: next, attachment: topics[next].photo ? 'photo' : 'yes-no' })
    setStage('question')
  }

  const answerYes = () => {
    add({ from: 'user', phrase: 'yes' }, { from: 'bot', attachment: 'suggestion', topic })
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

  const openSituation = (slug: string) => {
    onClose()
    navigate(`/situacia/${slug}`)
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
              <ChatMessage from={message.from}>{message.phrase ? phraseText(message) : message.text}</ChatMessage>
            )}
            {message.attachment === 'photo' && <DocumentPhoto />}
            {(message.attachment === 'photo' || message.attachment === 'yes-no') && isLast(message) && stage === 'question' && yesNo}
            {message.attachment === 'situation-list' && (
              <div className="chat-conversation__situations">
                <ul>
                  {situations
                    .filter((situation) => situation.ready)
                    .map((situation) => (
                      <li key={situation.slug}>
                        <Link to={`/situacia/${situation.slug}`} onClick={onClose}>{situation.title}</Link>
                      </li>
                    ))}
                </ul>
                <p>{t.unknownSupport}</p>
                {isLast(message) && (
                  <Hint text={t.contactSupportHint} side="top">
                    <Button variant="secondary" onClick={onOpenSupport}>{t.contactSupport}</Button>
                  </Hint>
                )}
              </div>
            )}
            {message.attachment === 'suggestion' && (
              <SuggestedSituation
                title={situations.find((situation) => situation.slug === topics[message.topic ?? topic].slug)?.title ?? ''}
                onOpen={() => openSituation(topics[message.topic ?? topic].slug)}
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
