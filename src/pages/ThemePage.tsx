import { Button } from '@id-sk/react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChatLauncher } from '../components/ChatLauncher'
import { searchResults, themes } from '../data/content'

export function ThemePage() {
  const { theme } = useParams()
  const navigate = useNavigate()
  const current = themes.find((item) => item.slug === theme) || themes[0]
  const results = theme === 'strata-dokladov'
    ? searchResults
    : theme === 'pobyt'
      ? [
          { title: 'Predĺženie pobytu', description: 'Čo urobiť pred skončením pobytu.', slug: 'predlzenie-pobytu' },
          { title: 'Prerušenie štúdia', description: 'Ako prerušenie ovplyvní váš pobyt.', slug: 'prerusenie-studia' },
          searchResults[3],
        ]
      : searchResults.slice(1, 3)

  return (
    <main className="theme-page">
      <h1>{current.name}</h1>
      <section className="results-list" aria-label={`Situácie v téme ${current.name}`}>
        {results.map((result) => (
          <Button key={result.slug} variant="tertiary" className="result-row" onClick={() => navigate(`/pripravujeme/${result.slug}`)}>
            <span><strong>{result.title}</strong><small>{result.description}</small></span>
            <span aria-hidden="true">›</span>
          </Button>
        ))}
      </section>
      <ChatLauncher />
    </main>
  )
}
