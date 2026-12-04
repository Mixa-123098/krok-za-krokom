import { useChatbot } from '@/features/chat'
import { links } from '@/data/links'
import { Hint } from '@/shared/ui'
import './SiteFooter.scss'

const newWindow = <span className="sr-only"> (otvorí sa v novom okne)</span>

export function SiteFooter() {
  const { openSupport } = useChatbot()

  return (
    <footer className="site-footer">
      <ul className="site-footer__links">
        <li>
          <Hint text="Otvorí sa v novom okne" side="top">
            <a href={links.residenceAct} target="_blank" rel="noreferrer">
              Zákon č. 404/2011 Z. z. o pobyte cudzincov{newWindow}
            </a>
          </Hint>
        </li>
        <li>
          <Hint text="Otvorí sa v novom okne" side="top">
            <a href={links.foreignPolice} target="_blank" rel="noreferrer">
              Povinnosti cudzincov (MV SR){newWindow}
            </a>
          </Hint>
        </li>
        <li>
          <button type="button" className="site-footer__link-button" onClick={openSupport}>
            Kontaktujte podporu
          </button>
        </li>
        <li>
          {/* Pre autorov, kontrolórov a podporu; študenti ju nepotrebujú, preto je len v pätičke. */}
          <a href="/admin">Správa obsahu</a>
        </li>
      </ul>
      <p className="site-footer__note">
        Krok za krokom – študentský prototyp, predmet UX, TUKE. Informácie si vždy overte na oddelení cudzineckej polície.
      </p>
    </footer>
  )
}
