import { Breadcrumbs, Button, Checkbox } from '@id-sk/react'
import { useEffect, useState } from 'react'
import { requiredDocuments, situationSections } from '@/data/situationDetail'
import './SituationPage.css'

export function SituationPage() {
  const [active, setActive] = useState('lehota')
  const [checked, setChecked] = useState<boolean[]>([false, false, false])
  const [touched, setTouched] = useState(false)
  const allReady = checked.every(Boolean)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.4] },
    )
    situationSections.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActive(id)
  }

  return (
    <main className="situation-page">
      <Breadcrumbs
        collapseMobile
        items={[
          { label: 'Úvod', href: '/' },
          { label: 'Strata dokladov', href: '/tema/strata-dokladov' },
          { label: 'Strata dokladu o pobyte' },
        ]}
      />
      <div className="situation-title-mobile">
        <p className="eyebrow">Strata dokladov</p>
        <h1>Strata dokladu o pobyte</h1>
      </div>
      <div className="situation-layout">
        <aside className="situation-sidebar">
          <div className="deadline-alert" role="status">
            <span aria-hidden="true">◷</span>
            <p><strong>Máte 5 pracovných dní</strong><br />na ohlásenie straty a žiadosť o nový doklad o pobyte</p>
          </div>
          <nav aria-label="Časti postupu" className="section-menu">
            {situationSections.map((section) => (
              <Button
                key={section.id}
                variant="tertiary"
                className={active === section.id ? 'active' : ''}
                aria-current={active === section.id ? 'location' : undefined}
                leftIcon={<span>{section.icon}</span>}
                rightIcon="›"
                onClick={() => scrollTo(section.id)}
              >
                {section.label}
              </Button>
            ))}
          </nav>
        </aside>
        <article className="situation-content">
          <h1>Strata dokladu o pobyte</h1>
          <section id="lehota">
            <p className="eyebrow">Lehota</p>
            <h2>Máte 5 pracovných dní</h2>
            <p>Stratu alebo odcudzenie dokladu o pobyte oznámte cudzineckej polícii do 5 pracovných dní. V rovnakej lehote požiadajte o vydanie nového dokladu.</p>
          </section>
          <section id="postup">
            <p className="eyebrow">Postup</p>
            <h2>Čo potrebujete urobiť</h2>
            <ol className="steps-list">
              <li><span>1</span><div><strong>Ohláste stratu alebo krádež</strong><p>Čo najskôr kontaktujte políciu a oznámte, čo sa stalo.</p></div></li>
              <li><span>2</span><div><strong>Pripravte si doklady</strong><p>Skontrolujte si zoznam dokladov nižšie.</p></div></li>
              <li><span>3</span><div><strong>Objednajte si termín</strong><p>Navštívte príslušné oddelenie cudzineckej polície.</p></div></li>
            </ol>
          </section>
          <section id="institucia">
            <p className="eyebrow">Inštitúcia</p>
            <h2>Oddelenie cudzineckej polície</h2>
            <p>Žiadosť podáte osobne na oddelení cudzineckej polície podľa miesta vášho pobytu.</p>
            <a className="text-link" href="https://www.minv.sk/?ocp" target="_blank" rel="noreferrer">Nájsť oddelenie cudzineckej polície</a>
          </section>
          <section id="doklady">
            <p className="eyebrow">Potrebné doklady</p>
            <h2>Pripravte si tieto doklady</h2>
            <div className="documents-list">
              {requiredDocuments.map((document, index) => (
                <Checkbox
                  key={document}
                  id={`document-${index}`}
                  label={document}
                  checked={checked[index]}
                  onChange={() => {
                    setTouched(true)
                    setChecked((values) => values.map((value, itemIndex) => itemIndex === index ? !value : value))
                  }}
                />
              ))}
            </div>
            {touched && (
              allReady ? (
                <div className="status-block success" role="status">✓ <strong>Všetko je pripravené</strong></div>
              ) : (
                <ul className="document-status" aria-live="polite">
                  {requiredDocuments.map((document, index) => (
                    <li key={document} className={checked[index] ? 'ready' : 'missing'}>
                      {checked[index] ? '✓ Pripravené: ' : '! Treba doniesť: '} {document}
                    </li>
                  ))}
                </ul>
              )
            )}
          </section>
          <section id="objednanie">
            <p className="eyebrow">Ako si objednám termín</p>
            <h2>Objednajte sa online</h2>
            <p>V objednávacom systéme vyberte pracovisko cudzineckej polície a voľný termín.</p>
            <Button asChild><a href="https://www.minv.sk/?objednavanie-osob-na-ocp" target="_blank" rel="noreferrer">Otvoriť objednávací systém</a></Button>
          </section>
          <section id="kontrola">
            <p className="eyebrow">Ako skontrolujem termín</p>
            <h2>Skontrolujte potvrdenie</h2>
            <p>Po objednaní vám príde potvrdenie e-mailom. Nájdete v ňom dátum, čas a miesto návštevy.</p>
          </section>
        </article>
      </div>
    </main>
  )
}
