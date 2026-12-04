import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { type Situation, situationPath } from '@/data/situations'
import './ResultList.scss'
import { useTexts } from '@/shared/i18n'
import { Hint } from '@/shared/ui'
import { searchTexts } from './texts'

type ResultListProps = {
  items: Situation[]
  label: string
}

/** Zoznam situácií: celý riadok je odkaz, nadpis, popis a šípka vpravo. */
export function ResultList({ items, label }: ResultListProps) {
  const t = useTexts(searchTexts)
  return (
    <ul className="result-list" aria-label={label}>
      {items.map((item) => (
        <li key={item.slug}>
          <Hint text={t.openHint}>
            <Link className="result-list__item" to={situationPath(item)}>
              <span className="result-list__text">
                <span className="result-list__title">{item.title}</span>
                <span className="result-list__description">{item.description}</span>
              </span>
              <ChevronRight size={24} aria-hidden="true" />
            </Link>
          </Hint>
        </li>
      ))}
    </ul>
  )
}
