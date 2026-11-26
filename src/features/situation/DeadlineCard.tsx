import { Calendar, CircleAlert, Clock } from 'lucide-react'
import type { Urgency } from '@/data/situationDetail'
import './DeadlineCard.scss'

const icons = { high: CircleAlert, medium: Clock, low: Calendar }

type DeadlineCardProps = { urgency: Urgency; title: string; text: string }

/** Karta lehoty: farba podľa naliehavosti (vysoká červená, stredná oranžová, nízka modrá). */
export function DeadlineCard({ urgency, title, text }: DeadlineCardProps) {
  const Icon = icons[urgency]
  return (
    <section className={`deadline-card deadline-card--${urgency}`} aria-label="Lehota">
      <p className="deadline-card__label">
        <Icon size={20} aria-hidden="true" />
        Lehota
      </p>
      <div className="deadline-card__content">
        <p className="deadline-card__title">{title}</p>
        <p className="body-small">{text}</p>
      </div>
    </section>
  )
}
