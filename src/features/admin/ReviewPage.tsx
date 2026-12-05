import { Button, Textarea } from '@id-sk/react'
import { ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { canAccess, useCurrentAccount } from '@/data/accountStore'
import { getSituations, type ReviewStatus, setReview, useContent } from '@/data/contentStore'
import { Hint, Page, Tag } from '@/shared/ui'
import { formatDate, reviewLabels } from './labels'
import './AdminTable.scss'
import './ReviewPage.scss'
import { withBase } from '@/shared/routing'

/** Najprv to, čo čaká na kontrolu, potom to, čo treba opraviť, nakoniec overené. */
const groups: ReviewStatus[] = ['pending', 'outdated', 'approved']
const groupTitles: Record<ReviewStatus, string> = {
  pending: 'Čaká na kontrolu',
  outdated: 'Treba aktualizovať',
  approved: 'Overené',
}

/**
 * Kontrola správnosti a aktuálnosti: kontrolór si postup pozrie na webe,
 * potom ho označí ako overený alebo napíše, čo treba opraviť.
 */
export function ReviewPage() {
  const content = useContent()
  // Upravovať môže len autor; kontrolór mu nechá poznámku cez „Treba aktualizovať“.
  const canEdit = canAccess(useCurrentAccount(), 'postupy')
  const [reporting, setReporting] = useState<string | null>(null)
  const [note, setNote] = useState('')
  const [noteError, setNoteError] = useState('')
  const [announcement, setAnnouncement] = useState('')
  const situations = getSituations(content)

  const approve = (slug: string, title: string) => {
    setReview(slug, 'approved', '')
    setAnnouncement(`Postup ${title} je overený.`)
  }

  const startReport = (slug: string) => {
    setReporting(slug)
    setNote('')
    setNoteError('')
  }

  const saveReport = (slug: string, title: string) => {
    if (!note.trim()) {
      setNoteError('Napíšte, čo treba v postupe opraviť.')
      document.getElementById(`poznamka-${slug}`)?.focus()
      return
    }
    setReview(slug, 'outdated', note.trim())
    setReporting(null)
    setAnnouncement(`Postup ${title} je označený na aktualizáciu.`)
  }

  return (
    <Page title="Kontrola – Správa obsahu" className="admin-page review-page">
      <h1>Kontrola</h1>
      <p className="admin-page__lead">
        Pozrite si postup na webe a overte, či je správny a aktuálny. Po každej úprave postup čaká na novú kontrolu.
      </p>
      <p className="sr-only" role="status">{announcement}</p>

      {groups.map((status) => {
        const items = situations.filter((situation) => content.reviews[situation.slug]?.status === status)
        if (!items.length) return null
        return (
          <section key={status} className="review-page__group" aria-labelledby={`skupina-${status}`}>
            <h2 id={`skupina-${status}`}>
              {groupTitles[status]} ({items.length})
            </h2>
            <ul className="review-page__list">
              {items.map((situation) => {
                const review = content.reviews[situation.slug]
                return (
                  <li key={situation.slug} className="review-page__item">
                    <div className="review-page__head">
                      <h3>{situation.title}</h3>
                      <Tag tone={reviewLabels[status].tone}>{reviewLabels[status].label}</Tag>
                    </div>
                    <p className="review-page__meta">
                      {status === 'approved' ? 'Overené' : 'Od'} {formatDate(review.date)}
                    </p>
                    {review.note && <p className="review-page__note">{review.note}</p>}
                    <p className="review-page__links">
                      <Hint text="Ako postup vidia študenti; otvorí sa v novom okne">
                        <a href={withBase(`/situacia/${situation.slug}`)} target="_blank" rel="noreferrer" className="review-page__link">
                          Zobraziť na webe
                          <ExternalLink size={18} aria-hidden="true" />
                          <span className="sr-only"> (otvorí sa v novom okne)</span>
                        </a>
                      </Hint>
                      {canEdit && (
                        <Hint text="Otvoriť postup v editore">
                          <Link to={`/admin/postupy/${situation.slug}`} className="review-page__link">Upraviť postup</Link>
                        </Hint>
                      )}
                    </p>

                    {reporting === situation.slug ? (
                      <div className="review-page__report">
                        <Textarea
                          id={`poznamka-${situation.slug}`}
                          label="Čo treba opraviť?"
                          required
                          maxLength={500}
                          value={note}
                          onChange={(event) => setNote(event.target.value)}
                          variant={noteError ? 'error' : 'default'}
                          errorDescription={noteError || undefined}
                        />
                        <div className="review-page__actions">
                          <Hint text="Postup sa označí na aktualizáciu a autor uvidí vašu poznámku">
                            <Button onClick={() => saveReport(situation.slug, situation.title)}>Uložiť poznámku</Button>
                          </Hint>
                          <Hint text="Zavrieť bez uloženia">
                            <Button variant="tertiary" onClick={() => setReporting(null)}>Zrušiť</Button>
                          </Hint>
                        </div>
                      </div>
                    ) : (
                      <div className="review-page__actions">
                        {status !== 'approved' && (
                          <Hint text="Postup je správny a aktuálny">
                            <Button variant="secondary" onClick={() => approve(situation.slug, situation.title)}>
                              Označiť ako overené
                            </Button>
                          </Hint>
                        )}
                        <Hint text="Napíšete autorovi, čo treba opraviť">
                          <Button variant="secondary" onClick={() => startReport(situation.slug)}>Treba aktualizovať</Button>
                        </Hint>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </Page>
  )
}
