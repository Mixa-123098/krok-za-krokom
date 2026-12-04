import { type MouseEvent, useEffect, useId, useRef } from 'react'
import { Hint } from './Hint'
import './ErrorSummary.scss'

export type FieldError = { fieldId: string; message: string }

type ErrorSummaryProps = {
  errors: FieldError[]
  /** Pri každej zmene (napríklad počet odoslaní) sa na súhrn presunie fokus. */
  focusKey: number
  title?: string
}

/** Súhrn chýb nad formulárom (vzor ID-SK / GOV.UK): odkazy vedú na chybné polia. */
export function ErrorSummary({ errors, focusKey, title = 'Formulár obsahuje chyby' }: ErrorSummaryProps) {
  const ref = useRef<HTMLDivElement>(null)
  const titleId = useId()

  useEffect(() => {
    ref.current?.focus()
  }, [focusKey])

  const focusField = (event: MouseEvent<HTMLAnchorElement>, fieldId: string) => {
    event.preventDefault()
    document.getElementById(fieldId)?.focus()
  }

  return (
    <div ref={ref} className="error-summary" role="alert" aria-labelledby={titleId} tabIndex={-1}>
      <h3 id={titleId} className="error-summary__title">{title}</h3>
      <ul className="error-summary__list">
        {errors.map((error) => (
          <li key={error.fieldId}>
            <Hint text="Prejsť na pole s chybou" side="right">
              <a href={`#${error.fieldId}`} onClick={(event) => focusField(event, error.fieldId)}>{error.message}</a>
            </Hint>
          </li>
        ))}
      </ul>
    </div>
  )
}
