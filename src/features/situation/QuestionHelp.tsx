import { Button } from '@id-sk/react'
import type { QuestionId } from '@/data/situationQuestions'
import { useChatbot } from '@/features/chat'
import { useTexts } from '@/shared/i18n'
import residenceCard from '@/shared/images/doklad-o-pobyte-vzor.png'
import { Dialog, Hint } from '@/shared/ui'
import insuranceCard from './karta-poistenca-vzor.jpg'
import { questionTexts } from './questionTexts'
import './QuestionHelp.scss'

type Photo = { src: string; width: number; height: number; marks: { left: number; top: number; width: number; height: number }[] }

/** Fotka dokladu a miesta na nej (v percentách), kde je odpoveď napísaná. */
const photos: Record<QuestionId, Photo> = {
  pobyt: {
    src: residenceCard,
    width: 560,
    height: 356,
    marks: [
      { left: 36.1, top: 43.3, width: 26.4, height: 11.8 },
      { left: 36.1, top: 59, width: 18.9, height: 11.8 },
    ],
  },
  poistenie: {
    src: insuranceCard,
    width: 560,
    height: 362,
    marks: [{ left: 9.5, top: 30.2, width: 56, height: 8.5 }],
  },
}

type QuestionHelpProps = { question: QuestionId; open: boolean; onClose: () => void }

/** Okno „Neviem, kde to nájdem?“: fotka dokladu s vyznačeným riadkom. */
export function QuestionHelp({ question, open, onClose }: QuestionHelpProps) {
  const t = useTexts(questionTexts)
  const { openSupport } = useChatbot()
  const help = t.questions[question].help
  const photo = photos[question]

  return (
    <Dialog title={help.title} open={open} onClose={onClose}>
      {/* Fokus na začiatok obsahu: na krížiku by sa otvorila nápoveda a prvý Esc by zatvoril len ju. */}
      <div className="question-help" tabIndex={-1} ref={(node) => node?.setAttribute('autofocus', '')}>
        <div className="question-help__photo">
          <img src={photo.src} width={photo.width} height={photo.height} alt={help.photoAlt} />
          {photo.marks.map((mark, index) => (
            <div
              key={mark.top}
              className="question-help__mark"
              aria-hidden="true"
              style={{ left: `${mark.left}%`, top: `${mark.top}%`, width: `${mark.width}%`, height: `${mark.height}%` }}
            >
              <span className="question-help__label">{help.marks[index]}</span>
            </div>
          ))}
        </div>
        {help.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <Hint text={t.helpSupportHint}>
          <button
            type="button"
            className="question-link"
            onClick={() => {
              onClose()
              openSupport()
            }}
          >
            {t.helpSupport}
          </button>
        </Hint>
        <Button className="question-help__close" onClick={onClose}>{t.helpClose}</Button>
      </div>
    </Dialog>
  )
}
