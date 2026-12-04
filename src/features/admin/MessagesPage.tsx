import { Button } from '@id-sk/react'
import { useState } from 'react'
import { type MessageStatus, setMessageStatus, useContent } from '@/data/contentStore'
import { Hint, Page, Tag } from '@/shared/ui'
import { formatDate, messageLabels } from './labels'
import './AdminTable.scss'
import './MessagesPage.scss'

type Filter = MessageStatus | 'all'
const filters: { id: Filter; label: string }[] = [
  { id: 'new', label: 'Nové' },
  { id: 'done', label: 'Vybavené' },
  { id: 'all', label: 'Všetky' },
]

/** Správy z formulára „Napíšte podpore“: najprv nové, odpoveď e-mailom, potom označiť ako vybavené. */
const filterHints: Record<string, string> = {
  new: 'Správy, na ktoré ešte nikto neodpovedal',
  done: 'Správy, na ktoré ste už odpovedali',
  all: 'Všetky správy',
}

export function MessagesPage() {
  const { messages } = useContent()
  const [filter, setFilter] = useState<Filter>('new')
  const [announcement, setAnnouncement] = useState('')
  const count = (id: Filter) => (id === 'all' ? messages.length : messages.filter((message) => message.status === id).length)
  const shown = filter === 'all' ? messages : messages.filter((message) => message.status === filter)

  const changeStatus = (id: string, status: MessageStatus) => {
    setMessageStatus(id, status)
    setAnnouncement(status === 'done' ? 'Správa je vybavená.' : 'Správa je vrátená medzi nové.')
  }

  return (
    <Page title="Správy – Správa obsahu" className="admin-page messages-page">
      <h1>Správy z podpory</h1>
      <p className="admin-page__lead">
        Správy, ktoré študenti poslali cez formulár Napíšte podpore. Odpovedzte e-mailom do 2 pracovných dní.
      </p>
      <p className="sr-only" role="status">{announcement}</p>

      <div className="messages-page__filters" role="group" aria-label="Zobraziť správy">
        {filters.map(({ id, label }) => (
          <Hint key={id} text={filterHints[id]}>
            <Button
              variant={filter === id ? 'primary' : 'secondary'}
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {label} ({count(id)})
            </Button>
          </Hint>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="messages-page__empty">{filter === 'new' ? 'Žiadne nové správy.' : 'Žiadne správy.'}</p>
      ) : (
        <ul className="messages-page__list">
          {shown.map((message) => (
            <li key={message.id} className="messages-page__item">
              <div className="messages-page__head">
                <Tag tone={messageLabels[message.status].tone}>{messageLabels[message.status].label}</Tag>
                <span className="messages-page__date">{formatDate(message.date)}</span>
              </div>
              <p>{message.text}</p>
              <p>
                Odpovedať:{' '}
                <Hint text="Otvorí váš e-mailový program s pripravenou odpoveďou">
                  <a className="messages-page__mail" href={`mailto:${message.email}?subject=${encodeURIComponent('Krok za krokom – odpoveď podpory')}`}>
                    {message.email}
                  </a>
                </Hint>
              </p>
              <div>
                {message.status === 'new' ? (
                  <Hint text="Na správu ste už odpovedali">
                    <Button variant="secondary" onClick={() => changeStatus(message.id, 'done')}>Označiť ako vybavené</Button>
                  </Hint>
                ) : (
                  <Hint text="Správa sa znova zobrazí medzi novými">
                    <Button variant="tertiary" onClick={() => changeStatus(message.id, 'new')}>Vrátiť medzi nové</Button>
                  </Hint>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Page>
  )
}
