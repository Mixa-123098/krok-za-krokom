import { Button } from '@id-sk/react'
import { Check } from 'lucide-react'
import { useEffect, useRef } from 'react'
import './SupportSuccess.scss'

/** Potvrdenie odoslania správy podpore. */
export function SupportSuccess({ onClose }: { onClose: () => void }) {
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  return (
    <div className="support-success" role="status">
      <span className="support-success__icon" aria-hidden="true">
        <Check size={36} />
      </span>
      <h3 ref={titleRef} tabIndex={-1}>Správu sme odoslali</h3>
      <p>Odpovieme vám e-mailom do 2 pracovných dní.</p>
      <Button variant="secondary" onClick={onClose}>Zavrieť</Button>
    </div>
  )
}
