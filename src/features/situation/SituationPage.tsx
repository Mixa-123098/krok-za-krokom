import { Breadcrumbs, Button, Checkbox, CheckboxGroup } from '@id-sk/react'
import { ExternalLink } from 'lucide-react'
import { useEffect, useState } from 'react'
import { links } from '@/data/links'
import { residencePermitLoss as situation, type SectionId, situationSections } from '@/data/situationDetail'
import { Page } from '@/shared/ui'
import { DeadlineCard } from './DeadlineCard'
import { DetailList } from './DetailList'
import { DocumentStatus } from './DocumentStatus'
import { ProcedureSteps } from './ProcedureSteps'
import { SectionMenu } from './SectionMenu'
import { useActiveSection } from './useActiveSection'
import './SituationPage.scss'

const newWindow = <span className="sr-only"> (otvorí sa v novom okne)</span>
const sectionIds = situationSections.map((section) => section.id)

export function SituationPage() {
  const [active, setActive] = useActiveSection(sectionIds)

  // Pri príchode s kotvou (napr. #doklady) sa posunie na danú sekciu.
  useEffect(() => {
    const id = window.location.hash.slice(1) as SectionId
    if (sectionIds.includes(id)) document.getElementById(id)?.scrollIntoView({ block: 'start' })
  }, [])
  const [checked, setChecked] = useState(() => situation.documents.map(() => false))
  const [touched, setTouched] = useState(false)

  const goToSection = (id: SectionId) => {
    setActive(id)
    const heading = document.getElementById(`${id}-nadpis`)
    document.getElementById(id)?.scrollIntoView({ block: 'start' })
    heading?.focus({ preventScroll: true })
    history.replaceState(null, '', `#${id}`)
  }

  const toggleDocument = (index: number) => {
    setTouched(true)
    setChecked((values) => values.map((value, i) => (i === index ? !value : value)))
  }

  return (
    <Page title={situation.title} className="situation-page">
      <Breadcrumbs
        collapseMobile
        items={[
          { label: 'Úvod', href: '/' },
          { label: situation.theme.name, href: `/tema/${situation.theme.slug}` },
          { label: situation.title },
        ]}
      />

      <div className="situation-page__columns">
        <h1 className="situation-page__title">{situation.title}</h1>

        <aside className="situation-page__sidebar">
          <DeadlineCard {...situation.deadline} />
          <SectionMenu sections={situationSections} active={active} onSelect={goToSection} />
        </aside>

        <div className="situation-page__content">
          <section id="lehota" className="situation-section" aria-labelledby="lehota-nadpis">
            <h2 id="lehota-nadpis" tabIndex={-1}>Lehota</h2>
            <p className="situation-section__lead">{situation.deadline.title}</p>
            <p>{situation.deadline.text}.</p>
          </section>

          <section id="postup" className="situation-section" aria-labelledby="postup-nadpis">
            <h2 id="postup-nadpis" tabIndex={-1}>Postup</h2>
            <ProcedureSteps steps={situation.steps} />
          </section>

          <section id="institucia" className="situation-section" aria-labelledby="institucia-nadpis">
            <h2 id="institucia-nadpis" tabIndex={-1}>Inštitúcia</h2>
            <p className="situation-section__lead">{situation.institution.name}</p>
            <DetailList items={situation.institution.details} />
            <p>{situation.institution.note}</p>
            <Button asChild variant="tertiary">
              <a href={situation.institution.mapUrl} target="_blank" rel="noreferrer">
                Zobraziť na mape
                <ExternalLink size={20} aria-hidden="true" />
                {newWindow}
              </a>
            </Button>
          </section>

          <section id="doklady" className="situation-section" aria-labelledby="doklady-nadpis">
            <h2 id="doklady-nadpis" tabIndex={-1}>Potrebné doklady</h2>
            <CheckboxGroup legend="Označte, čo už máte pripravené.">
              {situation.documents.map((document, index) => (
                <Checkbox
                  key={document}
                  id={`doklad-${index + 1}`}
                  label={document}
                  checked={checked[index]}
                  onChange={() => toggleDocument(index)}
                />
              ))}
            </CheckboxGroup>
            <Button asChild variant="secondary">
              <a href={links.applicationForm} target="_blank" rel="noreferrer">
                Stiahnuť žiadosť
                {newWindow}
              </a>
            </Button>
            <div className="situation-section__status" aria-live="polite">
              {touched && <DocumentStatus documents={situation.documents} checked={checked} />}
            </div>
          </section>

          <section id="objednanie" className="situation-section" aria-labelledby="objednanie-nadpis">
            <h2 id="objednanie-nadpis" tabIndex={-1}>Ako si objednám termín</h2>
            <p>{situation.booking.text}</p>
            <Button asChild>
              <a href={situation.booking.url} target="_blank" rel="noreferrer">
                Otvoriť objednávací systém
                <ExternalLink size={20} aria-hidden="true" />
                {newWindow}
              </a>
            </Button>
          </section>

          <section id="kontrola" className="situation-section" aria-labelledby="kontrola-nadpis">
            <h2 id="kontrola-nadpis" tabIndex={-1}>Ako skontrolujem termín</h2>
            <p>{situation.check}</p>
          </section>
        </div>
      </div>
    </Page>
  )
}
