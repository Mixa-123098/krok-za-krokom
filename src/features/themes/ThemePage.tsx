import { useParams } from 'react-router-dom'
import { ChatLauncher } from '@/features/chat'
import { ResultList } from '@/features/search'
import { useSituations } from '@/data/contentStore'
import { getThemes } from '@/data/localized'
import { defineTexts, useLang, useTexts } from '@/shared/i18n'
import { Page } from '@/shared/ui'
import './ThemePage.scss'

/** Stránka témy podľa SDS: nadpis a zoznam situácií v strede; kde ste, ukazuje zvýraznená téma v menu. */
const texts = defineTexts({
  sk: { list: (theme: string) => `Situácie v téme ${theme}` },
  en: { list: (theme: string) => `Situations in the topic ${theme}` },
  uk: { list: (theme: string) => `Ситуації в темі ${theme}` },
})

export function ThemePage() {
  const t = useTexts(texts)
  const themes = getThemes(useLang())
  const situations = useSituations()
  const { theme: slug } = useParams()
  const theme = themes.find((item) => item.slug === slug) ?? themes[0]
  const items = situations.filter((situation) => situation.themes.includes(theme.slug))

  return (
    <Page title={theme.name} className="theme-page">
      <h1>{theme.name}</h1>
      <ResultList items={items} label={t.list(theme.name)} />
      <ChatLauncher />
    </Page>
  )
}
