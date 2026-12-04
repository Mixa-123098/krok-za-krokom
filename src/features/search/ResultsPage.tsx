import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AskChatbotButton, ChatLauncher } from '@/features/chat'
import { useLang, useTexts } from '@/shared/i18n'
import { Page } from '@/shared/ui'
import { ResultList } from './ResultList'
import { SearchBox } from './SearchBox'
import { searchSituations } from './searchSituations'
import { searchTexts } from './texts'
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
  const lang = useLang()
  const t = useTexts(searchTexts)
  const results = searchSituations(submitted, { lang })

  const search = () => navigate(`/vysledky?q=${encodeURIComponent(query.trim())}`)

  return (
    <Page title={submitted ? `${t.pageTitle}: ${submitted}` : t.pageTitle} className="results-page">
      <h1 className="sr-only">{t.pageTitle}</h1>
      <SearchBox value={query} onChange={setQuery} onSubmit={search} onClear={() => setQuery('')} />
      {results.length > 0 ? (
        <>
          <p className="sr-only" role="status">{t.count(results.length)}</p>
          <ResultList items={results} label={t.found} />
          <ChatLauncher prompt={t.notFoundPrompt} />
        </>
      ) : (
        <section className="results-page__empty" aria-labelledby="nic-sme-nenasli">
          <h2 id="nic-sme-nenasli">{t.nothingFound}</h2>
          <p>{t.tryOther}</p>
          <AskChatbotButton />
        </section>
      )}
    </Page>
  )
}
