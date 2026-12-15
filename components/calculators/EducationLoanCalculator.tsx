'use client'

import { useState, useMemo } from 'react'
import { useLocale } from 'next-intl'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { calculateCredit } from '@/lib/calculators/credit'
import { formatCurrency, parseNumericInput, formatDecimal } from '@/lib/utils'

export default function EducationLoanCalculator() {
  const locale = useLocale()
  const [amount, setAmount] = useState('120 000 000')
  const [rate, setRate] = useState('14')
  const [term, setTerm] = useState('48')

  const result = useMemo(() => {
    const a = parseNumericInput(amount) || 0
    const r = parseFloat(rate) || 0
    const t = parseInt(term) || 0
    if (a <= 0 || r <= 0 || t <= 0) return null
    return calculateCredit({ amount: a, annualRate: r, termMonths: t, type: 'annuity' })
  }, [amount, rate, term])

  const t = locale === 'uz'
    ? { amount: 'Kredit summasi (UZS)', rate: 'Yillik stavka (%)', term: 'Muddat (oy)', monthlyPayment: 'Oylik to\'lov', totalPayment: 'Jami to\'lov', totalInterest: 'Jami foiz', placeholder: 'Summani kiriting' }
    : { amount: 'Сумма кредита (UZS)', rate: 'Годовая ставка (%)', term: 'Срок (месяцев)', monthlyPayment: 'Ежемесячный платёж', totalPayment: 'Общая сумма', totalInterest: 'Общая сумма процентов', placeholder: 'Введите сумму' }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6 space-y-5">
          <div><Label htmlFor="education-loan-amount">{t.amount}</Label><Input id="education-loan-amount" type="text" inputMode="decimal" placeholder={t.placeholder} value={amount} onChange={(e) => setAmount(e.target.value)} className="mt-1 text-lg" /></div>
          <div>
            <div className="flex justify-between gap-3 mb-2"><Label id="education-loan-rate">{t.rate}</Label><span className="text-sm font-medium text-primary">{formatDecimal(parseFloat(rate) || 0, 2, 0)}%</span></div>
            <Slider aria-labelledby="education-loan-rate" value={[parseFloat(rate) || 0]} onValueChange={(v) => setRate(String(Array.isArray(v) ? v[0] : v))} min={1} max={30} step={0.5} />
          </div>
          <div>
            <div className="flex justify-between gap-3 mb-2"><Label id="education-loan-term">{t.term}</Label><span className="text-sm font-medium text-primary">{term} {locale === 'uz' ? 'oy' : 'мес.'}</span></div>
            <Slider aria-labelledby="education-loan-term" value={[parseInt(term) || 0]} onValueChange={(v) => setTerm(String(Array.isArray(v) ? v[0] : v))} min={6} max={120} step={6} />
          </div>
        </CardContent>
      </Card>
      {result && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="border-primary/30"><CardContent className="pt-4 text-center"><p className="text-sm text-muted-foreground">{t.monthlyPayment}</p><p className="text-xl font-bold text-primary mt-1">{formatCurrency(result.monthlyPayment, 'UZS', locale)}</p></CardContent></Card>
          <Card><CardContent className="pt-4 text-center"><p className="text-sm text-muted-foreground">{t.totalPayment}</p><p className="text-xl font-bold mt-1">{formatCurrency(result.totalPayment, 'UZS', locale)}</p></CardContent></Card>
          <Card><CardContent className="pt-4 text-center"><p className="text-sm text-muted-foreground">{t.totalInterest}</p><p className="text-xl font-bold text-destructive mt-1">{formatCurrency(result.totalInterest, 'UZS', locale)}</p></CardContent></Card>
        </div>
      )}
    </div>
  )
}
