import { links } from '@/data/links'
import { useChatbot } from '@/features/chat'
import { useTexts } from '@/shared/i18n'
import { Hint } from '@/shared/ui'
import { appTexts } from './texts'
import './SiteFooter.scss'

export function SiteFooter() {
  const { openChat, openSupport } = useChatbot()
  const t = useTexts(appTexts)
  const newWindow = <span className="sr-only">{t.newWindow}</span>

  return (
    <footer className="site-footer">
      {/* Tri stĺpce s nadpismi namiesto jedného dlhého riadka: odkazy sa dajú prečítať a nájsť rýchlejšie. */}
      <div className="site-footer__inner">
        <section className="site-footer__column" aria-labelledby="footer-laws">
          <h2 id="footer-laws" className="site-footer__heading">{t.footerLaws}</h2>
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
          </ul>
        </section>

        <section className="site-footer__column" aria-labelledby="footer-help">
          <h2 id="footer-help" className="site-footer__heading">{t.footerHelp}</h2>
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
          </ul>
        </section>

        <section className="site-footer__column" aria-labelledby="footer-about">
          <h2 id="footer-about" className="site-footer__heading">{t.footerAbout}</h2>
          <p className="site-footer__note">{t.note}</p>
          <ul className="site-footer__links">
            <li>
              {/* Pre autorov, kontrolórov a podporu; študenti ju nepotrebujú, preto je len v pätičke. */}
              <Hint text={t.adminHint} side="top">
                <a href="/admin">{t.admin}</a>
              </Hint>
            </li>
          </ul>
        </section>
      </div>
    </footer>
  )
}
