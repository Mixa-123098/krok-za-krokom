import { Button, Input, Textarea } from '@id-sk/react'
import {
  createContext,
  FormEvent,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import { useNavigate } from 'react-router-dom'

type ChatContextValue = { openChat: () => void }
const ChatContext = createContext<ChatContextValue>({ openChat: () => undefined })

export function useChatbot() {
  return useContext(ChatContext)
}

type ChatStep = 'start' | 'card' | 'retry' | 'support-choice' | 'suggestion'

export function ChatbotProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState<ChatStep>('start')
  const [message, setMessage] = useState('')
  const [noCount, setNoCount] = useState(0)
  const [support, setSupport] = useState(false)
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()
  const closeRef = useRef<HTMLButtonElement>(null)

  const close = () => {
    setOpen(false)
    setSupport(false)
    setSuccess(false)
    setStep('start')
    setNoCount(0)
    setMessage('')
  }

  useEffect(() => {
    if (open) closeRef.current?.focus()
  }, [open, support])

  const send = (event: FormEvent) => {
    event.preventDefault()
    if (!message.trim()) return
    setStep('card')
    setMessage('')
  }

  const sayNo = () => {
    if (noCount === 0) {
      setNoCount(1)
      setStep('retry')
    } else {
      setStep('support-choice')
    }
  }

  return (
    <ChatContext.Provider value={{ openChat: () => setOpen(true) }}>
      {children}
      {open && (
        <div className="modal-backdrop">
          <section className="dialog chatbot-dialog" role="dialog" aria-modal="true" aria-labelledby="chat-title">
            <header className="dialog-header">
              <h2 id="chat-title">Pomocník Alex</h2>
              <Button ref={closeRef} variant="secondary" iconOnly aria-label="Zavrieť chatbota" onClick={close}>×</Button>
            </header>
            <div className="chat-body" aria-live="polite">
              {step === 'start' && (
                <>
                  <p className="chat-intro">Napíšte, s čím vám môžem pomôcť.</p>
                  <div className="suggestions" aria-label="Navrhované správy">
                    {['Stratil som kartu s fotkou a adresou.', 'Končí sa mi pobyt', 'Potrebujem lekára'].map((text) => (
                      <Button key={text} variant="secondary" size="sm" onClick={() => setMessage(text)}>{text}</Button>
                    ))}
                  </div>
                </>
              )}
              {step !== 'start' && <p className="student-message">{noCount ? 'Nie' : 'Stratil som kartu s fotkou a adresou.'}</p>}
              {step === 'card' && (
                <div className="bot-message">
                  <p>Vyzerá váš stratený doklad takto?</p>
                  <img src="/assets/a89f1.png" alt="Vzor slovenského dokladu o pobyte s fotografiou a adresou" />
                  <div className="button-row">
                    <Button variant="secondary" onClick={() => setStep('suggestion')}>Áno</Button>
                    <Button variant="secondary" onClick={sayNo}>Nie</Button>
                  </div>
                </div>
              )}
              {step === 'retry' && (
                <div className="bot-message">
                  <p>Skúsme to inak. Môžete situáciu opísať inými slovami?</p>
                  <Button variant="secondary" onClick={sayNo}>Nie</Button>
                </div>
              )}
              {step === 'support-choice' && (
                <div className="bot-message">
                  <p>Zatiaľ sa nám nepodarilo nájsť riešenie. Chcete kontaktovať podporu, alebo to skúsite ešte raz?</p>
                  <div className="support-actions">
                    <Button onClick={() => setSupport(true)}>Kontaktovať podporu</Button>
                    <Button variant="secondary" onClick={() => { setNoCount(0); setStep('start') }}>Skúsiť znova</Button>
                  </div>
                </div>
              )}
              {step === 'suggestion' && (
                <div className="suggestion-card">
                  <p className="eyebrow">Navrhnutá situácia</p>
                  <h3>Strata dokladu o pobyte</h3>
                  <p>Postup, lehoty a doklady, ktoré si potrebujete pripraviť.</p>
                  <Button onClick={() => { close(); navigate('/situacia/strata-dokladu-o-pobyte') }}>Otvoriť postup</Button>
                </div>
              )}
            </div>
            {!['suggestion', 'support-choice'].includes(step) && (
              <form className="chat-input" onSubmit={send}>
                <Input aria-label="Napíšte správu" placeholder="Napíšte správu" value={message} onChange={(e) => setMessage(e.target.value)} />
                <Button type="submit" iconOnly aria-label="Odoslať správu" disabled={!message.trim()}>➤</Button>
              </form>
            )}
          </section>
          {support && <SupportDialog success={success} setSuccess={setSuccess} onClose={close} />}
        </div>
      )}
    </ChatContext.Provider>
  )
}

function SupportDialog({ success, setSuccess, onClose }: {
  success: boolean
  setSuccess: (value: boolean) => void
  onClose: () => void
}) {
  const [email, setEmail] = useState('')
  const [description, setDescription] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const emailError = submitted
    ? !email ? 'Zadajte e-mail, aby sme vám mohli odpovedať.'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Zadajte platný e-mail, napríklad meno@gmail.com.' : ''
    : ''
  const descriptionError = submitted && !description.trim() ? 'Opíšte, čo sa stalo.' : ''

  const submit = (event: FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && description.trim()) setSuccess(true)
  }

  return (
    <section className="dialog support-dialog" role="dialog" aria-modal="true" aria-labelledby="support-title">
      <header className="dialog-header">
        <h2 id="support-title">Napíšte podpore</h2>
        <Button variant="secondary" iconOnly aria-label="Zavrieť formulár podpory" onClick={onClose}>×</Button>
      </header>
      {success ? (
        <div className="success-state" aria-live="polite">
          <span className="success-icon" aria-hidden="true">✓</span>
          <h3>Správu sme odoslali</h3>
          <p>Odpovieme vám e-mailom do 2 pracovných dní.</p>
          <Button onClick={onClose}>Zavrieť</Button>
        </div>
      ) : (
        <form className="support-form" onSubmit={submit} noValidate>
          <Input
            type="email"
            id="support-email"
            label="E-mail"
            description="Odpovieme vám na tento e-mail."
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            variant={emailError ? 'error' : 'default'}
            errorDescription={emailError}
            aria-invalid={Boolean(emailError)}
          />
          <Textarea
            id="support-description"
            label="Čo sa stalo"
            placeholder="Opíšte svoju situáciu vlastnými slovami."
            maxLength={1000}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            variant={descriptionError ? 'error' : 'default'}
            errorDescription={descriptionError}
            aria-invalid={Boolean(descriptionError)}
          />
          <Button type="submit">Odoslať</Button>
        </form>
      )}
    </section>
  )
}
