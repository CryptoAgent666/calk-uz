'use client'

import type { ReactNode } from 'react'

/**
 * Обёртка блока «Что посчитать дальше»: клик по ссылке с data-next-step отправляет
 * событие GA4 next_step_click, как на calk.kz и calk.kg. Ссылки остаются серверными
 * (в HTML для поисковиков), здесь только делегирование клика.
 */
export function NextStepTracker({ from, children }: { from: string; children: ReactNode }) {
  return (
    <div
      onClick={(e) => {
        const link = (e.target as HTMLElement).closest<HTMLElement>('[data-next-step]')
        if (!link) return
        try {
          ;(window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.('event', 'next_step_click', {
            from_calculator: from,
            to_calculator: link.dataset.nextStep,
            position: Number(link.dataset.position) || 0,
          })
        } catch {
          /* аналитика не должна мешать переходу */
        }
      }}
    >
      {children}
    </div>
  )
}
