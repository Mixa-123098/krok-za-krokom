import { Calendar, ChevronRight, CircleCheck, Clock, FileText, List, MapPin } from 'lucide-react'
import type { MouseEvent } from 'react'
import type { SectionId } from '@/data/situationDetail'
import './SectionMenu.scss'
import { useTexts } from '@/shared/i18n'
import { Hint } from '@/shared/ui'
import { situationTexts } from './texts'

const icons = { lehota: Clock, postup: List, institucia: MapPin, doklady: FileText, objednanie: Calendar, kontrola: CircleCheck }

type SectionMenuProps = {
  sections: { id: SectionId; label: string }[]
  active: SectionId
  onSelect: (id: SectionId) => void
}

/** Bočné menu sekcií stránky; aktívna sekcia má tučné písmo, sivé pozadie a modrý pruh. */
export function SectionMenu({ sections, active, onSelect }: SectionMenuProps) {
  const t = useTexts(situationTexts)
  const select = (event: MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    event.preventDefault()
    onSelect(id)
  }

  return (
    <nav className="section-menu" aria-label={t.sectionMenu}>
      <ul>
        {sections.map(({ id, label }) => {
          const Icon = icons[id]
          const isActive = id === active
          return (
            <li key={id}>
              <Hint text={t.sectionHints[id]} side="right">
                <a
                  href={`#${id}`}
                  className={isActive ? 'section-menu__item section-menu__item--active' : 'section-menu__item'}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => select(event, id)}
                >
                  <Icon size={20} aria-hidden="true" />
                  <span>{label}</span>
                  <ChevronRight className="section-menu__arrow" size={20} aria-hidden="true" />
                </a>
              </Hint>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
