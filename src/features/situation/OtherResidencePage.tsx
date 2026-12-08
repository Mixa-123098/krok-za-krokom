import { foreignPoliceSource, useCity } from '@/data/foreignPolice'
import { foreignPoliceFor, sectionsOf } from '@/data/localized'
import type { SituationDetail } from '@/data/situationDetail'
import { useLang, useTexts } from '@/shared/i18n'
import { Notice, Page } from '@/shared/ui'
import { BackButton } from './BackButton'
import { InstitutionContact } from './InstitutionContact'
import { InstitutionDetails } from './InstitutionDetails'
import { questionTexts } from './questionTexts'
import './OtherResidencePage.scss'

/** Predĺženie iného pobytu ako na štúdium: overený postup nemáme, preto len kontakt na cudzineckú políciu. */
export function OtherResidencePage({ situation }: { situation: SituationDetail }) {
  const lang = useLang()
  const t = useTexts(questionTexts)
  const city = useCity()
  const institution = foreignPoliceFor(city, lang)
  const sectionLabel = sectionsOf(situation, lang).find((section) => section.id === 'institucia')?.label

  return (
    <Page title={situation.title} className="other-residence">
      <BackButton situation={situation} />
      <h1>{situation.title}</h1>
      <Notice title={t.otherResidenceTitle}>{t.otherResidenceText}</Notice>
      <InstitutionContact institution={institution} />
      <section className="situation-section" aria-labelledby="institucia-nadpis">
        <h2 id="institucia-nadpis">{sectionLabel}</h2>
        <InstitutionDetails institution={institution} police sources={[foreignPoliceSource]} />
      </section>
    </Page>
  )
}
