import './DetailList.scss'

type DetailListProps = { items: { label: string; value: string[] }[] }

/** Súhrn údajov (vzor Summary list z ID-SK / GOV.UK). */
export function DetailList({ items }: DetailListProps) {
  return (
    <dl className="detail-list">
      {items.map((item) => (
        <div key={item.label} className="detail-list__row">
          <dt>{item.label}</dt>
          <dd>
            {item.value.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}
