// Vereinsname im Kopf: passt er nicht in eine Zeile, wird er erst etwas kleiner gesetzt und,
// wenn das nicht reicht, auf zwei Zeilen umbrochen. Kurze Namen bleiben unverändert.
import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'

/** Stufen am Element (`data-name-passt`): leer = wie immer, „klein“, „umbruch“ */
export type NameFit = '' | 'klein' | 'umbruch'

/** Liegt der Text des Namens ganz im Element (einzeilig gemessen)? */
function fits(name: HTMLElement): boolean {
  return name.scrollWidth <= name.clientWidth + 1
}

/** Wählt die kleinste nötige Stufe und setzt sie am Kopf-Element. */
export function fitName(brand: HTMLElement): NameFit {
  const name = brand.querySelector<HTMLElement>('.logo-name')
  const steps: NameFit[] = ['', 'klein']
  for (const step of steps) {
    brand.dataset.namePasst = step
    if (!name || fits(name)) return step
  }
  brand.dataset.namePasst = 'umbruch'
  return 'umbruch'
}

/**
 * Hält die Stufe aktuell: beim Namenswechsel, bei geänderter Kopfbreite oder wenn sich
 * die Knöpfe daneben ändern, und sobald die Schriften geladen sind.
 */
export function useFitName(ref: RefObject<HTMLElement | null>, name: string) {
  useLayoutEffect(() => {
    const brand = ref.current
    if (!brand) return
    let frame = 0
    const refit = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => fitName(brand))
    }
    fitName(brand)
    const bar = brand.parentElement
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(refit)
    if (observer && bar) {
      observer.observe(bar)
      for (const child of Array.from(bar.children)) {
        if (child !== brand) observer.observe(child)
      }
    }
    void document.fonts?.ready.then(refit)
    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
    }
  }, [ref, name])
}
