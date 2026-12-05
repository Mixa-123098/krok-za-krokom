import { Button, Header, HeaderMainSection, WebsiteNavigation } from '@id-sk/react'
import { BookOpen, CircleUser, Globe } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { canAccess, isPending, roleLabels, type Section, signOut, useAccounts, useCurrentAccount } from '@/data/accountStore'
import { useContent } from '@/data/contentStore'
import { Hint, ThemeToggle } from '@/shared/ui'
import './AdminHeader.scss'
import { withBase } from '@/shared/routing'

/**
 * Hlavička správy obsahu podľa zaužívaného rozloženia (ID-SK, Bernard 2001):
 * logo a názov vľavo hore, prechod na verejný web a účet vpravo hore, hlavné menu pod nimi (len po prihlásení).
 * Pri položkách menu je počet úloh, takže hneď vidno, kde treba niečo urobiť.
 */
export function AdminHeader() {
  const { pathname } = useLocation()
  const account = useCurrentAccount()
  const content = useContent()
  const pending = Object.values(content.reviews).filter((review) => review.status !== 'approved').length
  const newMessages = content.messages.filter((message) => message.status === 'new').length
  const requests = useAccounts().filter(isPending).length

  const sections: { id: Section; label: string }[] = [
    { id: 'postupy', label: 'Postupy' },
    { id: 'kontrola', label: pending ? `Kontrola (${pending})` : 'Kontrola' },
    { id: 'spravy', label: newMessages ? `Správy (${newMessages})` : 'Správy' },
    { id: 'ucty', label: requests ? `Účty (${requests})` : 'Účty' },
  ]
  const items = [
    { id: 'prehlad', label: 'Prehľad', href: withBase('/admin'), active: pathname === '/admin' },
    ...sections
      .filter(({ id }) => canAccess(account, id))
      .map(({ id, label }) => ({ id, label, href: withBase(`/admin/${id}`), active: pathname.startsWith(`/admin/${id}`) })),
  ]

  return (
    <Header hasNavigation={Boolean(account)} className="admin-header">
      <HeaderMainSection
        logo={<BookOpen size={32} aria-hidden="true" />}
        logoHref={withBase('/admin')}
        logoAriaLabel="Správa obsahu – prejsť na prehľad"
        orgName="Krok za krokom"
        orgSubtitle="Správa obsahu"
        showSearch={false}
        showLogin={false}
        actions={
          <div className="admin-header__actions">
            <ThemeToggle />
            <Hint text="Prejsť na verejný web Krok za krokom">
              <Link className="admin-header__web" to="/">
                <Globe size={20} aria-hidden="true" />
                <span className="admin-header__web-text">Zobraziť web</span>
              </Link>
            </Hint>
            {account && (
              <>
                <span className="admin-header__user">
                  <CircleUser size={24} aria-hidden="true" />
                  <span>
                    <span className="admin-header__name">{account.name}</span>
                    <span className="admin-header__role">{roleLabels[account.role]}</span>
                  </span>
                </span>
                <Hint text="Odhlásiť sa z tohto prehliadača">
                  <Button variant="tertiary" size="sm" onClick={signOut}>Odhlásiť sa</Button>
                </Hint>
              </>
            )}
          </div>
        }
      />
      {account && <WebsiteNavigation items={items} ariaLabel="Správa obsahu" />}
    </Header>
  )
}
