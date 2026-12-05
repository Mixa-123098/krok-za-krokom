import { lazy, type MouseEvent, Suspense, useEffect, useRef } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { ChatbotProvider } from '@/features/chat'
import { HomePage } from '@/features/home'
import { ResultsPage } from '@/features/search'
import { PreparingPage, SituationPage } from '@/features/situation'
import { ThemePage } from '@/features/themes'
import { useLang } from '@/shared/i18n'
import { stripBase } from '@/shared/routing'
import { HintProvider } from '@/shared/ui'
import { MobileTabBar } from './MobileTabBar'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import { appTexts } from './texts'

// Správu obsahu potrebuje len pár ľudí: načíta sa samostatne až pri otvorení /admin, verejný web je tak menší.
const AdminApp = lazy(() => import('@/features/admin').then((module) => ({ default: module.AdminApp })))

/** Odkazy z komponentov ID-SK (logo, menu, omrvinky) sú obyčajné <a>; tu ich smerujeme cez router. */
function useInternalLinks() {
  const navigate = useNavigate()
  return (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const anchor = (event.target as Element).closest('a')
    if (!anchor || anchor.target || anchor.hasAttribute('download')) return
    const url = new URL(anchor.href, window.location.href)
    if (url.origin !== window.location.origin) return
    if (url.pathname === window.location.pathname && url.hash) return
    event.preventDefault()
    navigate(stripBase(url.pathname) + url.search + url.hash)
  }
}

function AppLayout() {
  const { pathname } = useLocation()
  const handleLinks = useInternalLinks()
  // Správa obsahu má vlastnú hlavičku a nemá pätičku verejného webu.
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/')
  const lastPath = useRef(pathname)
  const lang = useLang()
  // Správa obsahu je vždy po slovensky.
  const t = appTexts[isAdmin ? 'sk' : lang]

  // Po prechode na inú stránku: hore a fokus na obsah, aby čítačka obrazovky začala od neho.
  // Pri prvom načítaní fokus nepresúvame, aby prvý Tab viedol na „Preskočiť na obsah“.
  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    window.scrollTo(0, 0)
    document.getElementById('obsah')?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <HintProvider>
    <ChatbotProvider>
      <div className="app-shell" onClick={handleLinks}>
        <a className="skip-link" href="#obsah">{t.skipLink}</a>
        {isAdmin ? (
          <Routes>
            <Route
              path="/admin/*"
              element={
                <Suspense fallback={null}>
                  <AdminApp />
                </Suspense>
              }
            />
          </Routes>
        ) : (
          <>
            <SiteHeader />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/vysledky" element={<ResultsPage />} />
              <Route path="/situacia/:slug" element={<SituationPage />} />
              <Route path="/pripravujeme/:slug" element={<PreparingPage />} />
              <Route path="/tema/:theme" element={<ThemePage />} />
            </Routes>
            <SiteFooter />
            <MobileTabBar />
          </>
        )}
      </div>
    </ChatbotProvider>
    </HintProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || undefined}>
      <AppLayout />
    </BrowserRouter>
  )
}
