import { Breadcrumbs, Button, Checkbox, CheckboxGroup } from '@id-sk/react'
import { ChevronLeft } from 'lucide-react'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { links } from '@/data/links'
import { useReview, useSituationDetail } from '@/data/contentStore'
import { foreignPoliceSource, useCity } from '@/data/foreignPolice'
import { bookingStepsFor, foreignPoliceFor, sectionsOf } from '@/data/localized'
import type { SectionId, SituationDetail } from '@/data/situationDetail'
import { applyAnswers, isOtherResidence, questionFor, readAnswers } from '@/data/situationQuestions'
import { useLang, useTexts } from '@/shared/i18n'
import { Hint, Notice, Page } from '@/shared/ui'
import { DeadlineCard } from './DeadlineCard'
import { DocumentStatus } from './DocumentStatus'
import { ExternalLinkText } from './ExternalLinkText'
import { InstitutionContact } from './InstitutionContact'
import { InstitutionDetails } from './InstitutionDetails'
import { OtherResidencePage } from './OtherResidencePage'
import { ProcedureSteps } from './ProcedureSteps'
import { SectionMenu } from './SectionMenu'
import { SituationQuestion } from './SituationQuestion'
import { SourceLine } from './SourceLine'
import { situationTexts } from './texts'
import { useActiveSection } from './useActiveSection'
import './SituationPage.scss'
import { withBase } from '@/shared/routing'

/**
 * Pri niektorých situáciách sa najprv opýta na typ pobytu alebo poistenia. Odpoveď je v adrese,
 * takže funguje krok späť, obnovenie stránky aj zmena jazyka.
 */
export function SituationPage() {
  const { slug } = useParams()
  const lang = useLang()
  const situation = useSituationDetail(slug)
  const [params, setParams] = useSearchParams()

  // Otázka a postup majú rovnakú cestu, preto presun hore a fokus na obsah nespraví App.
  const search = params.toString()
  const lastSearch = useRef(search)
  useEffect(() => {
    if (lastSearch.current === search) return
    lastSearch.current = search
    window.scrollTo(0, 0)
    document.getElementById('obsah')?.focus({ preventScroll: true })
  }, [search])

  if (!situation) return <Navigate to="/" replace />

  const question = questionFor(situation.slug)
  const answers = readAnswers(params)
  if (question && !answers[question]) {
    return (
      <SituationQuestion
        key={situation.slug}
        situation={situation}
        question={question}
        onAnswer={(value) => setParams({ ...Object.fromEntries(params), [question]: value })}
      />
    )
  }
  if (isOtherResidence(situation.slug, answers)) return <OtherResidencePage situation={situation} />

  // key: pri prechode na inú situáciu alebo odpoveď sa stav (označené doklady, aktívna sekcia) začne odznova.
  const key = question ? `${situation.slug}-${answers[question]}` : situation.slug
  return <SituationContent key={key} situation={applyAnswers(situation, answers, lang)} />
}

/**
 * Stránka situácie podľa SDS prototypu (zmena #1 po testovaní): všetky sekcie na jednej stránke.
 * Hore veľká lehota a nápoveda „Ďalej: Postup“, vľavo pevné bočné menu so zvýraznenou sekciou.
 */
