import type { ReactNode } from 'react'
import './DetailList.scss'

type DetailListProps = {
  items: { label: string; value: string[] }[]
  /** Odkaz pod hodnotou podľa názvu údaja (napr. mapa pod adresou). */
  links?: Record<string, ReactNode>
}

/** Údaje pod sebou podľa SDS: tučný názov, pod ním hodnota. */
export function DetailList({ items, links = {} }: DetailListProps) {
  return (
    <dl className="detail-list">
      {items.map((item) => (
        <div key={item.label} className="detail-list__row">
          <dt>{item.label}</dt>
          <dd>
            {item.value.map((line) => (
              <span key={line}>{line}</span>
            ))}
            {links[item.label]}
          </dd>
        </div>
      ))}
    </dl>
  )
}
