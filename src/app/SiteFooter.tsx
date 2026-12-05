import { links } from '@/data/links'
import { useChatbot } from '@/features/chat'
import { useTexts } from '@/shared/i18n'
import { Hint } from '@/shared/ui'
import { appTexts } from './texts'
import './SiteFooter.scss'
import { withBase } from '@/shared/routing'

/**
 * Pätička podľa základného variantu ID-SK (Päta): jeden riadok odkazov a pod ním riadok o stránke.
 * Odkazov je len päť, preto bez stĺpcov (ID-SK: stĺpce s nadpismi až pri 2–6 odkazoch v každom).
 * Chatbot je tu druhýkrát, nielen v plávajúcom tlačidle (NN/g Chat UX).
 */
export function SiteFooter() {
  const { openChat, openSupport } = useChatbot()
  const t = useTexts(appTexts)
  const newWindow = <span className="sr-only">{t.newWindow}</span>

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <ul className="site-footer__links">
          <li>
            <Hint text={t.askChatbotHint} side="top">
              <button type="button" className="site-footer__link-button" onClick={() => openChat('corner')}>
                {t.askChatbot}
              </button>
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
            {/* Pre autorov, kontrolórov, podporu a administrátora; študenti ju nepotrebujú, preto je len v pätičke. */}
            <Hint text={t.adminHint} side="top">
              <a href={withBase('/admin')}>{t.admin}</a>
            </Hint>
          </li>
        </ul>
        <p className="site-footer__note">{t.note}</p>
      </div>
    </footer>
  )
}
