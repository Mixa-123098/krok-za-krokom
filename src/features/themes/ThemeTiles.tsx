import { Book, ChevronRight, FileText, Heart, House } from 'lucide-react'
import { useId } from 'react'
import { Link } from 'react-router-dom'
import { getThemes } from '@/data/localized'
import { defineTexts, useLang, useTexts } from '@/shared/i18n'
import './ThemeTiles.scss'
import { Hint } from '@/shared/ui'

const icons = { house: House, heart: Heart, book: Book, 'file-text': FileText }

/**
 * Témy na úvodnej stránke podľa SDS prototypu:
 * desktop – riadok odkazov s ikonou pod vyhľadávaním, mobil – zoznam riadkov so šípkou.
 */
const texts = defineTexts({ sk: { label: 'Témy' }, en: { label: 'Topics' }, uk: { label: 'Теми' } })

export function ThemeTiles() {
  const lang = useLang()
  const t = useTexts(texts)
  const titleId = useId()
  return (
    <nav className="theme-tiles" aria-labelledby={titleId}>
      {/* Na mobile viditeľný nadpis nad zoznamom, na desktope len pre čítačky obrazovky. */}
      <h2 id={titleId} className="theme-tiles__title">
        {t.label}
      </h2>
      <ul>
        {getThemes(lang).map((theme) => {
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
