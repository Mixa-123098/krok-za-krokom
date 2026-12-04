import { links } from '@/data/links'
import { useChatbot } from '@/features/chat'
import { useTexts } from '@/shared/i18n'
import { Hint } from '@/shared/ui'
import { appTexts } from './texts'
import './SiteFooter.scss'

export function SiteFooter() {
  const { openSupport } = useChatbot()
  const t = useTexts(appTexts)
  const newWindow = <span className="sr-only">{t.newWindow}</span>

  return (
    <footer className="site-footer">
      <ul className="site-footer__links">
        <li>
          <Hint text={t.newWindowHint} side="top">
            <a href={links.residenceAct} target="_blank" rel="noreferrer">
              {t.residenceAct}{newWindow}
            </a>
          </Hint>
        </li>
        <li>
          <Hint text={t.newWindowHint} side="top">
            <a href={links.foreignPolice} target="_blank" rel="noreferrer">
              {t.foreignPolice}{newWindow}
            </a>
          </Hint>
        </li>
        <li>
          <Hint text={t.contactSupportHint} side="top">
            <button type="button" className="site-footer__link-button" onClick={openSupport}>
              {t.contactSupport}
            </button>
          </Hint>
        </li>
        <li>
          {/* Pre autorov, kontrolórov a podporu; študenti ju nepotrebujú, preto je len v pätičke. */}
          <Hint text={t.adminHint} side="top">
            <a href="/admin">{t.admin}</a>
          </Hint>
        </li>
      </ul>
      <p className="site-footer__note">{t.note}</p>
    </footer>
  )
}
