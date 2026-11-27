import { useCallback, useEffect, useRef, useState } from 'react'

/** Hranica v okne (podiel výšky), ktorú musí prejsť nadpis sekcie, aby bola aktívna. */
const ACTIVATION_LINE = 0.3

/**
 * Sleduje, ktorá sekcia stránky je práve aktívna.
 * Aktívna je posledná sekcia, ktorej začiatok prešiel hranicou v hornej tretine okna;
 * na konci stránky je aktívna posledná sekcia (krátke sekcie dole sa k hranici nedostanú).
 * Po kliknutí v menu sa zvolená sekcia drží, kým sa posúvanie nezastaví.
 */
export function useActiveSection<Id extends string>(ids: readonly Id[]) {
  const [active, setActive] = useState<Id>(ids[0])
  const locked = useRef(false)
  const lockToken = useRef(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      if (locked.current) return
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      if (atBottom) {
        setActive(ids[ids.length - 1])
        return
      }
      const line = window.innerHeight * ACTIVATION_LINE
      let current = ids[0]
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        if (top !== undefined && top <= line) current = id
      }
      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids])

  /** Aktivuje sekciu zvolenú v menu a podrží ju počas plynulého posunu. */
  const select = useCallback((id: Id) => {
    const element = document.getElementById(id)
    if (!element) return
    setActive(id)
    locked.current = true
    const token = ++lockToken.current

    // Kam sa stránka posunie: začiatok sekcie, najviac však po koniec stránky.
    const margin = parseFloat(getComputedStyle(element).scrollMarginTop) || 0
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight
    const target = Math.min(element.getBoundingClientRect().top + window.scrollY - margin, maxScroll)

    const userEvents = ['wheel', 'touchstart', 'keydown'] as const
    const release = () => {
      window.removeEventListener('scrollend', onScrollEnd)
      userEvents.forEach((type) => window.removeEventListener(type, release))
      if (token === lockToken.current) locked.current = false
    }
    const onScrollEnd = () => {
      if (Math.abs(window.scrollY - target) < 2) release()
    }

    window.addEventListener('scrollend', onScrollEnd)
    userEvents.forEach((type) => window.addEventListener(type, release, { passive: true }))
    // Poistka, ak scrollend nepríde (stránka sa neposunula alebo prehliadač ho nepozná).
    window.setTimeout(release, 1500)
  }, [])

  return [active, select] as const
}
