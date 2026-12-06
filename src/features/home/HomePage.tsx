import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSituations } from '@/data/contentStore'
import { frequentSlugs } from '@/data/situations'
import { ChatLauncher } from '@/features/chat'
import { SearchBox, searchSituations } from '@/features/search'
import { ThemeTiles } from '@/features/themes'
import { defineTexts, useLang, useTexts } from '@/shared/i18n'
import { Page } from '@/shared/ui'
import './HomePage.scss'

const texts = defineTexts({
  sk: { title: 'Úvod', heading: 'S čím potrebujete pomoc?' },
  en: { title: 'Home', heading: 'What do you need help with?' },
  uk: { title: 'Головна', heading: 'З чим вам потрібна допомога?' },
})

export function HomePage() {
  const lang = useLang()
  const t = useTexts(texts)
  const situations = useSituations()
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const suggestions = searchSituations(query, { prefix: true, lang })

  const showResults = (text: string) => navigate(`/vysledky?q=${encodeURIComponent(text.trim())}`)

  return (
    <Page title={t.title} className="home-page">
      <div className="home-page__center">
        <div className="home-page__hero">
          <h1>{t.heading}</h1>
          <SearchBox
            value={query}
            onChange={setQuery}
            onSubmit={() => showResults(query)}
            suggestions={suggestions}
            frequent={frequentSlugs.flatMap((slug) => situations.filter((situation) => situation.slug === slug))}
            onSuggestionSelect={(situation) => showResults(situation.title)}
          />
        </div>
        <ThemeTiles />
      </div>
      <ChatLauncher />
    </Page>
  )
}
