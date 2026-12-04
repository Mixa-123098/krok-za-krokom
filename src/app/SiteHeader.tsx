import { Button, Header, HeaderMainSection, LanguagePicker, WebsiteNavigation } from '@id-sk/react'
import { ArrowLeft, BookOpen, Moon } from 'lucide-react'
import { Hint } from '@/shared/ui'
import { Link, useLocation, useNavigate } from 'react-router-dom'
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

/**
 * Horná lišta podľa SDS prototypu, v jazyku ID-SK.
 * Desktop: logo vľavo, menu tém v strede, jazyk a tmavý režim vpravo (na úvode bez menu).
 * Mobil: na úvode logo, jazyk a tmavý režim; na ostatných stránkach Späť, logo a Úvod.
 */
export function SiteHeader() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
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

  // Späť v rámci aplikácie; pri priamom otvorení stránky (bez histórie) na úvod.
  const goBack = () => {
    const historyIndex = (window.history.state as { idx?: number } | null)?.idx ?? 0
    if (historyIndex > 0) navigate(-1)
    else navigate('/')
  }

  return (
    <Header className={onHome ? 'site-header site-header--home' : 'site-header'}>
      <HeaderMainSection
        className="site-header__main"
        logo={<BookOpen size={32} aria-hidden="true" />}
        logoHref="/"
        logoAriaLabel="Krok za krokom – prejsť na úvod"
        orgName="Krok za krokom"
        showSearch={false}
        showLogin={false}
        actions={
          <div className="site-header__actions">
            <LanguagePicker languages={[{ value: 'sk', label: 'SK' }]} value="sk" />
            <Hint text="Tmavý režim (v prototype zatiaľ nefunguje)">
              <Button variant="tertiary" iconOnly aria-label="Tmavý režim (v prototype nefunkčný)">
                <Moon size={24} aria-hidden="true" />
              </Button>
            </Hint>
          </div>
        }
      />
      {!onHome && (
        <>
          <div className="site-header__nav">
            <WebsiteNavigation items={items} ariaLabel="Témy" />
          </div>
          <div className="site-header__mobile-bar">
            <Hint text="Späť na predchádzajúcu stránku">
              <Button variant="tertiary" iconOnly aria-label="Späť" onClick={goBack}>
                <ArrowLeft size={24} aria-hidden="true" />
              </Button>
            </Hint>
            <Hint text="Prejsť na úvodnú stránku">
              <Link className="site-header__mobile-logo" to="/" aria-label="Krok za krokom – prejsť na úvod">
                <BookOpen size={24} aria-hidden="true" />
                <span>Krok za krokom</span>
              </Link>
            </Hint>
            <Hint text="Prejsť na úvodnú stránku">
              <Link className="site-header__mobile-home" to="/">Úvod</Link>
            </Hint>
          </div>
        </>
      )}
    </Header>
  )
}
