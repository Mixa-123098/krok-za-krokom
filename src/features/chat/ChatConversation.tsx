import { Button } from '@id-sk/react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChatInput } from './ChatInput'
import { ChatMessage } from './ChatMessage'
import { DocumentPhoto } from './DocumentPhoto'
import { MessageSuggestions } from './MessageSuggestions'
import { SuggestedSituation } from './SuggestedSituation'
import './ChatConversation.scss'

type Attachment = 'photo' | 'suggestion' | 'support-choice'
type Message = { id: number; from: 'user' | 'bot'; text: string; attachment?: Attachment }
type Stage = 'intro' | 'question' | 'suggested' | 'retry' | 'support-choice'

const suggestions = ['Stratil som kartu s fotkou a adresou.', 'Končí sa mi pobyt', 'Potrebujem lekára']
const texts = {
  intro: 'Opíšte vlastnými slovami, čo sa vám stalo. Pomôžem vám nájsť správny postup.',
  question: 'Vyzerá váš stratený doklad takto?',
  retry: 'Skúsme to inak. Môžete situáciu opísať inými slovami?',
  support: 'Vašu situáciu sa mi zatiaľ nepodarilo nájsť. Chcete napísať podpore, alebo to skúsiť znova?',
}

type ChatConversationProps = {
  onOpenSupport: () => void
  onClose: () => void
}

/** Rozhovor s chatbotom: otázka s fotkou dokladu, Áno → navrhnutá situácia, dvakrát Nie → podpora. */
export function ChatConversation({ onOpenSupport, onClose }: ChatConversationProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [stage, setStage] = useState<Stage>('intro')
  const [noCount, setNoCount] = useState(0)
  const [draft, setDraft] = useState('')
  const endRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' })
  }, [messages])

  const add = (...items: Omit<Message, 'id'>[]) =>
    setMessages((current) => [...current, ...items.map((item, index) => ({ ...item, id: current.length + index }))])

  const send = (text: string) => {
    add({ from: 'user', text }, { from: 'bot', text: texts.question, attachment: 'photo' })
    setDraft('')
    setStage('question')
  }

  const answerYes = () => {
    add({ from: 'user', text: 'Áno' }, { from: 'bot', text: '', attachment: 'suggestion' })
    setStage('suggested')
  }

  const answerNo = () => {
    if (noCount === 0) {
      add({ from: 'user', text: 'Nie' }, { from: 'bot', text: texts.retry })
      setStage('retry')
    } else {
      add({ from: 'user', text: 'Nie' }, { from: 'bot', text: texts.support, attachment: 'support-choice' })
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
    navigate('/situacia/strata-dokladu-o-pobyte')
  }

  const isLast = (message: Message) => message.id === messages.length - 1

  return (
    <div className="chat-conversation">
      <div className="chat-conversation__log" aria-live="polite">
        {stage === 'intro' && <ChatMessage from="bot">{texts.intro}</ChatMessage>}
        {messages.map((message) => (
          <div key={message.id} className="chat-conversation__entry">
            {message.text && <ChatMessage from={message.from}>{message.text}</ChatMessage>}
            {message.attachment === 'photo' && (
              <>
                <DocumentPhoto />
                {isLast(message) && stage === 'question' && (
                  <div className="chat-conversation__actions">
                    <Button variant="secondary" onClick={answerYes}>Áno</Button>
                    <Button variant="secondary" onClick={answerNo}>Nie</Button>
                  </div>
                )}
              </>
            )}
            {message.attachment === 'suggestion' && (
              <SuggestedSituation
                title="Strata dokladu o pobyte"
                onOpen={openSituation}
                onReject={isLast(message) ? answerNo : undefined}
              />
            )}
            {message.attachment === 'support-choice' && isLast(message) && (
              <div className="chat-conversation__actions">
                <Button onClick={onOpenSupport}>Napísať podpore</Button>
                <Button variant="secondary" onClick={restart}>Skúsiť znova</Button>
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
