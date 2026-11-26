import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '@id-sk/react'
import { ChatLauncher } from '../components/ChatLauncher'
import { SearchBox } from '../components/SearchBox'
import { searchResults } from '../data/content'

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
        <section className="results-list" aria-label="Výsledky">
          {searchResults.map((result) => (
            <Button
              key={result.slug}
              variant="tertiary"
              className="result-row"
              onClick={() => navigate(result.ready ? '/situacia/strata-dokladu-o-pobyte' : `/pripravujeme/${result.slug}`)}
            >
              <span><strong>{result.title}</strong><small>{result.description}</small></span>
              <span aria-hidden="true">›</span>
            </Button>
          ))}
        </section>
      )}
      {!nothingFound && <ChatLauncher prompt="Nenašli ste, čo hľadáte?" />}
    </main>
  )
}
