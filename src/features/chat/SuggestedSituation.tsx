import { Button } from '@id-sk/react'
import './SuggestedSituation.scss'
import { Hint } from '@/shared/ui'

type SuggestedSituationProps = {
  title: string
  onOpen: () => void
  /** Ak chýba, tlačidlo „Nie je to ono“ sa nezobrazí (napríklad pri staršej správe). */
  onReject?: () => void
}

/** Výsledok chatu podľa SDS: „Vaša situácia je“, názov situácie, Otvoriť postup / Nie je to ono. */
export function SuggestedSituation({ title, onOpen, onReject }: SuggestedSituationProps) {
  return (
    <section className="suggested-situation" aria-labelledby="navrhnuta-situacia">
      <p>Vaša situácia je</p>
      <h3 id="navrhnuta-situacia" className="suggested-situation__title">{title}</h3>
      <div className="suggested-situation__actions">
        <Hint text="Zavrie chat a otvorí stránku s postupom" side="top">
          <Button onClick={onOpen}>Otvoriť postup</Button>
        </Hint>
        {onReject && (
          <Hint text="Skúsime nájsť inú situáciu" side="top">
            <Button variant="secondary" onClick={onReject}>Nie je to ono</Button>
          </Hint>
        )}
      </div>
    </section>
  )
}
