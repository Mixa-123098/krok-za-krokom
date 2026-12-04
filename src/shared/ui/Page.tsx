import { type ReactNode, useEffect } from 'react'
import { useLang } from '@/shared/i18n'

type PageProps = { title: string; className?: string; children: ReactNode }

/**
 * Hlavný obsah stránky: <main id="obsah"> pre odkaz „Preskočiť na obsah“
 * a presun fokusu po zmene stránky; nastaví aj názov karty prehliadača a jazyk dokumentu (lang).
 */
export function Page({ title, className, children }: PageProps) {
  const lang = useLang()
  useEffect(() => {
    document.title = `${title} – Krok za krokom`
    document.documentElement.lang = lang
  }, [title, lang])

  return (
    <main id="obsah" tabIndex={-1} className={className ? `page ${className}` : 'page'}>
      {children}
    </main>
  )
}
