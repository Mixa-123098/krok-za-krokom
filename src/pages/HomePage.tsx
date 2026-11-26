import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@id-sk/react'
import { ChatLauncher } from '../components/ChatLauncher'
import { SearchBox } from '../components/SearchBox'
import { searchResults, themes } from '../data/content'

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
              {searchResults.map((result) => (
                <Button
                  key={result.slug}
                  variant="tertiary"
                  onClick={() => navigate('/vysledky?q=Strata%20dokladu%20o%20pobyte')}
                >
                  {result.title}
                </Button>
              ))}
            </div>
          )}
        </div>
        {!showSuggestions && (
          <nav className="theme-tiles" aria-label="Témy">
            {themes.map((theme) => (
              <Button
                key={theme.slug}
                variant="tertiary"
                leftIcon={<span>{theme.icon}</span>}
                rightIcon={<span className="mobile-chevron">›</span>}
                onClick={() => navigate(`/tema/${theme.slug}`)}
              >
                {theme.name}
              </Button>
            ))}
          </nav>
        )}
      </section>
      <ChatLauncher />
    </main>
  )
}
