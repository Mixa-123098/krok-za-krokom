import { Button } from '@id-sk/react'
import type { Situation } from '@/data/situations'
import './ResultList.css'

type ResultListProps = {
  items: Situation[]
  label: string
  onSelect: (item: Situation) => void
}

export function ResultList({ items, label, onSelect }: ResultListProps) {
  return (
    <section className="results-list" aria-label={label}>
      {items.map((item) => (
        <Button key={item.slug} variant="tertiary" className="result-row" onClick={() => onSelect(item)}>
          <span><strong>{item.title}</strong><small>{item.description}</small></span>
          <span aria-hidden="true">›</span>
        </Button>
      ))}
    </section>
  )
}
