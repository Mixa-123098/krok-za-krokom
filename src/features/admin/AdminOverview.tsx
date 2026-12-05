import { ClipboardCheck, FileText, Mail, Users } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { canAccess, isPending, roleLabels, type Section, useAccounts, useCurrentAccount } from '@/data/accountStore'
import { getSituations, useContent } from '@/data/contentStore'
import { Hint, Page, Tag } from '@/shared/ui'
import { plural } from './labels'
import './AdminOverview.scss'

/**
 * Prehľad správy obsahu: tri úlohy v poradí, v akom idú po sebe
 * (autor upraví postup → kontrolór ho overí → podpora odpovedá na správy), pri každej počet úloh.
 * Zobrazia sa len časti, ku ktorým má prihlásená úloha prístup.
 */
export function AdminOverview() {
  const account = useCurrentAccount()
  const content = useContent()
  const situations = getSituations(content)
  const reviews = Object.values(content.reviews)
  const pending = reviews.filter((review) => review.status === 'pending').length
  const outdated = reviews.filter((review) => review.status === 'outdated').length
  const newMessages = content.messages.filter((message) => message.status === 'new').length
  const requests = useAccounts().filter(isPending).length

  const cards: { section: Section; icon: typeof FileText; title: string; href: string; status: ReactNode; hint: string; text: string }[] = [
    {
      section: 'postupy',
      icon: FileText,
      title: 'Postupy',
      href: '/admin/postupy',
      status: <Tag tone="neutral">{plural(situations.length, 'postup', 'postupy', 'postupov')}</Tag>,
      hint: 'Zoznam postupov a ich úprava',
      text: 'Upravte lehotu, kroky, inštitúciu a doklady. Zmeny sa hneď prejavia na webe.',
    },
    {
      section: 'kontrola',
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
      hint: 'Postupy, ktoré treba overiť alebo aktualizovať',
      text: 'Overte, či sú postupy správne a aktuálne. Po každej úprave postup čaká na kontrolu.',
    },
    {
      section: 'spravy',
      icon: Mail,
      title: 'Správy',
      href: '/admin/spravy',
      status: newMessages ? (
        <Tag tone="info">{plural(newMessages, 'nová správa', 'nové správy', 'nových správ')}</Tag>
      ) : (
        <Tag tone="neutral">Žiadne nové správy</Tag>
      ),
      hint: 'Správy od študentov z formulára podpory',
      text: 'Správy, ktoré študenti poslali cez formulár podpory. Odpovedzte e-mailom do 2 pracovných dní.',
    },
    {
      section: 'ucty',
      icon: Users,
      title: 'Účty',
      href: '/admin/ucty',
      status: requests ? (
        <Tag tone="warning">{plural(requests, 'žiadosť čaká', 'žiadosti čakajú', 'žiadostí čaká')}</Tag>
      ) : (
        <Tag tone="neutral">Žiadne nové žiadosti</Tag>
      ),
      hint: 'Žiadosti o účet, úlohy a nové účty',
      text: 'Potvrďte žiadosti o účet z registrácie, zmeňte úlohu alebo vytvorte účet pre nového kolegu.',
    },
  ]

  return (
    <Page title="Prehľad – Správa obsahu" className="admin-overview">
      <h1>Správa obsahu</h1>
      {account && <p className="admin-overview__lead">Vaša úloha: {roleLabels[account.role]}.</p>}
      <ul className="admin-overview__cards">
        {cards.filter(({ section }) => canAccess(account, section)).map(({ icon: Icon, title, href, status, hint, text }) => (
          <li key={href} className="admin-overview__card">
            <Icon className="admin-overview__icon" size={32} aria-hidden="true" />
            <h2>
              <Hint text={hint}>
                <Link to={href} className="admin-overview__link">{title}</Link>
              </Hint>
            </h2>
            <div className="admin-overview__status">{status}</div>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </Page>
  )
}
