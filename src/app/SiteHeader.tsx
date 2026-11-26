import { Button, Header, HeaderMainSection, LanguagePicker, WebsiteNavigation } from '@id-sk/react'
import { BookOpen, Moon } from 'lucide-react'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { situations } from '@/data/situations'
import { themes } from '@/data/themes'
import './SiteHeader.scss'

/** Téma, ku ktorej patrí aktuálna stránka (zvýrazní sa v hornom menu). */
function currentTheme(pathname: string) {
  const [, section, slug] = pathname.split('/')
  if (section === 'tema') return slug
  if (section === 'situacia' || section === 'pripravujeme') {
    return situations.find((situation) => situation.slug === slug)?.themes[0]
  }
  return undefined
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const activeTheme = currentTheme(pathname)

  const items = [
    { id: 'uvod', label: 'Úvod', href: '/', active: onHome },
    ...themes.map((theme) => ({
      id: theme.slug,
      label: theme.name,
      href: `/tema/${theme.slug}`,
      active: theme.slug === activeTheme,
    })),
  ]

  return (
    <Header hasNavigation={!onHome} className="site-header">
      <HeaderMainSection
        logo={<BookOpen size={32} aria-hidden="true" />}
        logoHref="/"
        logoAriaLabel="Krok za krokom – prejsť na úvod"
        orgName="Krok za krokom"
        orgSubtitle="Sprievodca pre zahraničných študentov"
        showSearch={false}
        showLogin={false}
        menuLabel={onHome ? undefined : 'Menu'}
        onMenuClick={onHome ? undefined : () => setMenuOpen((open) => !open)}
        menuDrawerOpen={menuOpen}
        menuDrawerId="hlavne-menu"
        actions={
          <div className="site-header__actions">
            <LanguagePicker languages={[{ value: 'sk', label: 'SK' }]} value="sk" />
            <Button variant="tertiary" iconOnly aria-label="Tmavý režim (v prototype nefunkčný)">
              <Moon size={24} aria-hidden="true" />
            </Button>
          </div>
        }
      />
      {!onHome && (
        <div
          id="hlavne-menu"
          className={menuOpen ? 'site-header__nav site-header__nav--open' : 'site-header__nav'}
          onClick={() => setMenuOpen(false)}
        >
          <WebsiteNavigation items={items} ariaLabel="Témy" />
        </div>
      )}
    </Header>
  )
}
