import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ChatLauncher } from '@/features/chat'
import { situations } from '@/data/situations'
import { ResultList } from './ResultList'
import { SearchBox } from './SearchBox'
import './ResultsPage.css'

export function ResultsPage() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const navigate = useNavigate()
  const nothingFound = query.toLocaleLowerCase('sk').includes('stratená karta s fotkou')

  const search = () => navigate(`/vysledky?q=${encodeURIComponent(query.trim())}`)

  return (
    <main className="results-page">
      <h1 className="sr-only">Výsledky vyhľadávania</h1>
      <SearchBox value={query} onChange={setQuery} onSubmit={search} />
      {nothingFound ? (
        <section className="empty-state">
          <h2>Nič sme nenašli</h2>
          <ChatLauncher prompt="Skúste iné slová alebo sa opýtajte chatbota." />
        </section>
      ) : (
        <ResultList
          items={situations}
          label="Výsledky"
          onSelect={(item) => navigate(item.ready ? '/situacia/strata-dokladu-o-pobyte' : `/pripravujeme/${item.slug}`)}
        />
      )}
      {!nothingFound && <ChatLauncher prompt="Nenašli ste, čo hľadáte?" />}
    </main>
  )
}
