import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SiteHeader } from './components/SiteHeader'
import { ChatbotProvider } from './components/Chatbot'
import { HomePage } from './pages/HomePage'
import { ResultsPage } from './pages/ResultsPage'
import { SituationPage } from './pages/SituationPage'
import { PreparingPage } from './pages/PreparingPage'
import { ThemePage } from './pages/ThemePage'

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
