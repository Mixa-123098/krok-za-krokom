import { Header, HeaderMainSection, LanguagePicker, WebsiteNavigation } from '@id-sk/react'
import { BookOpen } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { getThemes } from '@/data/localized'
import { situations } from '@/data/situations'
import { languages, type Lang, setLang, useLang, useTexts } from '@/shared/i18n'
import { Hint, ThemeToggle } from '@/shared/ui'
import { appTexts } from './texts'
import './SiteHeader.scss'
import { withBase } from '@/shared/routing'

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
 * Mobil: na úvode logo, jazyk a tmavý režim; na ostatných stránkach len logo (Späť, Úvod a Chatbot sú v spodnej lište).
 */
export function SiteHeader() {
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const activeTheme = currentTheme(pathname)
  const lang = useLang()
  const t = useTexts(appTexts)

  const items = [
    { id: 'uvod', label: t.home, href: withBase('/'), active: onHome },
    ...getThemes(lang).map((theme) => ({
      id: theme.slug,
      label: theme.name,
      href: withBase(`/tema/${theme.slug}`),
      active: theme.slug === activeTheme,
    })),
  ]

  return (
    <Header className={onHome ? 'site-header site-header--home' : 'site-header'}>
      <HeaderMainSection
        className="site-header__main"
        logo={<BookOpen size={32} aria-hidden="true" />}
        logoHref={withBase('/')}
        logoAriaLabel={t.logoLabel}
        orgName="Krok za krokom"
        showSearch={false}
        showLogin={false}
        actions={
          <div className="site-header__actions">
            <LanguagePicker
              languages={languages.map(({ value, label }) => ({ value, label }))}
              value={lang}
              onValueChange={(value) => setLang(value as Lang)}
            />
            <ThemeToggle />
          </div>
        }
      />
      {!onHome && (
        <>
          <div className="site-header__nav">
            <WebsiteNavigation items={items} ariaLabel={t.themesNav} />
          </div>
          <div className="site-header__mobile-bar">
            <Hint text={t.homeHint}>
              <Link className="site-header__mobile-logo" to="/" aria-label={t.logoLabel}>
                <BookOpen size={24} aria-hidden="true" />
                <span>Krok za krokom</span>
              </Link>
            </Hint>
          </div>
        </>
      )}
    </Header>
  )
}
