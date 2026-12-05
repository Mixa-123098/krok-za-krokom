import { Breadcrumbs, Button, Checkbox, Input, Radio, RadioGroup, Textarea } from '@id-sk/react'
import { ArrowDown, ArrowUp, ExternalLink, Plus, Trash2 } from 'lucide-react'
import { type FormEvent, useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { editDate, getSituationDetail, getSituations, resetSituation, saveSituation, useContent, useSituationDetail } from '@/data/contentStore'
import { links } from '@/data/links'
import type { SituationDetail, Urgency } from '@/data/situationDetail'
import { ErrorSummary, type FieldError, Hint, Notice, Tag } from '@/shared/ui'
import { reviewLabels } from './labels'
import './SituationEditor.scss'
import { withBase } from '@/shared/routing'

/** Časti formulára v rovnakom poradí ako na stránke postupu. */
const parts = [
  { id: 'zakladne', label: 'Základné údaje' },
  { id: 'lehota', label: 'Lehota' },
  { id: 'postup', label: 'Postup' },
  { id: 'institucia', label: 'Inštitúcia' },
  { id: 'doklady', label: 'Potrebné doklady' },
  { id: 'termin', label: 'Objednanie termínu' },
]

const urgencies: { value: Urgency; label: string; hint: string }[] = [
  { value: 'high', label: 'Vysoká – červená', hint: 'Lehota je kratšia ako 5 dní.' },
  { value: 'medium', label: 'Stredná – oranžová', hint: 'Lehota je 5 až 10 dní.' },
  { value: 'low', label: 'Nízka – modrá', hint: 'Lehota je dlhšia alebo nie je v dňoch.' },
]

function validate(draft: SituationDetail): FieldError[] {
  const errors: FieldError[] = []
  if (!draft.title.trim()) errors.push({ fieldId: 'ed-nazov', message: 'Zadajte názov postupu.' })
  if (!draft.deadline.title.trim()) errors.push({ fieldId: 'ed-lehota', message: 'Zadajte lehotu.' })
  draft.steps.forEach((step, index) => {
    if (!step.title.trim()) errors.push({ fieldId: `ed-krok-${index}`, message: `Zadajte názov kroku ${index + 1}.` })
  })
  if (!draft.steps.length) errors.push({ fieldId: 'ed-pridat-krok', message: 'Pridajte aspoň jeden krok.' })
  if (!draft.appointment && !draft.institution.name.trim()) errors.push({ fieldId: 'ed-institucia', message: 'Zadajte názov inštitúcie.' })
  draft.documents.forEach((document, index) => {
    if (!document.trim()) errors.push({ fieldId: `ed-doklad-${index}`, message: `Vyplňte doklad ${index + 1} alebo ho odstráňte.` })
  })
  if (!draft.documents.length) errors.push({ fieldId: 'ed-pridat-doklad', message: 'Pridajte aspoň jeden doklad.' })
  return errors
}

/** Presunie položku zoznamu o jedno miesto hore alebo dole. */
function move<T>(items: T[], index: number, offset: -1 | 1) {
  const next = [...items]
  const [item] = next.splice(index, 1)
  next.splice(index + offset, 0, item)
  return next
}

export function SituationEditor() {
  const { slug } = useParams()
  const detail = useSituationDetail(slug)
  if (!detail) return <Navigate to="/admin/postupy" replace />
  return <EditorForm key={slug} detail={detail} />
}

/**
 * Úprava postupu: formulár má rovnaké časti ako stránka postupu, bočné menu vedie na každú časť
 * a tlačidlá Uložiť a Zrušiť sú stále viditeľné dole. Po uložení postup čaká na kontrolu.
 */
function EditorForm({ detail }: { detail: SituationDetail }) {
  const content = useContent()
  const situation = getSituations(content).find((item) => item.slug === detail.slug)
  const [draft, setDraft] = useState<SituationDetail>(() => structuredClone(detail))
  const [description, setDescription] = useState(situation?.description ?? '')
  const [errors, setErrors] = useState<FieldError[]>([])
  const [attempts, setAttempts] = useState(0)
  const [saved, setSaved] = useState(false)
  const savedRef = useRef<HTMLDivElement>(null)
  const review = content.reviews[detail.slug]
  const edited = Boolean(editDate(detail.slug, content))

  useEffect(() => {
    document.title = `Upraviť: ${detail.title} – Správa obsahu – Krok za krokom`
  }, [detail.title])

  useEffect(() => {
    if (saved) savedRef.current?.focus()
  }, [saved])

  const errorFor = (fieldId: string) => errors.find((error) => error.fieldId === fieldId)?.message
  const change = (patch: Partial<SituationDetail>) => {
    setDraft((current) => ({ ...current, ...patch }))
    setSaved(false)
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const found = validate(draft)
    setErrors(found)
    setAttempts((count) => count + 1)
    if (found.length) return
    saveSituation({ ...draft, title: draft.title.trim() }, description.trim())
    setSaved(true)
  }

  const restore = () => {
    if (!window.confirm('Vrátiť postup do pôvodného znenia? Vaše úpravy sa stratia.')) return
    resetSituation(detail.slug)
    // Formulár ukáže pôvodné znenie hneď, bez opätovného otvorenia stránky.
    const original = getSituationDetail(detail.slug)
    if (original) setDraft(structuredClone(original))
    setDescription(getSituations().find((item) => item.slug === detail.slug)?.description ?? '')
    setErrors([])
    setSaved(false)
  }

  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <main id="obsah" tabIndex={-1} className="page situation-editor">
      <Breadcrumbs
        items={[
          { label: 'Správa obsahu', href: withBase('/admin') },
          { label: 'Postupy', href: withBase('/admin/postupy') },
          { label: detail.title },
        ]}
      />
      <header className="situation-editor__header">
        <h1>Upraviť postup</h1>
        <div className="situation-editor__summary">
          <span className="situation-editor__name">{detail.title}</span>
          {review && <Tag tone={reviewLabels[review.status].tone}>{reviewLabels[review.status].label}</Tag>}
          <Hint text="Ako postup vidia študenti; otvorí sa v novom okne">
            <a href={withBase(`/situacia/${detail.slug}`)} target="_blank" rel="noreferrer" className="situation-editor__web">
              Zobraziť na webe
              <ExternalLink size={18} aria-hidden="true" />
              <span className="sr-only"> (otvorí sa v novom okne)</span>
            </a>
          </Hint>
        </div>
      </header>

      <div className="situation-editor__layout">
        <nav className="situation-editor__menu" aria-label="Časti formulára">
          <ul>
            {parts.map((part) => (
              <li key={part.id}>
                <Hint text="Prejsť na túto časť formulára" side="right">
                  <a
                    href={`#${part.id}`}
                    onClick={(event) => {
                      event.preventDefault()
                      goTo(part.id)
                    }}
                  >
                    {part.label}
                  </a>
                </Hint>
              </li>
            ))}
          </ul>
        </nav>

        <form className="situation-editor__form" onSubmit={submit} noValidate>
          {/* Poznámka z kontroly „Treba aktualizovať“: autor vidí, čo má opraviť. */}
          {!saved && review?.status === 'outdated' && review.note && (
            <Notice title="Kontrolór žiada opraviť">{review.note}</Notice>
          )}
          {saved && (
            <div ref={savedRef} tabIndex={-1} role="status" className="situation-editor__saved">
              <Notice tone="success" title="Zmeny sú uložené.">
                Na webe sa zobrazujú hneď. Postup teraz čaká na kontrolu.
              </Notice>
            </div>
          )}
          {errors.length > 0 && <ErrorSummary errors={errors} focusKey={attempts} />}

          <fieldset id="zakladne" className="situation-editor__part">
            <legend><h2>Základné údaje</h2></legend>
            <Input
              id="ed-nazov"
              label="Názov postupu"
              required
              value={draft.title}
              onChange={(event) => change({ title: event.target.value })}
              variant={errorFor('ed-nazov') ? 'error' : 'default'}
              errorDescription={errorFor('ed-nazov')}
            />
            <Input
              id="ed-popis"
              label="Krátky popis"
              description="Zobrazí sa vo výsledkoch vyhľadávania a v témach."
              value={description}
              onChange={(event) => {
                setDescription(event.target.value)
                setSaved(false)
              }}
            />
          </fieldset>

          <fieldset id="lehota" className="situation-editor__part">
            <legend><h2>Lehota</h2></legend>
            <RadioGroup legend="Naliehavosť" hint="Podľa nej má lehota na stránke farbu.">
              {urgencies.map((urgency) => (
                <Radio
                  key={urgency.value}
                  id={`ed-nalehavost-${urgency.value}`}
                  name="nalehavost"
                  label={urgency.label}
                  hint={urgency.hint}
                  checked={draft.deadline.urgency === urgency.value}
                  onChange={() => change({ deadline: { ...draft.deadline, urgency: urgency.value } })}
                />
              ))}
            </RadioGroup>
            <Input
              id="ed-lehota"
              label="Lehota"
              description="Napríklad: Máte 5 pracovných dní"
              required
              value={draft.deadline.title}
              onChange={(event) => change({ deadline: { ...draft.deadline, title: event.target.value } })}
              variant={errorFor('ed-lehota') ? 'error' : 'default'}
              errorDescription={errorFor('ed-lehota')}
            />
            <Input
              id="ed-lehota-text"
              label="Na čo je lehota"
              description="Napríklad: na ohlásenie straty a žiadosť o nový doklad o pobyte"
              value={draft.deadline.text}
              onChange={(event) => change({ deadline: { ...draft.deadline, text: event.target.value } })}
            />
          </fieldset>

          <fieldset id="postup" className="situation-editor__part">
            <legend><h2>Postup</h2></legend>
            <ol className="situation-editor__items">
              {draft.steps.map((step, index) => (
                <li key={index} className="situation-editor__item">
                  <p className="situation-editor__item-title">Krok {index + 1}</p>
                  <Input
                    id={`ed-krok-${index}`}
                    label="Názov kroku"
                    required
                    value={step.title}
                    onChange={(event) =>
                      change({ steps: draft.steps.map((item, i) => (i === index ? { ...item, title: event.target.value } : item)) })
                    }
                    variant={errorFor(`ed-krok-${index}`) ? 'error' : 'default'}
                    errorDescription={errorFor(`ed-krok-${index}`)}
                  />
                  <Textarea
                    id={`ed-krok-popis-${index}`}
                    label="Popis kroku"
                    rows={2}
                    maxLength={300}
                    value={step.text}
                    onChange={(event) =>
                      change({ steps: draft.steps.map((item, i) => (i === index ? { ...item, text: event.target.value } : item)) })
                    }
                  />
                  <ItemActions
                    name={`krok ${index + 1}`}
                    index={index}
                    count={draft.steps.length}
                    onMove={(offset) => change({ steps: move(draft.steps, index, offset) })}
                    onRemove={() => change({ steps: draft.steps.filter((_, i) => i !== index) })}
                  />
                </li>
              ))}
            </ol>
            <Hint text="Pridá prázdny krok na koniec zoznamu">
              <Button
                id="ed-pridat-krok"
                type="button"
                variant="secondary"
                onClick={() => change({ steps: [...draft.steps, { title: '', text: '' }] })}
              >
                <Plus size={20} aria-hidden="true" />
                Pridať krok
              </Button>
            </Hint>
          </fieldset>

          <fieldset id="institucia" className="situation-editor__part">
            <legend><h2>Inštitúcia</h2></legend>
            {draft.appointment ? (
              <Notice title="Spoločné údaje cudzineckej polície">
                Postupy s objednaním termínu zobrazujú oddelenie cudzineckej polície podľa mesta, ktoré si návštevník
                vyberie (Košice alebo Bratislava). Adresy a úradné hodiny sú spoločné pre všetky tieto postupy a menia sa
                v súbore src/data/foreignPolice.ts.
              </Notice>
            ) : (
              <>
                <Input
                  id="ed-institucia"
                  label="Názov inštitúcie"
                  required
                  value={draft.institution.name}
                  onChange={(event) => change({ institution: { ...draft.institution, name: event.target.value } })}
                  variant={errorFor('ed-institucia') ? 'error' : 'default'}
                  errorDescription={errorFor('ed-institucia')}
                />
                <ul className="situation-editor__items">
                  {draft.institution.details.map((row, index) => {
                    const setRow = (patch: Partial<typeof row>) =>
                      change({
                        institution: {
                          ...draft.institution,
                          details: draft.institution.details.map((item, i) => (i === index ? { ...item, ...patch } : item)),
                        },
                      })
                    return (
                      <li key={index} className="situation-editor__item">
                        <Input
                          id={`ed-udaj-${index}`}
                          label="Názov údaju"
                          description="Napríklad: Adresa, Úradné hodiny, Telefón"
                          value={row.label}
                          onChange={(event) => setRow({ label: event.target.value })}
                        />
                        <Textarea
                          id={`ed-udaj-hodnota-${index}`}
                          label="Hodnota"
                          description="Každý riadok sa zobrazí zvlášť."
                          maxLength={500}
                          rows={Math.max(2, row.value.length)}
                          value={row.value.join('\n')}
                          onChange={(event) => setRow({ value: event.target.value.split('\n') })}
                        />
                        <ItemActions
                          name={row.label || `údaj ${index + 1}`}
                          index={index}
                          count={draft.institution.details.length}
                          onMove={(offset) =>
                            change({ institution: { ...draft.institution, details: move(draft.institution.details, index, offset) } })
                          }
                          onRemove={() =>
                            change({
                              institution: { ...draft.institution, details: draft.institution.details.filter((_, i) => i !== index) },
                            })
                          }
                        />
                      </li>
                    )
                  })}
                </ul>
                <Hint text="Pridá riadok, napríklad telefón alebo e-mail">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() =>
                      change({ institution: { ...draft.institution, details: [...draft.institution.details, { label: '', value: [''] }] } })
                    }
                  >
                    <Plus size={20} aria-hidden="true" />
                    Pridať údaj
                  </Button>
                </Hint>
                <Input
                  id="ed-poznamka"
                  label="Poznámka pod údajmi"
                  value={draft.institution.note}
                  onChange={(event) => change({ institution: { ...draft.institution, note: event.target.value } })}
                />
                <Input
                  id="ed-mapa"
                  type="url"
                  label="Odkaz na mapu"
                  description="Ak je vyplnený, pod adresou sa zobrazí Zobraziť na mape."
                  value={draft.institution.mapUrl ?? ''}
                  onChange={(event) =>
                    change({ institution: { ...draft.institution, mapUrl: event.target.value.trim() || undefined } })
                  }
                />
              </>
            )}
          </fieldset>

          <fieldset id="doklady" className="situation-editor__part">
            <legend><h2>Potrebné doklady</h2></legend>
            <ol className="situation-editor__items">
              {draft.documents.map((document, index) => (
                <li key={index} className="situation-editor__item situation-editor__item--row">
                  <Input
                    id={`ed-doklad-${index}`}
                    label={`Doklad ${index + 1}`}
                    value={document}
                    onChange={(event) =>
                      change({ documents: draft.documents.map((item, i) => (i === index ? event.target.value : item)) })
                    }
                    variant={errorFor(`ed-doklad-${index}`) ? 'error' : 'default'}
                    errorDescription={errorFor(`ed-doklad-${index}`)}
                  />
                  <ItemActions
                    name={`doklad ${index + 1}`}
                    index={index}
                    count={draft.documents.length}
                    onMove={(offset) => change({ documents: move(draft.documents, index, offset) })}
                    onRemove={() => change({ documents: draft.documents.filter((_, i) => i !== index) })}
                  />
                </li>
              ))}
            </ol>
            <Hint text="Pridá doklad na koniec zoznamu">
              <Button
                id="ed-pridat-doklad"
                type="button"
                variant="secondary"
                onClick={() => change({ documents: [...draft.documents, ''] })}
              >
                <Plus size={20} aria-hidden="true" />
                Pridať doklad
              </Button>
            </Hint>
            <Checkbox
              id="ed-ziadost"
              label="Zobraziť tlačidlo Stiahnuť žiadosť"
              hint="Odkaz na tlačivo žiadosti na stránke cudzineckej polície."
              checked={Boolean(draft.applicationForm)}
              onChange={(event) => change({ applicationForm: event.target.checked ? links.applicationForm : undefined })}
            />
          </fieldset>

          <fieldset id="termin" className="situation-editor__part">
            <legend><h2>Objednanie termínu</h2></legend>
            <Checkbox
              id="ed-termin"
              label="Vybavuje sa na cudzineckej polícii s objednaním termínu"
              hint="Na stránke sa zobrazia časti Ako si objednám termín? a Ako skontrolujem termín?"
              checked={draft.appointment}
              onChange={(event) => change({ appointment: event.target.checked })}
            />
          </fieldset>

          <div className="situation-editor__bar">
            <Hint text="Zmeny sa hneď zobrazia na webe a postup bude čakať na kontrolu" side="top">
              <Button type="submit">Uložiť zmeny</Button>
            </Hint>
            <Hint text="Neuložené zmeny sa stratia" side="top">
              <Button asChild variant="tertiary">
                <Link to="/admin/postupy">Späť na postupy</Link>
              </Button>
            </Hint>
            {edited && (
              <Hint text="Zahodí všetky úpravy a vráti text z prototypu" side="top">
                <Button type="button" variant="secondary" className="situation-editor__restore" onClick={restore}>
                  Vrátiť pôvodné znenie
                </Button>
              </Hint>
            )}
          </div>
        </form>
      </div>
    </main>
  )
}

