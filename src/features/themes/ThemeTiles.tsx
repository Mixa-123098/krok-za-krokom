import { BookOpen, Calendar, FileText, Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import { themes } from '@/data/themes'
import './ThemeTiles.scss'

const icons = { 'file-text': FileText, calendar: Calendar, info: Info, 'book-open': BookOpen }

/** Dlaždice tém na úvodnej stránke; každá vedie na zoznam situácií v téme. */
export function ThemeTiles() {
  return (
    <nav className="theme-tiles" aria-label="Témy">
      <ul>
        {themes.map((theme) => {
          const Icon = icons[theme.icon]
          return (
            <li key={theme.slug}>
              <Link className="theme-tiles__tile" to={`/tema/${theme.slug}`}>
                <Icon size={32} aria-hidden="true" />
                <span className="theme-tiles__name">{theme.name}</span>
                <span className="theme-tiles__description">{theme.description}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
