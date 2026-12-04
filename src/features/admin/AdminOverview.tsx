import { ClipboardCheck, FileText, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getSituations, useContent } from '@/data/contentStore'
import { Page, Tag } from '@/shared/ui'
import { plural } from './labels'
import './AdminOverview.scss'

/**
 * Prehľad správy obsahu: tri úlohy v poradí, v akom idú po sebe
 * (autor upraví postup → kontrolór ho overí → podpora odpovedá na správy), pri každej počet úloh.
 */
export function AdminOverview() {
  const content = useContent()
  const situations = getSituations(content)
  const reviews = Object.values(content.reviews)
  const pending = reviews.filter((review) => review.status === 'pending').length
  const outdated = reviews.filter((review) => review.status === 'outdated').length
  const newMessages = content.messages.filter((message) => message.status === 'new').length

  const cards = [
    {
      icon: FileText,
      title: 'Postupy',
      href: '/admin/postupy',
      status: <Tag tone="neutral">{plural(situations.length, 'postup', 'postupy', 'postupov')}</Tag>,
      text: 'Upravte lehotu, kroky, inštitúciu a doklady. Zmeny sa hneď prejavia na webe.',
    },
    {
      icon: ClipboardCheck,
      title: 'Kontrola',
      href: '/admin/kontrola',
      status: (
        <>
          {pending > 0 && <Tag tone="warning">{plural(pending, 'čaká na kontrolu', 'čakajú na kontrolu', 'čaká na kontrolu')}</Tag>}
          {outdated > 0 && <Tag tone="error">{plural(outdated, 'treba aktualizovať', 'treba aktualizovať', 'treba aktualizovať')}</Tag>}
          {pending + outdated === 0 && <Tag tone="success">Všetko je overené</Tag>}
        </>
      ),
      text: 'Overte, či sú postupy správne a aktuálne. Po každej úprave postup čaká na kontrolu.',
    },
    {
      icon: Mail,
      title: 'Správy',
      href: '/admin/spravy',
      status: newMessages ? (
        <Tag tone="info">{plural(newMessages, 'nová správa', 'nové správy', 'nových správ')}</Tag>
      ) : (
        <Tag tone="neutral">Žiadne nové správy</Tag>
      ),
      text: 'Správy, ktoré študenti poslali cez formulár podpory. Odpovedzte e-mailom do 2 pracovných dní.',
    },
  ]

  return (
    <Page title="Prehľad – Správa obsahu" className="admin-overview">
      <h1>Správa obsahu</h1>
      <p className="admin-overview__lead">Vyberte, čo chcete urobiť.</p>
      <ul className="admin-overview__cards">
        {cards.map(({ icon: Icon, title, href, status, text }) => (
          <li key={href} className="admin-overview__card">
            <Icon className="admin-overview__icon" size={32} aria-hidden="true" />
            <h2>
              <Link to={href} className="admin-overview__link">{title}</Link>
            </h2>
            <div className="admin-overview__status">{status}</div>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </Page>
  )
}
