import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ChatbotProvider } from '@/features/chat'
import { HomePage } from '@/features/home'
import { ResultsPage } from '@/features/search'
import { PreparingPage, SituationPage } from '@/features/situation'
import { ThemePage } from '@/features/themes'
import { SiteHeader } from './SiteHeader'

export default function App() {
  return (
    <BrowserRouter>
      <ChatbotProvider>
        <div className="app-shell">
          <SiteHeader />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/vysledky" element={<ResultsPage />} />
            <Route path="/situacia/strata-dokladu-o-pobyte" element={<SituationPage />} />
            <Route path="/pripravujeme/:slug" element={<PreparingPage />} />
            <Route path="/tema/:theme" element={<ThemePage />} />
          </Routes>
        </div>
      </ChatbotProvider>
    </BrowserRouter>
  )
}
