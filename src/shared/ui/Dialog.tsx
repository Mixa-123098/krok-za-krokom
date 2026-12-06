import { Button } from '@id-sk/react'
import { X } from 'lucide-react'
import { type KeyboardEvent, type ReactNode, useEffect, useId, useRef } from 'react'
import { useTexts } from '@/shared/i18n'
import { Hint } from './Hint'
import { uiTexts } from './texts'
import './Dialog.scss'

type DialogProps = {
  title: string
  open: boolean
  onClose: () => void
  /** modal: v strede so stmavením, fokus zostáva v okne; corner: malé okno v pravom dolnom rohu, stránka zostáva dostupná. */
  placement?: 'modal' | 'corner'
  /** Pri zmene obsahu okna (napr. chat → podpora) sa fokus nastaví nanovo. */
  contentKey?: string
  children: ReactNode
}

/** Okno na natívnom <dialog>; Esc ho zatvorí v oboch režimoch. */
export function Dialog({ title, open, onClose, placement = 'modal', contentKey, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const t = useTexts(uiTexts)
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

  // Mobil: okno na celú obrazovku sa prispôsobí viditeľnej časti (nad klávesnicou). Inak prehliadač pri písaní
  // posunie celé okno nahor a hlavička s tlačidlom Zavrieť zmizne za okrajom obrazovky.
  useEffect(() => {
    const dialog = ref.current
    const viewport = window.visualViewport
    if (!open || !dialog || !viewport) return
    const fit = () => {
      dialog.style.setProperty('--viewport-height', `${viewport.height}px`)
      dialog.style.setProperty('--viewport-top', `${viewport.offsetTop}px`)
    }
    fit()
    viewport.addEventListener('resize', fit)
    viewport.addEventListener('scroll', fit)
    return () => {
      viewport.removeEventListener('resize', fit)
      viewport.removeEventListener('scroll', fit)
    }
  }, [open, placement])

  // Fokus na prvok, ktorým sa v okne začína (pole správy, e-mail); inak ostane na prvom tlačidle.
  useEffect(() => {
    if (open) ref.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus()
  }, [open, placement, contentKey])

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
      <div className="dialog__header">
        <h2 id={titleId} className="dialog__title">{title}</h2>
        <Hint text={t.closeHint}>
          <Button variant="tertiary" iconOnly aria-label={t.close} onClick={onClose}>
            <X size={24} aria-hidden="true" />
          </Button>
        </Hint>
      </div>
      <div className="dialog__body">{open && children}</div>
    </dialog>
  )
}
