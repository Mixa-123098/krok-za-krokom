import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChatLauncher } from '@/features/chat'
import { SearchBox, searchSituations } from '@/features/search'
import { ThemeTiles } from '@/features/themes'
import './HomePage.scss'

export function HomePage() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const suggestions = searchSituations(query, { prefix: true })

  const showResults = (text: string) => navigate(`/vysledky?q=${encodeURIComponent(text.trim())}`)

  return (
    <main className="page home-page">
      <h1>S čím potrebujete pomoc?</h1>
      <SearchBox
        value={query}
        onChange={setQuery}
        onSubmit={() => showResults(query)}
        suggestions={suggestions}
        onSuggestionSelect={(situation) => showResults(situation.title)}
      />
      <ThemeTiles />
      <ChatLauncher />
    </main>
  )
}
