import { Button, Header, HeaderMainSection, LanguagePicker, WebsiteNavigation } from '@id-sk/react'
import { ArrowLeft, BookOpen, House } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getThemes } from '@/data/localized'
import { situations } from '@/data/situations'
import { languages, type Lang, setLang, useLang, useTexts } from '@/shared/i18n'
import { Hint, ThemeToggle } from '@/shared/ui'
import { appTexts } from './texts'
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
  const lang = useLang()
  const t = useTexts(appTexts)

  const items = [
    { id: 'uvod', label: t.home, href: '/', active: onHome },
    ...getThemes(lang).map((theme) => ({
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
            <Hint text={t.backHint}>
              <Button variant="tertiary" iconOnly aria-label={t.back} onClick={goBack}>
                <ArrowLeft size={24} aria-hidden="true" />
              </Button>
            </Hint>
            <Hint text={t.homeHint}>
              <Link className="site-header__mobile-logo" to="/" aria-label={t.logoLabel}>
                <BookOpen size={24} aria-hidden="true" />
                <span>Krok za krokom</span>
              </Link>
            </Hint>
            <Hint text={t.homeHint}>
              <Link className="site-header__mobile-home" to="/">
                <House size={20} aria-hidden="true" />
                {t.home}
              </Link>
            </Hint>
          </div>
        </>
      )}
    </Header>
  )
}
