import { ArrowLeft, House, MessageCircle } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useChatbot } from '@/features/chat'
import { useTexts } from '@/shared/i18n'
import { appTexts } from './texts'
import './MobileTabBar.scss'

/**
 * Spodná lišta na mobile: Späť, Úvod a Chatbot v dosahu palca pri ovládaní jednou rukou
 * (Hoober 2013: horné rohy obrazovky sú pre palec najťažšie dostupné). Ikona vždy s textom (NN/g).
 * Chatbot je tu namiesto plávajúceho tlačidla, takže nezakrýva text stránky.
 */
export function MobileTabBar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { openChat } = useChatbot()
  const t = useTexts(appTexts)
  const onHome = pathname === '/'

  // Späť v rámci aplikácie; pri priamom otvorení stránky (bez histórie) na úvod.
  const goBack = () => {
    const historyIndex = (window.history.state as { idx?: number } | null)?.idx ?? 0
    if (historyIndex > 0) navigate(-1)
    else navigate('/')
  }

  return (
    <nav className="mobile-tabbar" aria-label={t.mobileNavLabel}>
      {/* Na úvode nie je kam ísť späť; položka zostáva neaktívna, aby Úvod a Chatbot boli vždy na rovnakom mieste. */}
      <button type="button" className="mobile-tabbar__item" onClick={goBack} disabled={onHome}>
        <ArrowLeft size={24} aria-hidden="true" />
        {t.back}
      </button>
      <Link className="mobile-tabbar__item" to="/" aria-current={onHome ? 'page' : undefined}>
        <House size={24} aria-hidden="true" />
        {t.home}
      </Link>
      <button type="button" className="mobile-tabbar__item" onClick={() => openChat('corner')}>
        <MessageCircle size={24} aria-hidden="true" />
        {t.chatbot}
      </button>
    </nav>
  )
}
