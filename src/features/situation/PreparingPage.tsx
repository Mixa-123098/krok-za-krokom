import { Breadcrumbs } from '@id-sk/react'
import { useParams } from 'react-router-dom'
import { ChatLauncher } from '@/features/chat'
import { useSituations } from '@/data/contentStore'
import { getThemes } from '@/data/localized'
import { useLang, useTexts } from '@/shared/i18n'
import { Notice, Page } from '@/shared/ui'
import { situationTexts } from './texts'
import './PreparingPage.scss'
import { withBase } from '@/shared/routing'

/** Stránka pre situáciu, ktorej postup ešte nie je hotový. */
export function PreparingPage() {
  const { slug } = useParams()
  const t = useTexts(situationTexts)
  const themes = getThemes(useLang())
  const situation = useSituations().find((item) => item.slug === slug)
  const theme = themes.find((item) => item.slug === situation?.themes[0]) ?? themes[0]
  const title = situation?.title ?? t.preparingTitle

  return (
    <Page title={title} className="preparing-page">
      <Breadcrumbs
        collapseMobile
        aria-label={t.breadcrumbs}
        items={[
          { label: t.home, href: withBase('/') },
          { label: theme.name, href: withBase(`/tema/${theme.slug}`) },
          { label: title },
        ]}
      />
      <h1>{title}</h1>
      <Notice>{t.preparing}</Notice>
      <ChatLauncher />
    </Page>
  )
}
