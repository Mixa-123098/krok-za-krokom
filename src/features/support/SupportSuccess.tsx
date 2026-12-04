import { Button } from '@id-sk/react'
import { Check } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useTexts } from '@/shared/i18n'
import { supportTexts } from './texts'
import './SupportSuccess.scss'

/** Potvrdenie odoslania správy podpore. */
export function SupportSuccess({ onClose }: { onClose: () => void }) {
  const t = useTexts(supportTexts)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  return (
    <div className="support-success" role="status">
      <span className="support-success__icon" aria-hidden="true">
        <Check size={36} />
      </span>
      <h3 ref={titleRef} tabIndex={-1}>{t.sent}</h3>
      <p>{t.reply}</p>
      <Button variant="secondary" onClick={onClose}>{t.close}</Button>
    </div>
  )
}
