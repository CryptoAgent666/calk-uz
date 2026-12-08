/**
 * Обычный калькулятор: разбор и вычисление арифметического выражения без eval.
 *
 * Поддерживает + − × ÷, скобки, унарный минус, проценты в двух смыслах:
 * «200 + 10%» = 220 (процент от левого операнда, как на телефоне) и «50%» = 0,5.
 */

export type Token =
  | { type: 'num'; value: number }
  | { type: 'op'; value: '+' | '-' | '*' | '/' }
  | { type: 'pct' }
  | { type: 'lparen' }
  | { type: 'rparen' }

const OP_CHARS: Record<string, '+' | '-' | '*' | '/'> = {
  '+': '+', '-': '-', '−': '-', '*': '*', '×': '*', '/': '/', '÷': '/',
}

export function tokenize(expr: string): Token[] {
  const tokens: Token[] = []
  const s = expr.replace(/\s+/g, '').replace(/,/g, '.')
  let i = 0
  while (i < s.length) {
    const ch = s[i]
    if (/[0-9.]/.test(ch)) {
      let j = i
      while (j < s.length && /[0-9.]/.test(s[j])) j++
      const raw = s.slice(i, j)
      if ((raw.match(/\./g) || []).length > 1 || raw === '.') throw new Error('number')
      tokens.push({ type: 'num', value: parseFloat(raw) })
      i = j
      continue
    }
    if (ch in OP_CHARS) { tokens.push({ type: 'op', value: OP_CHARS[ch] }); i++; continue }
    if (ch === '%') { tokens.push({ type: 'pct' }); i++; continue }
    if (ch === '(') { tokens.push({ type: 'lparen' }); i++; continue }
    if (ch === ')') { tokens.push({ type: 'rparen' }); i++; continue }
    throw new Error('char')
  }
  return tokens
}

/** Рекурсивный спуск: expr = term (('+'|'-') term)*, term = factor (('*'|'/') factor)*. */
export function evaluate(expr: string): number {
  const tokens = tokenize(expr)
  let pos = 0
  const peek = () => tokens[pos]

  const parsePrimary = (): number => {
    const t = peek()
    if (!t) throw new Error('end')
    if (t.type === 'op' && (t.value === '-' || t.value === '+')) {
      pos++
      const v = parsePrimary()
      return t.value === '-' ? -v : v
    }
    let value: number
    if (t.type === 'num') { pos++; value = t.value }
    else if (t.type === 'lparen') {
      pos++
      value = parseExpr()
      if (peek()?.type !== 'rparen') throw new Error('paren')
      pos++
    } else throw new Error('primary')
    // «50%» без левого операнда — просто доля
    while (peek()?.type === 'pct') { pos++; value = value / 100 }
    return value
  }

  const parseTerm = (): number => {
    let left = parsePrimary()
    for (let t = peek(); t && t.type === 'op' && (t.value === '*' || t.value === '/'); t = peek()) {
      pos++
      const right = parsePrimary()
      if (t.value === '/' && right === 0) throw new Error('div0')
      left = t.value === '*' ? left * right : left / right
    }
    return left
  }

  function parseExpr(): number {
    let left = parseTerm()
    for (let t = peek(); t && t.type === 'op' && (t.value === '+' || t.value === '-'); t = peek()) {
      pos++
      // «200 + 10%»: процент считается от левой части, как на телефоне
      const start = pos
      const right = parseTerm()
      const isPercentOfLeft = tokens[pos - 1]?.type === 'pct' && pos - start === 2 && tokens[start].type === 'num'
      const value = isPercentOfLeft ? left * right : right
      left = t.value === '+' ? left + value : left - value
    }
    return left
  }

  const result = parseExpr()
  if (pos !== tokens.length) throw new Error('trailing')
  if (!Number.isFinite(result)) throw new Error('inf')
  // 0,1 + 0,2 = 0,3, а не 0,30000000000000004
  return parseFloat(result.toPrecision(12))
}

/** Результат для экрана: запятая как десятичный разделитель, без экспоненты для обычных чисел. */
export function formatResult(value: number): string {
  if (Math.abs(value) >= 1e15 || (Math.abs(value) > 0 && Math.abs(value) < 1e-9)) {
    return value.toExponential(6).replace('.', ',')
  }
  return String(value).replace('.', ',')
}
