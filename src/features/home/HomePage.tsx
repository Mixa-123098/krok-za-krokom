import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSituations } from '@/data/contentStore'
import { frequentSlugs } from '@/data/situations'
import { ChatLauncher } from '@/features/chat'
import { SearchBox, searchSituations } from '@/features/search'
import { ThemeTiles } from '@/features/themes'
import { Page } from '@/shared/ui'
import './HomePage.scss'

export function HomePage() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const suggestions = searchSituations(query, { prefix: true })

  const showResults = (text: string) => navigate(`/vysledky?q=${encodeURIComponent(text.trim())}`)

  return (
    <Page title="Úvod" className="home-page">
      <div className="home-page__center">
        <h1>S čím potrebujete pomoc?</h1>
        <SearchBox
          value={query}
          onChange={setQuery}
          onSubmit={() => showResults(query)}
          suggestions={suggestions}
          frequent={frequentSlugs.flatMap((slug) => getSituations().filter((situation) => situation.slug === slug))}
          onSuggestionSelect={(situation) => showResults(situation.title)}
        />
        <ThemeTiles />
      </div>
      <ChatLauncher />
    </Page>
  )
}
