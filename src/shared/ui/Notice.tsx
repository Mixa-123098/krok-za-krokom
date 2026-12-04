import { Info } from 'lucide-react'
import type { ReactNode } from 'react'
import './Notice.scss'

/** Informačné hlásenie s ikonou a modrým pruhom vľavo; voliteľne s tučným nadpisom. */
export function Notice({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="notice">
      <Info className="notice__icon" size={24} aria-hidden="true" />
      <div className="notice__text">
        {title && <p className="notice__title">{title}</p>}
        <p>{children}</p>
      </div>
    </div>
  )
}
