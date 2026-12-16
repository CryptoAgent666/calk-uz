import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Группировка разрядов пробелом для обеих локалей. НЕ подставлять сюда
// 'uz-Latn': Node ICU форматирует его как «10 000 000», а браузерный — как
// «10,000,000». Это и неверная для Узбекистана группировка, и расхождение
// между серверным и клиентским рендером на каждой узбекской странице.
export function formatNumber(num: number, locale: string = 'ru'): string {
  void locale
  return withMinusSign(new Intl.NumberFormat('ru-RU', {
    maximumFractionDigits: 2,
  }).format(noNegativeZero(num, 2)))
}

// Intl ru-RU ставит перед отрицательным числом дефис, а в текстах калькуляторов стоит минус «−»:
// в одном списке были «−1 800 000» и «-853 755». Печатаем везде минус.
function withMinusSign(formatted: string): string {
  return formatted.replace(/^-/, '\u2212')
}

// Intl печатает −0 как «-0»: так выглядели «-0» в процентах и «-0,00 сум» в НДФЛ с суммы
// в полсума. Значение, которое после округления до `digits` знаков стало нулём, — просто 0.
function noNegativeZero(num: number, digits: number): number {
  const factor = 10 ** digits
  return Math.round(num * factor) / factor === 0 ? 0 : num
}

// Показывать ли тийины в суммах. Режим ставит CalculatorMount перед рендером калькулятора,
// на сервере и в первой отрисовке он всегда выключен, иначе разойдётся гидрация.
let tiyinFormatting = false

export function setTiyinFormatting(on: boolean) {
  tiyinFormatting = on
}

/** Денежная сумма без валюты: целые сумы или, в режиме тийинов, два знака после запятой. */
export function formatMoney(amount: number, locale: string = 'ru'): string {
  if (!tiyinFormatting) return formatNumber(Math.round(amount), locale)
  return withMinusSign(new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(noNegativeZero(amount, 2)))
}

export function formatCurrency(amount: number, currency: string = 'UZS', locale: string = 'ru'): string {
  const formatted = formatMoney(amount, locale)
  if (currency === 'UZS') {
    // Неразрывный пробел: на узком экране «сум» уезжал на следующую строку от числа
    return locale === 'uz' ? `${formatted}\u00a0so'm` : `${formatted}\u00a0сум`
  }
  return withMinusSign(new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(amount))
}

// Даты форматируем сами: в Chrome нет узбекских данных ICU, и
// toLocaleDateString('uz-UZ', { month: 'long' }) печатает «M12 8», а Node — «8-dekabr».
// Это и мусор на экране, и расхождение серверного и клиентского рендера.
const MONTHS_RU = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
const MONTHS_UZ = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentyabr', 'oktabr', 'noyabr', 'dekabr']
const pad2 = (n: number) => String(n).padStart(2, '0')

/** «8 декабря» / «8-dekabr»; с годом — «8 декабря 2026 г.» / «2026-yil 8-dekabr». */
export function formatDayMonth(date: Date, locale: string = 'ru', withYear = false): string {
  const day = date.getDate()
  const month = date.getMonth()
  const year = date.getFullYear()
  if (locale === 'uz') return withYear ? `${year}-yil ${day}-${MONTHS_UZ[month]}` : `${day}-${MONTHS_UZ[month]}`
  return withYear ? `${day} ${MONTHS_RU[month]} ${year} г.` : `${day} ${MONTHS_RU[month]}`
}

/** Дата из данных вида «2026-11-03» → «3 ноября 2026 г.» / «2026-yil 3-noyabr». */
export function formatIsoDate(iso: string, locale: string = 'ru'): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso)
  if (!m) return iso
  return formatDayMonth(new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])), locale, true)
}

/** «08.12.2026» для обеих локалей. */
export function formatDateShort(date: Date): string {
  return `${pad2(date.getDate())}.${pad2(date.getMonth() + 1)}.${date.getFullYear()}`
}

/** «08.12.2026, 14:05» для обеих локалей. */
export function formatDateTime(date: Date): string {
  return `${formatDateShort(date)}, ${pad2(date.getHours())}:${pad2(date.getMinutes())}`
}

/**
 * Дробное число с запятой и пробелами между разрядами: formatDecimal(12.5, 1) → «12,5».
 * Вместо toFixed, который ставит точку («12.5%» рядом с «0,047%» в тексте страницы).
 * minDigits меньше digits убирает хвостовые нули: formatDecimal(16.0, 1, 0) → «16».
 */
export function formatDecimal(value: number, digits: number, minDigits: number = digits): string {
  return withMinusSign(new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: minDigits,
    maximumFractionDigits: digits,
  }).format(noNegativeZero(value, digits)))
}

/**
 * Величина для конвертеров: от единицы — как formatNumber, меньше единицы — три значащие цифры.
 * 100 м² в км² — «0,0001», а не «0».
 */