function SituationContent({ situation }: { situation: SituationDetail }) {
  const lang = useLang()
  const t = useTexts(situationTexts)
  const sections = useMemo(() => sectionsOf(situation, lang), [situation, lang])
  const sectionIds = useMemo(() => sections.map((section) => section.id), [sections])
  const [active, setActive] = useActiveSection(sectionIds)
  const [checked, setChecked] = useState(() => situation.documents.map(() => false))
  const [touched, setTouched] = useState(false)

  // Pri príchode s kotvou (napr. #doklady) sa posunie na danú sekciu.
  useEffect(() => {
    const id = window.location.hash.slice(1) as SectionId
    if (sectionIds.includes(id)) document.getElementById(id)?.scrollIntoView({ block: 'start' })
  }, [sectionIds])

  // Blok lehoty má siahať presne po spodok prvej obrazovky, aby „Ďalej“ bolo vidieť aj pri väčšom písme
  // alebo priblížení: odstup zhora sa meria, nie odhaduje (pri zmene veľkosti okna aj priblíženia sa prepočíta).
  const lehotaRef = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const element = lehotaRef.current
    if (!element) return
    const measure = () => {
      element.style.setProperty('--lehota-top', `${element.getBoundingClientRect().top + window.scrollY}px`)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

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
  const review = useReview(situation.slug)
  const city = useCity()
  // Postup na polícii: oddelenie podľa vybraného mesta; inak inštitúcia z postupu (napr. poisťovňa).
  const institution = situation.appointment ? foreignPoliceFor(city, lang) : situation.institution
  const institutionSources = situation.appointment
    ? [foreignPoliceSource, ...(situation.sources?.institucia ?? [])]
    : situation.sources?.institucia
  const sources = situation.sources ?? {}
  const verifiedDate =
    review?.status === 'approved'
      ? new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, { day: 'numeric', month: 'numeric', year: 'numeric' }).format(new Date(review.date))
      : undefined

  return (
    <Page title={situation.title} className="situation-page">
      <Breadcrumbs
        className="situation-page__breadcrumbs"
        aria-label={t.breadcrumbs}
        items={[
          { label: t.home, href: withBase('/') },
          { label: situation.theme.name, href: withBase(`/tema/${situation.theme.slug}`) },
          { label: situation.title },
        ]}
      />
      {/* Mobil: namiesto omrviniek odkaz o úroveň vyššie (na tému) a viditeľný nadpis situácie. */}
      <Link className="situation-page__back" to={`/tema/${situation.theme.slug}`}>
        <ChevronLeft size={20} aria-hidden="true" />
        <span>{situation.theme.name}</span>
      </Link>
      <h1 className="situation-page__title">{situation.title}</h1>

      <div className="situation-page__columns">
        <aside className="situation-page__sidebar">
          <div className="situation-page__sidebar-deadline">
            <DeadlineCard {...situation.deadline} />
          </div>
          <SectionMenu sections={sections} active={active} onSelect={goToSection} />
          {/* Desktop a tablet: kontakt pod menu sekcií, pri posúvaní zostáva na očiach. */}
          <div className="situation-page__sidebar-contact">
            <InstitutionContact institution={institution} />
          </div>
        </aside>

        <section id="lehota" ref={lehotaRef} className="situation-page__lehota" aria-labelledby="lehota-nadpis">
          <h2 id="lehota-nadpis" className="sr-only" tabIndex={-1}>{sections[0].label}</h2>
          {/* Neoverený alebo neaktuálny postup: upozornenie ešte pred lehotou, ktorá môže byť nesprávna. */}
          {review && review.status !== 'approved' && (
            <div className="situation-page__review">
              {review.status === 'outdated' ? (
                <Notice title={t.outdatedTitle} tone="error">{t.outdatedText}</Notice>
              ) : (
                <Notice title={t.unverifiedTitle}>{t.unverifiedText}</Notice>
              )}
            </div>
          )}
          <p className={`situation-page__deadline situation-page__deadline--${situation.deadline.urgency}`}>
            {situation.deadline.title}
          </p>
          <p className="situation-page__deadline-text">{situation.deadline.text}</p>
          {/* Mobil: lehota ako karta (rovnaká ako v bočnom menu na desktope) a pod ňou kontakt. */}
          <div className="situation-page__mobile-deadline">
            <DeadlineCard {...situation.deadline} />
          </div>
          <SourceLine sources={sources.lehota} />
          <div className="situation-page__mobile-contact">
            <InstitutionContact institution={institution} />
          </div>
          <Hint text={t.nextHint}>
            <Button variant="tertiary" size="sm" className="situation-page__next" onClick={() => goToSection(nextSection.id)}>
              {t.next}: {nextSection.label}
            </Button>
          </Hint>
        </section>

        <div className="situation-page__content">
          <section id="postup" className="situation-section" aria-labelledby="postup-nadpis">
            <h2 id="postup-nadpis" tabIndex={-1}>{sections[1].label}</h2>
            <ProcedureSteps steps={situation.steps} />
            <SourceLine sources={sources.postup} />
          </section>

          <section id="institucia" className="situation-section" aria-labelledby="institucia-nadpis">
            <h2 id="institucia-nadpis" tabIndex={-1}>{sections[2].label}</h2>
            <InstitutionDetails institution={institution} police={situation.appointment} sources={institutionSources} />
          </section>

          <section id="doklady" className="situation-section" aria-labelledby="doklady-nadpis">
            <h2 id="doklady-nadpis" tabIndex={-1}>{sections[3].label}</h2>
            <CheckboxGroup legend={t.documentsLegend}>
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
              <Hint text={t.newWindowHint}>
                <Button asChild variant="secondary">
                  <a href={situation.applicationForm} target="_blank" rel="noreferrer">
                    {t.downloadForm}
                    <span className="sr-only">{t.newWindow}</span>
                  </a>
                </Button>
              </Hint>
            )}
            <div className="situation-section__status" aria-live="polite">
              {touched && <DocumentStatus documents={situation.documents} checked={checked} />}
            </div>
            <SourceLine sources={sources.doklady} />
          </section>

          {situation.appointment && (
            <>
              <section id="objednanie" className="situation-section" aria-labelledby="objednanie-nadpis">
                <h2 id="objednanie-nadpis" tabIndex={-1}>{sections[4]?.label}</h2>
                <ol className="situation-section__steps">
                  {bookingStepsFor(lang).map((step, index) => (
                    <li key={step}>
                      <span className="situation-section__step-title">{index + 1}. {step}</span>
                      {index === 0 && <ExternalLinkText href={links.bookingSystem}>{t.openBooking}</ExternalLinkText>}
                    </li>
                  ))}
                </ol>
                <Notice title={t.lateTitle}>{t.lateText}</Notice>
                <SourceLine sources={sources.objednanie} />
              </section>

              <section id="kontrola" className="situation-section" aria-labelledby="kontrola-nadpis">
                <h2 id="kontrola-nadpis" tabIndex={-1}>{sections[5]?.label}</h2>
                <p>{t.checkEmail}</p>
                <p className="situation-section__with-link">
                  {t.checkSystem}
                  <ExternalLinkText href={links.bookingSystem}>{t.openBooking}</ExternalLinkText>
                </p>
                <p>{t.checkCall}</p>
                <SourceLine sources={sources.kontrola} />
              </section>
            </>
          )}

          {verifiedDate && <p className="situation-page__verified">{t.verifiedOn} {verifiedDate}.</p>}
        </div>
      </div>
    </Page>
  )
}
