'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocale } from 'next-intl'
import { evaluate, formatResult } from '@/lib/calculators/basic'

const KEYS: { label: string; value: string; kind: 'num' | 'op' | 'fn' | 'eq' }[] = [
  { label: 'C', value: 'clear', kind: 'fn' },
  { label: '( )', value: 'paren', kind: 'fn' },
  { label: '%', value: '%', kind: 'op' },
  { label: '÷', value: '÷', kind: 'op' },
  { label: '7', value: '7', kind: 'num' },
  { label: '8', value: '8', kind: 'num' },
  { label: '9', value: '9', kind: 'num' },
  { label: '×', value: '×', kind: 'op' },
  { label: '4', value: '4', kind: 'num' },
  { label: '5', value: '5', kind: 'num' },
  { label: '6', value: '6', kind: 'num' },
  { label: '−', value: '−', kind: 'op' },
  { label: '1', value: '1', kind: 'num' },
  { label: '2', value: '2', kind: 'num' },
  { label: '3', value: '3', kind: 'num' },
  { label: '+', value: '+', kind: 'op' },
  { label: '⌫', value: 'back', kind: 'fn' },
  { label: '0', value: '0', kind: 'num' },
  { label: ',', value: ',', kind: 'num' },
  { label: '=', value: '=', kind: 'eq' },
]

const OPS = '+−×÷'

/** Следующее состояние выражения после нажатия клавиши (без побочных эффектов). */
function nextExpr(cur: string, value: string): string {
  if (value === 'clear') return ''
  if (value === 'back') return cur.slice(0, -1)
  if (value === 'paren') {
    const open = (cur.match(/\(/g) || []).length - (cur.match(/\)/g) || []).length
    return open > 0 && /[0-9%)]/.test(cur.slice(-1)) ? cur + ')' : cur + '('
  }
  if (OPS.includes(value)) {
    if (!cur) return value === '−' ? '−' : cur
    // замена оператора: «5 +» и нажали «×» → «5 ×»
    if (OPS.includes(cur.slice(-1))) return cur.slice(0, -1) + value
    return cur + value
  }
  if (value === ',') {
    const lastNumber = cur.split(/[+−×÷()%]/).pop() ?? ''
    if (lastNumber.includes(',')) return cur
    return cur + (lastNumber === '' ? '0,' : ',')
  }
  if (cur.length >= 60) return cur
  return cur + value
}


/** Обычный калькулятор: выражение целиком, приоритет операций, скобки, проценты, история. */
// Названия клавиш для экранного диктора: символы «÷», «( )», «−» он читает по-разному или никак.
const KEY_NAMES_RU: Record<string, string> = {
  clear: 'Очистить', back: 'Стереть', paren: 'Скобки', '%': 'Процент', '÷': 'Разделить', '×': 'Умножить',
  '−': 'Минус', '+': 'Плюс', ',': 'Запятая', '=': 'Равно',
}
const KEY_NAMES_UZ: Record<string, string> = {
  clear: 'Tozalash', back: "O'chirish", paren: 'Qavslar', '%': 'Foiz', '÷': "Bo'lish", '×': "Ko'paytirish",
  '−': 'Ayirish', '+': "Qo'shish", ',': 'Vergul', '=': 'Natija',
}

export default function BasicCalculator() {
  const locale = useLocale()
  const uz = locale === 'uz'
  const [expr, setExpr] = useState('')
  const [history, setHistory] = useState<{ expr: string; result: string }[]>([])
  const [error, setError] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  let preview = ''
  if (expr && !error) {
    try {
      const v = evaluate(expr)
      const shown = formatResult(v)
      if (shown !== expr) preview = shown
    } catch {
      preview = ''
    }
  }

  // Последнее выражение: два быстрых нажатия (двойной тап) не должны видеть одно и то же значение
  const exprRef = useRef('')

  const press = useCallback((value: string) => {
    const cur = exprRef.current
    if (value === '=') {
      if (!cur) return
      try {
        const result = formatResult(evaluate(cur))
        exprRef.current = result
        setHistory((h) => [{ expr: cur, result }, ...h].slice(0, 5))
        setExpr(result)
        setError(false)
      } catch {
        setError(true)
      }
      return
    }
    const updated = nextExpr(cur, value)
    exprRef.current = updated
    setError(false)
    setExpr(updated)
  }, [])

  const restore = (value: string) => {
    exprRef.current = value
    setError(false)
    setExpr(value)
  }

  // Клавиатура: цифры, операции, Enter, Backspace, Escape — только когда фокус внутри калькулятора
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, string> = {
        '+': '+', '-': '−', '*': '×', '/': '÷', '%': '%', ',': ',', '.': ',',
        Enter: '=', '=': '=', Backspace: 'back', Escape: 'clear', '(': 'paren', ')': 'paren',
      }
      const value = /^[0-9]$/.test(e.key) ? e.key : map[e.key]
      if (!value) return
      e.preventDefault()
      press(value)
    }
    root.addEventListener('keydown', onKey)
    return () => root.removeEventListener('keydown', onKey)
  }, [press])

  return (
    <div ref={rootRef} tabIndex={0} className="mx-auto max-w-sm rounded-2xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50" aria-label={uz ? 'Kalkulyator' : 'Калькулятор'}>
      <div className="rounded-2xl bg-muted/40 border border-border p-4 mb-3 min-h-[96px] flex flex-col items-end justify-end">
        <div className="text-sm text-muted-foreground min-h-[20px] break-all text-right" aria-live="polite">
          {error ? (uz ? 'Xato ifoda' : 'Ошибка в выражении') : preview && `= ${preview}`}
        </div>
        <div className="text-3xl sm:text-4xl font-semibold tabular-nums break-all text-right">
          {expr || '0'}
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {KEYS.map((k) => (
          <button
            key={k.label}
            type="button"
            onClick={() => press(k.value)}
            className={`h-14 rounded-xl text-xl transition-colors active:scale-95 ${k.kind === 'op' ? 'font-bold' : 'font-medium'} ${
              k.kind === 'eq'
                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                : k.kind === 'op'
                  ? 'bg-primary/10 text-primary hover:bg-primary/20'
                  : k.kind === 'fn'
                    ? 'bg-muted text-foreground hover:bg-muted/70'
                    : 'bg-card border border-border text-foreground hover:bg-muted/50'
            }`}
            aria-label={(uz ? KEY_NAMES_UZ : KEY_NAMES_RU)[k.value] ?? k.label}
          >
            {k.label}
          </button>
        ))}
      </div>
      {history.length > 0 && (
        <div className="mt-4">
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{uz ? 'Tarix' : 'История'}</p>
          <ul className="space-y-1 text-sm">
            {history.map((h, i) => (
              <li key={`${i}-${h.expr}`}>
                <button type="button" className="w-full text-right hover:text-primary" onClick={() => restore(h.result)}>
                  <span className="text-muted-foreground">{h.expr} =</span> <span className="font-medium tabular-nums">{h.result}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
