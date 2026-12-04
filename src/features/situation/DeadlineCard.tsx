import { Tooltip } from '@id-sk/react'
import { Calendar, CircleAlert, Clock } from 'lucide-react'
import type { Urgency } from '@/data/situationDetail'
import { useTexts } from '@/shared/i18n'
import { situationTexts } from './texts'
import './DeadlineCard.scss'

const icons = { high: CircleAlert, medium: Clock, low: Calendar }


type DeadlineCardProps = { urgency: Urgency; title: string; text: string }

/** Karta lehoty: farba podľa naliehavosti (vysoká červená, stredná oranžová, nízka modrá). */
export function DeadlineCard({ urgency, title, text }: DeadlineCardProps) {
  const Icon = icons[urgency]
  const t = useTexts(situationTexts)
  return (
    <div className={`deadline-card deadline-card--${urgency}`}>
      <div className="deadline-card__label">
        <Icon size={20} aria-hidden="true" />
        {t.deadline}
        <Tooltip content={t.urgency[urgency]} ariaLabel={t.deadlineInfo} className="deadline-card__info" />
      </div>
      <div className="deadline-card__content">
        <p className="deadline-card__title">{title}</p>
        <p className="body-small">{text}</p>
      </div>
    </div>
  )
}
