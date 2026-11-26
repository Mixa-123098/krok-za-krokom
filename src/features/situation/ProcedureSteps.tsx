import './ProcedureSteps.scss'

type ProcedureStepsProps = { steps: { title: string; text: string }[] }

/** Číslovaný postup: modré číslo v kruhu, nadpis a text kroku. */
export function ProcedureSteps({ steps }: ProcedureStepsProps) {
  return (
    <ol className="procedure-steps">
      {steps.map((step, index) => (
        <li key={step.title} className="procedure-steps__item">
          <span className="procedure-steps__number" aria-hidden="true">{index + 1}</span>
          <div className="procedure-steps__text">
            <p className="procedure-steps__title">{step.title}</p>
            <p>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