export function formatQuantity(value: number): string {
  const abs = Math.abs(value)
  if (abs >= 1 || abs === 0 || !Number.isFinite(value)) return formatNumber(value)
  const digits = Math.min(12, 2 - Math.floor(Math.log10(abs)))
  return formatDecimal(value, digits, 0)
}

export function formatPercent(value: number): string {
  return `${formatDecimal(value, 2)}%`
}

/**
 * Число из поля ввода: «1 500 000», «1500,50» и «1500.50». Последняя запятая или точка
 * считается десятичной, остальные — разделителями тысяч.
 */
export function parseNumericInput(value: string): number {
  const cleaned = value.replace(/\u2212/g, '-').replace(/[^\d.,-]/g, '')
  const separator = Math.max(cleaned.lastIndexOf(','), cleaned.lastIndexOf('.'))
  const normalized = separator < 0
    ? cleaned
    : cleaned.slice(0, separator).replace(/[.,]/g, '') + '.' + cleaned.slice(separator + 1)
  return parseFloat(normalized) || 0
}

export function numberToWordsUz(num: number): string {
  if (num === 0) return "nol"
  const ones = ['', 'bir', 'ikki', 'uch', "to'rt", 'besh', 'olti', 'yetti', 'sakkiz', "to'qqiz"]
  const tens = ['', "o'n", 'yigirma', "o'ttiz", 'qirq', 'ellik', 'oltmish', 'yetmish', 'sakson', "to'qson"]
  const scales = ['', 'ming', 'million', 'milliard', 'trillion']

  if (num < 0) return `minus ${numberToWordsUz(-num)}`

  const parts: string[] = []
  let scaleIndex = 0
  let remaining = Math.floor(num)

  while (remaining > 0) {
    const chunk = remaining % 1000
    if (chunk > 0) {
      const chunkWords: string[] = []
      const h = Math.floor(chunk / 100)
      const t = Math.floor((chunk % 100) / 10)
      const o = chunk % 10
      if (h > 0) chunkWords.push(`${ones[h]} yuz`)
      if (t > 0) chunkWords.push(tens[t])
      if (o > 0) chunkWords.push(ones[o])
      const chunkStr = chunkWords.join(' ')
      parts.unshift(scales[scaleIndex] ? `${chunkStr} ${scales[scaleIndex]}` : chunkStr)
    }
    remaining = Math.floor(remaining / 1000)
    scaleIndex++
  }
  return parts.join(' ').trim()
}

export function numberToWordsRu(num: number): string {
  if (num === 0) return "ноль"
  const ones = ['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять']
  const onesF = ['', 'одна', 'две']
  const teens = ['десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать']
  const tensArr = ['', 'десять', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто']
  const hundredsArr = ['', 'сто', 'двести', 'триста', 'четыреста', 'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот']

  if (num < 0) return `минус ${numberToWordsRu(-num)}`

  const convertChunk = (n: number, feminine: boolean = false): string => {
    const p: string[] = []
    const h = Math.floor(n / 100)
    const rem = n % 100
    const t = Math.floor(rem / 10)
    const o = rem % 10
    if (h > 0) p.push(hundredsArr[h])
    if (t === 1) { p.push(teens[o]) }
    else {
      if (t > 0) p.push(tensArr[t])
      if (o > 0) p.push(feminine && o <= 2 ? onesF[o] : ones[o])
    }
    return p.join(' ')
  }

  const getSuffix = (n: number, s1: string, s2: string, s5: string): string => {
    const lt = n % 100, lo = n % 10
    if (lt >= 11 && lt <= 19) return s5
    if (lo === 1) return s1
    if (lo >= 2 && lo <= 4) return s2
    return s5
  }

  const floor = Math.floor(num)
  const parts: string[] = []
  const b = Math.floor(floor / 1_000_000_000)
  const m = Math.floor((floor % 1_000_000_000) / 1_000_000)
  const t = Math.floor((floor % 1_000_000) / 1_000)
  const r = floor % 1_000

  if (b > 0) parts.push(`${convertChunk(b)} ${getSuffix(b, 'миллиард', 'миллиарда', 'миллиардов')}`)
  if (m > 0) parts.push(`${convertChunk(m)} ${getSuffix(m, 'миллион', 'миллиона', 'миллионов')}`)
  if (t > 0) parts.push(`${convertChunk(t, true)} ${getSuffix(t, 'тысяча', 'тысячи', 'тысяч')}`)
  if (r > 0) parts.push(convertChunk(r))

  return parts.join(' ').trim()
}

export function declension(num: number, one: string, few: string, many: string): string {
  const abs = Math.abs(num)
  const lt = abs % 100, lo = abs % 10
  if (lt >= 11 && lt <= 19) return many
  if (lo === 1) return one
  if (lo >= 2 && lo <= 4) return few
  return many
}