type ItemActionsProps = {
  name: string
  index: number
  count: number
  onMove: (offset: -1 | 1) => void
  onRemove: () => void
}

/** Posunúť vyššie, nižšie a odstrániť; názov položky je v texte tlačidla pre čítačku obrazovky. */
function ItemActions({ name, index, count, onMove, onRemove }: ItemActionsProps) {
  return (
    <div className="situation-editor__item-actions">
      <Hint text="Posunúť o jedno miesto vyššie">
        <Button type="button" variant="tertiary" size="sm" disabled={index === 0} onClick={() => onMove(-1)}>
          <ArrowUp size={18} aria-hidden="true" />
          Vyššie<span className="sr-only">: {name}</span>
        </Button>
      </Hint>
      <Hint text="Posunúť o jedno miesto nižšie">
        <Button type="button" variant="tertiary" size="sm" disabled={index === count - 1} onClick={() => onMove(1)}>
          <ArrowDown size={18} aria-hidden="true" />
          Nižšie<span className="sr-only">: {name}</span>
        </Button>
      </Hint>
      <Hint text="Odstrániť; zmena platí až po uložení">
        <Button type="button" variant="tertiary" size="sm" className="danger-action" onClick={onRemove}>
          <Trash2 size={18} aria-hidden="true" />
          Odstrániť<span className="sr-only">: {name}</span>
        </Button>
      </Hint>
    </div>
  )
}
