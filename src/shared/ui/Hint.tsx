import { Tooltip } from 'radix-ui'
import { type ReactElement, useCallback, useRef, useState } from 'react'
import './Hint.scss'

// Čas posledného posunutia; poslucháč je zaregistrovaný skôr ako ten v Radixe, preto beží pred ním.
let lastScroll = 0
window.addEventListener('scroll', () => (lastScroll = performance.now()), { capture: true, passive: true })

// Či používateľ práve ovláda stránku klávesnicou (Tab, šípky, Enter…); kliknutie myšou to zruší.
const navigationKeys = ['Tab', 'Enter', ' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'Escape']
let keyboardNavigation = false
window.addEventListener('keydown', (event) => navigationKeys.includes(event.key) && (keyboardNavigation = true), { capture: true })
window.addEventListener('pointerdown', () => (keyboardNavigation = false), { capture: true })

type HintProps = {
  /** Krátky text, len čistý text bez odkazov (WCAG 1.4.13). */
  text: string
  side?: 'top' | 'bottom' | 'left' | 'right'
  /** Ovládací prvok, ku ktorému nápoveda patrí (tlačidlo alebo odkaz). */
  children: ReactElement
}

/**
 * Nápoveda pri ukázaní myšou aj pri fokuse z klávesnice; Esc ju skryje.
 * Vzhľad tooltipu ID-SK. Tooltip v ID-SK je len ikona „i“, preto vlastný obal na Radix Tooltip (z neho je postavený aj ID-SK).
 */
export function Hint({ text, side = 'bottom', children }: HintProps) {
  // V modálnom <dialog> (top layer) musí byť nápoveda vnútri okna, inak by bola pod ním.
  const [container, setContainer] = useState<HTMLElement | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const trigger = useCallback((node: HTMLElement | null) => {
    triggerRef.current = node
    setContainer(node?.closest('dialog') ?? null)
  }, [])

  // Radix zatvorí nápovedu pri posúvaní stránky. Keď sa na prvok prejde Tabom, prehliadač ho posunie do zorného poľa;
  // zatvorenie spôsobené posúvaním ignorujeme, kým je prvok vo fokuse (nápoveda sa posúva s ním).
  const [open, setOpen] = useState(false)
  // Radix otvára nápovedu pri každom fokuse, aj keď ho na prvok presunie aplikácia po kliknutí myšou
  // (napríklad v chate po „Áno“). Pri fokuse ju preto ukážeme len pri ovládaní klávesnicou.
  const hovering = useRef(false)
  const changeOpen = (next: boolean) => {
    const element = triggerRef.current
    if (!next && performance.now() - lastScroll < 50 && document.activeElement === element) return
    if (next && !hovering.current && element && document.activeElement === element && (!keyboardNavigation || !element.matches(':focus-visible'))) return
    setOpen(next)
  }

  return (
    <Tooltip.Root open={open} onOpenChange={changeOpen}>
      <Tooltip.Trigger
        asChild
        ref={trigger}
        onPointerEnter={() => (hovering.current = true)}
        onPointerLeave={() => (hovering.current = false)}
      >
        {children}
      </Tooltip.Trigger>
      <Tooltip.Portal container={container ?? undefined}>
        <Tooltip.Content side={side} sideOffset={6} collisionPadding={8} className="idsk-tooltip__content hint">
          {text}
          <Tooltip.Arrow className="idsk-tooltip__arrow hint__arrow" width={12} height={6} />
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}

/**
 * Spoločné nastavenie nápovied; obaľuje celú aplikáciu.
 * Myš: nápoveda sa ukáže až po 700 ms státia nad prvkom, aby pri prechádzaní myšou po stránke neblikala
 * (dizajnové systémy uvádzajú 300–750 ms). Ani pri presune na susedný prvok sa neukáže hneď (skipDelayDuration 0).
 * Klávesnica: pri fokuse sa ukáže hneď.
 */
export function HintProvider({ children }: { children: ReactElement }) {
  return (
    <Tooltip.Provider delayDuration={700} skipDelayDuration={0}>
      {children}
    </Tooltip.Provider>
  )
}
