import { Book, ChevronRight, FileText, Heart, House } from 'lucide-react'
import { Link } from 'react-router-dom'
import { themes } from '@/data/themes'
import './ThemeTiles.scss'
import { Hint } from '@/shared/ui'

const icons = { house: House, heart: Heart, book: Book, 'file-text': FileText }

/**
 * Témy na úvodnej stránke podľa SDS prototypu:
 * desktop – riadok odkazov s ikonou pod vyhľadávaním, mobil – zoznam riadkov so šípkou.
 */
export function ThemeTiles() {
  return (
    <nav className="theme-tiles" aria-label="Témy">
      <ul>
        {themes.map((theme) => {
          const Icon = icons[theme.icon]
          return (
            <li key={theme.slug}>
              <Hint text={theme.description}>
                <Link className="theme-tiles__link" to={`/tema/${theme.slug}`}>
                  <Icon size={20} aria-hidden="true" />
                  <span className="theme-tiles__name">{theme.name}</span>
                  <ChevronRight className="theme-tiles__arrow" size={24} aria-hidden="true" />
                </Link>
              </Hint>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
