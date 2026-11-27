import { type ReactNode, useEffect } from 'react'

type PageProps = { title: string; className?: string; children: ReactNode }

/**
 * Hlavný obsah stránky: <main id="obsah"> pre odkaz „Preskočiť na obsah“
 * a presun fokusu po zmene stránky; nastaví aj názov karty prehliadača.
 */
export function Page({ title, className, children }: PageProps) {
  useEffect(() => {
    document.title = `${title} – Krok za krokom`
  }, [title])

  return (
    <main id="obsah" tabIndex={-1} className={className ? `page ${className}` : 'page'}>
      {children}
    </main>
  )
}
