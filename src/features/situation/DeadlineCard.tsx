import { Tooltip } from '@id-sk/react'
import { Calendar, CircleAlert, Clock } from 'lucide-react'
import type { Urgency } from '@/data/situationDetail'
import './DeadlineCard.scss'

const icons = { high: CircleAlert, medium: Clock, low: Calendar }

/** Vysvetlenie farby lehoty (nápoveda ID-SK s ikonou „i“). */
const urgencyHints: Record<Urgency, string> = {
  high: 'Červená farba: lehota je veľmi krátka. Začnite to riešiť ešte dnes.',
  medium: 'Oranžová farba: lehota je krátka. Vybavte to čo najskôr.',
  low: 'Modrá farba: nie je to naliehavé, ale na lehotu nezabudnite.',
}

type DeadlineCardProps = { urgency: Urgency; title: string; text: string }

/** Karta lehoty: farba podľa naliehavosti (vysoká červená, stredná oranžová, nízka modrá). */
export function DeadlineCard({ urgency, title, text }: DeadlineCardProps) {
  const Icon = icons[urgency]
  return (
    <div className={`deadline-card deadline-card--${urgency}`}>
      <div className="deadline-card__label">
        <Icon size={20} aria-hidden="true" />
        Lehota
        <Tooltip content={urgencyHints[urgency]} ariaLabel="Čo znamená farba lehoty" className="deadline-card__info" />
      </div>
      <div className="deadline-card__content">
        <p className="deadline-card__title">{title}</p>
        <p className="body-small">{text}</p>
      </div>
    </div>
  )
}
