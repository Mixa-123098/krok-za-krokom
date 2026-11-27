import { Breadcrumbs } from '@id-sk/react'
import { useParams } from 'react-router-dom'
import { ChatLauncher } from '@/features/chat'
import { ResultList } from '@/features/search'
import { situations } from '@/data/situations'
import { themes } from '@/data/themes'
import { Page } from '@/shared/ui'
import './ThemePage.scss'

export function ThemePage() {
  const { theme: slug } = useParams()
  const theme = themes.find((item) => item.slug === slug) ?? themes[0]
  const items = situations.filter((situation) => situation.themes.includes(theme.slug))

  return (
    <Page title={theme.name} className="theme-page">
      <Breadcrumbs collapseMobile items={[{ label: 'Úvod', href: '/' }, { label: theme.name }]} />
      <h1>{theme.name}</h1>
      <ResultList items={items} label={`Situácie v téme ${theme.name}`} />
      <ChatLauncher />
    </Page>
  )
}
