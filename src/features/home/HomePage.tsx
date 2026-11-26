import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@id-sk/react'
import { ChatLauncher } from '@/features/chat'
import { SearchBox } from '@/features/search'
import { ThemeTiles } from '@/features/themes'
import { situations } from '@/data/situations'
import './HomePage.css'

export function HomePage() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const showSuggestions = query.trim().length > 0

  const search = () => navigate(`/vysledky?q=${encodeURIComponent(query.trim())}`)

  return (
    <main className="home-page">
      <section className="home-content" aria-labelledby="home-title">
        <h1 id="home-title">S čím potrebujete pomoc?</h1>
        <div className="search-area">
          <SearchBox value={query} onChange={setQuery} onSubmit={search} large />
          {showSuggestions && (
            <div className="suggestion-list">
              {situations.map((situation) => (
                <Button
                  key={situation.slug}
                  variant="tertiary"
                  onClick={() => navigate('/vysledky?q=Strata%20dokladu%20o%20pobyte')}
                >
                  {situation.title}
                </Button>
              ))}
            </div>
          )}
        </div>
        {!showSuggestions && <ThemeTiles />}
      </section>
      <ChatLauncher />
    </main>
  )
}
