import { type MouseEvent, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { ChatbotProvider } from '@/features/chat'
import { HomePage } from '@/features/home'
import { ResultsPage } from '@/features/search'
import { PreparingPage, SituationPage } from '@/features/situation'
import { ThemePage } from '@/features/themes'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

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
    navigate(url.pathname + url.search + url.hash)
  }
}

function AppLayout() {
  const { pathname } = useLocation()
  const handleLinks = useInternalLinks()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <ChatbotProvider>
      <div className="app-shell" onClick={handleLinks}>
        <SiteHeader />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/vysledky" element={<ResultsPage />} />
          <Route path="/situacia/strata-dokladu-o-pobyte" element={<SituationPage />} />
          <Route path="/pripravujeme/:slug" element={<PreparingPage />} />
          <Route path="/tema/:theme" element={<ThemePage />} />
        </Routes>
        <SiteFooter />
      </div>
    </ChatbotProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}
