import { Button } from '@id-sk/react'
import './SuggestedSituation.scss'

type SuggestedSituationProps = {
  title: string
  onOpen: () => void
  /** Ak chýba, tlačidlo „Nie je to ono“ sa nezobrazí (napríklad pri staršej správe). */
  onReject?: () => void
}

/** Výsledok chatu: navrhnutá situácia s tlačidlom Otvoriť postup. */
export function SuggestedSituation({ title, onOpen, onReject }: SuggestedSituationProps) {
  return (
    <section className="suggested-situation" aria-label="Navrhnutá situácia">
      <p className="suggested-situation__label">Navrhnutá situácia</p>
      <h3>{title}</h3>
      <p className="body-small">Postup, lehota a doklady, ktoré si potrebujete pripraviť.</p>
      <div className="suggested-situation__actions">
        <Button onClick={onOpen}>Otvoriť postup</Button>
        {onReject && <Button variant="tertiary" onClick={onReject}>Nie je to ono</Button>}
      </div>
    </section>
  )
}
