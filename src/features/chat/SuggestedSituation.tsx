import { Button } from '@id-sk/react'
import { useTexts } from '@/shared/i18n'
import { Hint } from '@/shared/ui'
import { chatTexts } from './texts'
import './SuggestedSituation.scss'

type SuggestedSituationProps = {
  title: string
  onOpen: () => void
  /** Ak chýba, tlačidlo „Nie je to ono“ sa nezobrazí (napríklad pri staršej správe). */
  onReject?: () => void
}

/** Výsledok chatu podľa SDS: „Vaša situácia je“, názov situácie, Otvoriť postup / Nie je to ono. */
export function SuggestedSituation({ title, onOpen, onReject }: SuggestedSituationProps) {
  const t = useTexts(chatTexts)
  return (
    <section className="suggested-situation" aria-labelledby="navrhnuta-situacia">
      <p>{t.yourSituation}</p>
      <h3 id="navrhnuta-situacia" className="suggested-situation__title">{title}</h3>
      <div className="suggested-situation__actions">
        {/* Nápovedy pod tlačidlami, aby pri fokuse nezakryli názov situácie. */}
        <Hint text={t.openGuideHint} side="bottom">
          <Button onClick={onOpen}>{t.openGuide}</Button>
        </Hint>
        {onReject && (
          <Hint text={t.notItHint} side="bottom">
            <Button variant="secondary" onClick={onReject}>{t.notIt}</Button>
          </Hint>
        )}
      </div>
    </section>
  )
}
