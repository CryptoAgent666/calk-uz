'use client'

import { useState, useMemo } from 'react'
import { useLocale } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { calculateEarlyRepayment } from '@/lib/calculators/credit'
import { formatCurrency, parseNumericInput } from '@/lib/utils'

export default function EarlyRepaymentCalculator() {
  const locale = useLocale()
  const [amount, setAmount] = useState('100 000 000')
  const [rate, setRate] = useState('22')
  const [term, setTerm] = useState('60')
  const [earlyMonth, setEarlyMonth] = useState('12')
  const [earlyAmount, setEarlyAmount] = useState('20 000 000')
  const [reduceType, setReduceType] = useState<'term' | 'payment'>('term')

  const result = useMemo(() => {
    const a = parseNumericInput(amount) || 0
    const r = parseFloat(rate) || 0
    // Срок до 50 лет: огромное число в поле иначе вешает расчёт графика.
    const t = Math.min(parseInt(term) || 0, 600)
    const em = parseInt(earlyMonth) || 0
    const ea = parseNumericInput(earlyAmount) || 0
    if (a <= 0 || r <= 0 || t <= 0 || em <= 0 || ea <= 0 || em > t) return null
    return calculateEarlyRepayment(a, r, t, em, ea, reduceType)
  }, [amount, rate, term, earlyMonth, earlyAmount, reduceType])

  const t = locale === 'uz'
    ? {
        amount: 'Kredit summasi (UZS)',
        rate: 'Yillik stavka (%)',
        term: 'Muddat (oy)',
        earlyMonth: 'Muddatidan oldin to\'lash oyi',
        earlyAmount: 'Muddatidan oldin to\'lash summasi (UZS)',
        reduceTerm: 'Muddatni qisqartirish',
        reducePayment: 'To\'lovni kamaytirish',
        results: 'Natijalar',
        savedInterest: 'Tejab qolingan foiz',
        newTerm: 'Yangi muddat (oy)',
        newPayment: 'Yangi oylik to\'lov',
        placeholder: 'Summani kiriting',
      }
    : {
        amount: 'Сумма кредита (UZS)',
        rate: 'Годовая ставка (%)',
        term: 'Срок (месяцев)',
        earlyMonth: 'Месяц досрочного погашения',
        earlyAmount: 'Сумма досрочного погашения (UZS)',
        reduceTerm: 'Сократить срок',
        reducePayment: 'Уменьшить платёж',
        results: 'Результаты',
        savedInterest: 'Экономия на процентах',
        newTerm: 'Новый срок (мес.)',
        newPayment: 'Новый ежемесячный платёж',
        placeholder: 'Введите сумму',
      }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div>
            <Label htmlFor="early-repayment-amount">{t.amount}</Label>
            <Input id="early-repayment-amount" type="text" inputMode="decimal" placeholder={t.placeholder} value={amount} onChange={(e) => setAmount(e.target.value)} className="mt-1 text-lg" />
          </div>
          <div className="grid grid-cols-2 items-end gap-4">
            <div>
              <Label htmlFor="early-repayment-rate">{t.rate}</Label>
              <Input id="early-repayment-rate" type="number" value={rate} onChange={(e) => setRate(e.target.value)} className="mt-1" min={1} max={50} step={0.5} />
            </div>
            <div>
              <Label htmlFor="early-repayment-term">{t.term}</Label>
              <Input id="early-repayment-term" type="number" value={term} onChange={(e) => setTerm(e.target.value)} className="mt-1" min={1} max={360} />
            </div>
          </div>
          <div className="grid grid-cols-2 items-end gap-4">
            <div>
              <Label htmlFor="early-repayment-early-month">{t.earlyMonth}</Label>
              <Input id="early-repayment-early-month" type="number" value={earlyMonth} onChange={(e) => setEarlyMonth(e.target.value)} className="mt-1" min={1} max={parseInt(term) || 360} />
            </div>
            <div>
              <Label htmlFor="early-repayment-early-amount">{t.earlyAmount}</Label>
              <Input id="early-repayment-early-amount" type="text" inputMode="decimal" placeholder={t.placeholder} value={earlyAmount} onChange={(e) => setEarlyAmount(e.target.value)} className="mt-1" />
            </div>
          </div>
          <Tabs value={reduceType} onValueChange={(v) => setReduceType(v as typeof reduceType)}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="term">{t.reduceTerm}</TabsTrigger>
              <TabsTrigger value="payment">{t.reducePayment}</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardContent>
      </Card>

      {result && (
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="text-lg">{t.results}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap justify-between gap-x-3 font-bold text-lg [&>:last-child]:ml-auto">
              <span className="text-muted-foreground">{t.savedInterest}</span>
              <span className="text-green-700 dark:text-green-400">{formatCurrency(result.savedInterest, 'UZS', locale)}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-muted-foreground">{t.newTerm}</span>
              <span>{result.newTermMonths}</span>
            </div>
            {result.newMonthlyPayment > 0 && (
              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">{t.newPayment}</span>
                <span className="text-primary">{formatCurrency(result.newMonthlyPayment, 'UZS', locale)}</span>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
