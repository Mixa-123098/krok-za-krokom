import { Breadcrumbs, Button, Checkbox, CheckboxGroup } from '@id-sk/react'
import { ExternalLink } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { links } from '@/data/links'
import { useSituationDetail } from '@/data/contentStore'
import { bookingSteps, type SectionId, sectionsOf, type SituationDetail } from '@/data/situationDetail'
import { Hint, Notice, Page } from '@/shared/ui'
import { DeadlineCard } from './DeadlineCard'
import { DetailList } from './DetailList'
import { DocumentStatus } from './DocumentStatus'
import { ProcedureSteps } from './ProcedureSteps'
import { SectionMenu } from './SectionMenu'
import { useActiveSection } from './useActiveSection'
import './SituationPage.scss'

const newWindow = <span className="sr-only"> (otvorí sa v novom okne)</span>

function ExternalLinkText({ href, children }: { href: string; children: string }) {
  return (
    <Hint text="Otvorí sa v novom okne">
      <a href={href} target="_blank" rel="noreferrer" className="situation-section__external">
        {children}
        <ExternalLink size={18} aria-hidden="true" />
        {newWindow}
      </a>
    </Hint>
  )
}

export function SituationPage() {
  const { slug } = useParams()
  const situation = useSituationDetail(slug)
  if (!situation) return <Navigate to="/" replace />
  // key: pri prechode na inú situáciu sa stav (označené doklady, aktívna sekcia) začne odznova.
  return <SituationContent key={situation.slug} situation={situation} />
}

/**
 * Stránka situácie podľa SDS prototypu (zmena #1 po testovaní): všetky sekcie na jednej stránke.
 * Hore veľká lehota a nápoveda „Ďalej: Postup“, vľavo pevné bočné menu so zvýraznenou sekciou.
 */
function SituationContent({ situation }: { situation: SituationDetail }) {
  const sections = useMemo(() => sectionsOf(situation), [situation])
  const sectionIds = useMemo(() => sections.map((section) => section.id), [sections])
  const [active, setActive] = useActiveSection(sectionIds)
  const [checked, setChecked] = useState(() => situation.documents.map(() => false))
  const [touched, setTouched] = useState(false)

  // Pri príchode s kotvou (napr. #doklady) sa posunie na danú sekciu.
  useEffect(() => {
    const id = window.location.hash.slice(1) as SectionId
    if (sectionIds.includes(id)) document.getElementById(id)?.scrollIntoView({ block: 'start' })
  }, [sectionIds])

  const goToSection = (id: SectionId) => {
    setActive(id)
    document.getElementById(id)?.scrollIntoView({ block: 'start' })
    document.getElementById(`${id}-nadpis`)?.focus({ preventScroll: true })
    history.replaceState(null, '', `#${id}`)
  }

  const toggleDocument = (index: number) => {
    setTouched(true)
    setChecked((values) => values.map((value, i) => (i === index ? !value : value)))
  }

  const nextSection = sections[1]

  return (
    <Page title={situation.title} className="situation-page">
      <Breadcrumbs
        className="situation-page__breadcrumbs"
        items={[
          { label: 'Úvod', href: '/' },
          { label: situation.theme.name, href: `/tema/${situation.theme.slug}` },
          { label: situation.title },
        ]}
      />
      <h1 className="sr-only">{situation.title}</h1>

      <div className="situation-page__columns">
        <aside className="situation-page__sidebar">
          <div className="situation-page__sidebar-deadline">
            <DeadlineCard {...situation.deadline} />
          </div>
          <SectionMenu sections={sections} active={active} onSelect={goToSection} />
        </aside>

        <section id="lehota" className="situation-page__lehota" aria-labelledby="lehota-nadpis">
          <h2 id="lehota-nadpis" className="sr-only" tabIndex={-1}>Lehota</h2>
          <p className={`situation-page__deadline situation-page__deadline--${situation.deadline.urgency}`}>
            {situation.deadline.title}
          </p>
          <p className="situation-page__deadline-text">{situation.deadline.text}</p>
          <Hint text="Prejsť na ďalšiu časť stránky">
            <Button variant="tertiary" size="sm" className="situation-page__next" onClick={() => goToSection(nextSection.id)}>
              Ďalej: {nextSection.label}
            </Button>
          </Hint>
        </section>

        <div className="situation-page__content">
          <section id="postup" className="situation-section" aria-labelledby="postup-nadpis">
            <h2 id="postup-nadpis" tabIndex={-1}>Postup</h2>
            <ProcedureSteps steps={situation.steps} />
          </section>

          <section id="institucia" className="situation-section" aria-labelledby="institucia-nadpis">
            <h2 id="institucia-nadpis" tabIndex={-1}>Inštitúcia</h2>
            <p className="situation-section__lead">{situation.institution.name}</p>
            <DetailList
              items={situation.institution.details}
              links={situation.institution.mapUrl ? { Adresa: <ExternalLinkText href={situation.institution.mapUrl}>Zobraziť na mape</ExternalLinkText> } : undefined}
            />
            <p className="body-small">{situation.institution.note}</p>
          </section>

          <section id="doklady" className="situation-section" aria-labelledby="doklady-nadpis">
            <h2 id="doklady-nadpis" tabIndex={-1}>Potrebné doklady</h2>
            <CheckboxGroup legend="Označte si, čo už máte pripravené.">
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
            {situation.applicationForm && (
              <Hint text="Otvorí sa v novom okne">
                <Button asChild variant="secondary">
                  <a href={situation.applicationForm} target="_blank" rel="noreferrer">
                    Stiahnuť žiadosť
                    {newWindow}
                  </a>
                </Button>
              </Hint>
            )}
            <div className="situation-section__status" aria-live="polite">
              {touched && <DocumentStatus documents={situation.documents} checked={checked} />}
            </div>
          </section>

          {situation.appointment && (
            <>
              <section id="objednanie" className="situation-section" aria-labelledby="objednanie-nadpis">
                <h2 id="objednanie-nadpis" tabIndex={-1}>Ako si objednám termín?</h2>
                <ol className="situation-section__steps">
                  {bookingSteps.map((step, index) => (
                    <li key={step}>
                      <span className="situation-section__step-title">{index + 1}. {step}</span>
                      {index === 0 && <ExternalLinkText href={links.bookingSystem}>Otvoriť objednávací systém</ExternalLinkText>}
                    </li>
                  ))}
                </ol>
                <Notice title="Najbližší voľný termín je až po lehote?">Zavolajte na oddelenie a dohodnite sa, čo máte robiť.</Notice>
              </section>

              <section id="kontrola" className="situation-section" aria-labelledby="kontrola-nadpis">
                <h2 id="kontrola-nadpis" tabIndex={-1}>Ako skontrolujem termín?</h2>
                <p>Po objednaní vám príde e-mail s potvrdením termínu.</p>
                <p className="situation-section__with-link">
                  Ak e-mail nepríde, otvorte objednávací systém a skontrolujte termín tam.
                  <ExternalLinkText href={links.bookingSystem}>Otvoriť objednávací systém</ExternalLinkText>
                </p>
                <p>Ak termín v systéme nie je, zavolajte na oddelenie.</p>
              </section>
            </>
          )}
        </div>
      </div>
    </Page>
  )
}
