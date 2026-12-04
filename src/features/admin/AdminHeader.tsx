import { Header, HeaderMainSection, WebsiteNavigation } from '@id-sk/react'
import { BookOpen, Globe } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useContent } from '@/data/contentStore'
import './AdminHeader.scss'

/**
 * Hlavička správy obsahu podľa zaužívaného rozloženia (ID-SK, Bernard 2001):
 * logo a názov vľavo hore, prechod na verejný web vpravo hore, hlavné menu pod nimi.
 * Pri položkách menu je počet úloh, takže hneď vidno, kde treba niečo urobiť.
 */
export function AdminHeader() {
  const { pathname } = useLocation()
  const content = useContent()
  const pending = Object.values(content.reviews).filter((review) => review.status !== 'approved').length
  const newMessages = content.messages.filter((message) => message.status === 'new').length

  const items = [
    { id: 'prehlad', label: 'Prehľad', href: '/admin', active: pathname === '/admin' },
    { id: 'postupy', label: 'Postupy', href: '/admin/postupy', active: pathname.startsWith('/admin/postupy') },
    { id: 'kontrola', label: pending ? `Kontrola (${pending})` : 'Kontrola', href: '/admin/kontrola', active: pathname === '/admin/kontrola' },
    { id: 'spravy', label: newMessages ? `Správy (${newMessages})` : 'Správy', href: '/admin/spravy', active: pathname === '/admin/spravy' },
  ]

  return (
    <Header hasNavigation className="admin-header">
      <HeaderMainSection
        logo={<BookOpen size={32} aria-hidden="true" />}
        logoHref="/admin"
        logoAriaLabel="Správa obsahu – prejsť na prehľad"
        orgName="Krok za krokom"
        orgSubtitle="Správa obsahu"
        showSearch={false}
        showLogin={false}
        actions={
          <Link className="admin-header__web" to="/">
            <Globe size={20} aria-hidden="true" />
            Zobraziť web
          </Link>
        }
      />
      <WebsiteNavigation items={items} ariaLabel="Správa obsahu" />
    </Header>
  )
}
