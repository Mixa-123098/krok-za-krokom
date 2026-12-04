import { useParams } from 'react-router-dom'
import { ChatLauncher } from '@/features/chat'
import { ResultList } from '@/features/search'
import { getSituations } from '@/data/contentStore'
import { themes } from '@/data/themes'
import { Page } from '@/shared/ui'
import './ThemePage.scss'

/** Stránka témy podľa SDS: nadpis a zoznam situácií v strede; kde ste, ukazuje zvýraznená téma v menu. */
export function ThemePage() {
  const { theme: slug } = useParams()
  const theme = themes.find((item) => item.slug === slug) ?? themes[0]
  const items = getSituations().filter((situation) => situation.themes.includes(theme.slug))

  return (
    <Page title={theme.name} className="theme-page">
      <h1>{theme.name}</h1>
      <ResultList items={items} label={`Situácie v téme ${theme.name}`} />
      <ChatLauncher />
    </Page>
  )
}
