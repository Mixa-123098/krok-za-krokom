import { Button } from '@id-sk/react'
import { X } from 'lucide-react'
import { type ReactNode, useEffect, useId, useRef } from 'react'
import './Dialog.scss'

type DialogProps = {
  title: string
  open: boolean
  onClose: () => void
  children: ReactNode
}

/** Modálne okno na natívnom <dialog>: fokus zostáva v okne, Esc ho zatvorí. */
export function Dialog({ title, open, onClose, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog ref={ref} className="dialog" aria-labelledby={titleId} onClose={onClose}>
      <header className="dialog__header">
        <h2 id={titleId} className="dialog__title">{title}</h2>
        <Button variant="tertiary" iconOnly aria-label="Zavrieť okno" onClick={onClose}>
          <X size={24} aria-hidden="true" />
        </Button>
      </header>
      <div className="dialog__body">{open && children}</div>
    </dialog>
  )
}
