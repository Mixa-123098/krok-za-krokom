import { Info } from 'lucide-react'
import type { ReactNode } from 'react'
import './Notice.scss'

/** Informačné hlásenie s ikonou a modrým pruhom vľavo. */
export function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="notice">
      <Info className="notice__icon" size={24} aria-hidden="true" />
      <p>{children}</p>
    </div>
  )
}
