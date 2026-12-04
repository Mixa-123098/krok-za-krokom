import { Breadcrumbs } from '@id-sk/react'
import { useParams } from 'react-router-dom'
import { ChatLauncher } from '@/features/chat'
import { getSituations } from '@/data/contentStore'
import { themes } from '@/data/themes'
import { Notice, Page } from '@/shared/ui'
import './PreparingPage.scss'

/** Stránka pre situáciu, ktorej postup ešte nie je hotový. */
export function PreparingPage() {
  const { slug } = useParams()
  const situation = getSituations().find((item) => item.slug === slug)
  const theme = themes.find((item) => item.slug === situation?.themes[0]) ?? themes[0]
  const title = situation?.title ?? 'Postup sa pripravuje'

  return (
    <Page title={title} className="preparing-page">
      <Breadcrumbs
        collapseMobile
        items={[
          { label: 'Úvod', href: '/' },
          { label: theme.name, href: `/tema/${theme.slug}` },
          { label: title },
        ]}
      />
      <h1>{title}</h1>
      <Notice>Tento postup ešte pripravujeme.</Notice>
      <ChatLauncher />
    </Page>
  )
}
