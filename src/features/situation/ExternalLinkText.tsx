import { ExternalLink } from 'lucide-react'
import { useTexts } from '@/shared/i18n'
import { Hint } from '@/shared/ui'
import { situationTexts } from './texts'

/** Odkaz v texte, ktorý sa otvorí v novom okne. */
export function ExternalLinkText({ href, children }: { href: string; children: string }) {
  const t = useTexts(situationTexts)
  return (
    <Hint text={t.newWindowHint}>
      <a href={href} target="_blank" rel="noreferrer" className="situation-section__external">
        {children}
        <ExternalLink size={18} aria-hidden="true" />
        <span className="sr-only">{t.newWindow}</span>
      </a>
    </Hint>
  )
}
