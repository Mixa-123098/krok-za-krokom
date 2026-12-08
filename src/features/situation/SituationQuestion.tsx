import { Button, Select } from '@id-sk/react'
import { type FormEvent, useState } from 'react'
import type { SituationDetail } from '@/data/situationDetail'
import { answerOptions, type QuestionId } from '@/data/situationQuestions'
import { useTexts } from '@/shared/i18n'
import { Hint, Page } from '@/shared/ui'
import { BackButton } from './BackButton'
import { QuestionHelp } from './QuestionHelp'
import { questionTexts } from './questionTexts'
import './SituationQuestion.scss'

type SituationQuestionProps = {
  situation: SituationDetail
  question: QuestionId
  onAnswer: (value: string) => void
}

/** Otázka pred postupom (SDS prototyp: Typ pobytu, Typ poistenia); od odpovede závisia kroky a doklady. */
export function SituationQuestion({ situation, question, onAnswer }: SituationQuestionProps) {
  const t = useTexts(questionTexts)
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)

  const texts = t.questions[question]
  const optionLabels: Record<string, string> = texts.options
  const fieldId = `otazka-${question}`

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (value) {
      onAnswer(value)
      return
    }
    setError(true)
    document.getElementById(fieldId)?.focus()
  }

  return (
    <Page title={`${texts.title} – ${situation.title}`} className="situation-question">
      <BackButton situation={situation} />
      <form className="situation-question__form" onSubmit={submit} noValidate>
        {/* Nadpis stránky je zároveň menovkou poľa. */}
        <h1 className="situation-question__title">
          <label htmlFor={fieldId}>{texts.title}</label>
        </h1>
        <Select
          id={fieldId}
          required
          placeholder={texts.placeholder}
          options={answerOptions[question].map((option) => ({ value: option, label: optionLabels[option] }))}
          value={value}
          onValueChange={(next) => {
            setValue(next)
            setError(false)
          }}
          variant={error ? 'error' : 'default'}
          errorDescription={error ? texts.error : undefined}
        />
        <Hint text={t.helpHint}>
          <button type="button" className="question-link" onClick={() => setHelpOpen(true)}>{t.help}</button>
        </Hint>
        <Button type="submit" className="situation-question__confirm">{t.confirm}</Button>
      </form>
      <QuestionHelp question={question} open={helpOpen} onClose={() => setHelpOpen(false)} />
    </Page>
  )
}
