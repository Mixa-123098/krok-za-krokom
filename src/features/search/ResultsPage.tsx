import { Search } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AskChatbotButton, ChatLauncher } from '@/features/chat'
import { Page } from '@/shared/ui'
import { ResultList } from './ResultList'
import { SearchBox } from './SearchBox'
import { resultCountText, searchSituations } from './searchSituations'
import './ResultsPage.scss'

/**
 * Výsledky podľa SDS prototypu: hore vyhľadávanie, pod ním zoznam, oboje v strede.
 * Viditeľný nadpis ani počet výsledkov nie sú; pre čítačku obrazovky zostávajú skryté.
 */
export function ResultsPage() {
  const [params] = useSearchParams()
  const submitted = params.get('q') ?? ''
  const [query, setQuery] = useState(submitted)
  const navigate = useNavigate()
  const results = searchSituations(submitted)

  const search = () => navigate(`/vysledky?q=${encodeURIComponent(query.trim())}`)

  return (
    <Page title={submitted ? `Hľadanie: ${submitted}` : 'Hľadanie'} className="results-page">
      <h1 className="sr-only">Hľadanie</h1>
      <SearchBox value={query} onChange={setQuery} onSubmit={search} onClear={() => setQuery('')} />
      {results.length > 0 ? (
        <>
          <p className="sr-only" role="status">{resultCountText(results.length)}</p>
          <ResultList items={results} label="Nájdené situácie" />
          <ChatLauncher prompt="Nenašli ste, čo hľadáte?" />
        </>
      ) : (
        <section className="results-page__empty" aria-labelledby="nic-sme-nenasli">
          <Search className="results-page__empty-icon" size={48} aria-hidden="true" />
          <h2 id="nic-sme-nenasli">Nič sme nenašli</h2>
          <p>Skúste iné slová alebo sa opýtajte chatbota.</p>
          <AskChatbotButton />
        </section>
      )}
    </Page>
  )
}
