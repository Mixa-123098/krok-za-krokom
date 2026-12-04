import { Button } from '@id-sk/react'
import { X } from 'lucide-react'
import { type KeyboardEvent, type ReactNode, useEffect, useId, useRef } from 'react'
import './Dialog.scss'

type DialogProps = {
  title: string
  open: boolean
  onClose: () => void
  /** modal: v strede so stmavením, fokus zostáva v okne; corner: malé okno v pravom dolnom rohu, stránka zostáva dostupná. */
  placement?: 'modal' | 'corner'
  children: ReactNode
}

/** Okno na natívnom <dialog>; Esc ho zatvorí v oboch režimoch. */
export function Dialog({ title, open, onClose, placement = 'modal', children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  // Zatvorenie z kódu (prepnutie režimu) nemá zavolať onClose; udalosť close príde až neskôr.
  const closingFromCode = useRef(false)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    // Pri zmene režimu (roh → stred, napr. chat → podpora) sa okno otvorí nanovo správnym spôsobom.
    if (dialog.open) {
      closingFromCode.current = true
      dialog.close()
    }
    if (open) {
      if (placement === 'modal') dialog.showModal()
      else dialog.show()
    }
  }, [open, placement])

  // Nemodálne okno nezatvára Esc samo od seba.
  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && placement === 'corner') {
      event.stopPropagation()
      onClose()
    }
  }

  return (
    <dialog
      ref={ref}
      className={`dialog dialog--${placement}`}
      aria-labelledby={titleId}
      onClose={() => {
        if (closingFromCode.current) closingFromCode.current = false
        else onClose()
      }}
      onKeyDown={closeOnEscape}
    >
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
