import {
  Button,
  Header,
  HeaderMainSection,
  LanguagePicker,
  WebsiteNavigation,
} from '@id-sk/react'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './SiteHeader.css'

const navigationItems = [
  { id: 'home', label: 'Úvod', href: '/' },
  { id: 'stay', label: 'Pobyt', href: '/tema/pobyt' },
  { id: 'health', label: 'Zdravie', href: '/tema/zdravie' },
  { id: 'study', label: 'Štúdium', href: '/tema/studium' },
  { id: 'docs', label: 'Strata dokladov', href: '/tema/strata-dokladov' },
]

function LogoMark() {
  return <span className="logo-mark" aria-hidden="true">▣</span>
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const onHome = location.pathname === '/'
  const items = navigationItems.map((item) => ({
    ...item,
    active: location.pathname === item.href,
    onClick: (event: React.MouseEvent) => {
      event.preventDefault()
      navigate(item.href)
      setOpen(false)
    },
  }))

  return (
    <Header variant="transparent" hasNavigation={!onHome} className="site-header">
      <HeaderMainSection
        logo={<LogoMark />}
        logoHref="/"
        logoAriaLabel="Krok za krokom – prejsť na úvod"
        orgName="Krok za krokom"
        showSearch={false}
        showLogin={false}
        menuLabel="Menu"
        onMenuClick={() => setOpen((value) => !value)}
        menuDrawerOpen={open}
        menuDrawerId="mobile-navigation"
        actions={
          <div className="header-actions">
            <LanguagePicker languages={[{ value: 'sk', label: 'SK' }]} value="sk" />
            <Button variant="tertiary" iconOnly aria-label="Zmeniť farebnú tému">◕</Button>
          </div>
        }
      />
      {!onHome && (
        <div id="mobile-navigation" className={open ? 'navigation-wrap navigation-open' : 'navigation-wrap'}>
          <WebsiteNavigation items={items} ariaLabel="Hlavná navigácia" />
        </div>
      )}
    </Header>
  )
}
