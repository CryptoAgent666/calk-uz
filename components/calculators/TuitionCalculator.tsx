'use client'

import { useState, useMemo } from 'react'
import { useLocale } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { formatCurrency, parseNumericInput } from '@/lib/utils'

export default function TuitionCalculator() {
  const locale = useLocale()
  const [annualTuition, setAnnualTuition] = useState('15 000 000')
  const [years, setYears] = useState('4')
  const [annualIncrease, setAnnualIncrease] = useState('10')

  const result = useMemo(() => {
    const tuition = parseNumericInput(annualTuition) || 0
    // До 20 лет обучения: огромное число в поле строило таблицу на миллиарды строк.
    const y = Math.min(parseInt(years) || 0, 20)
    const inc = Math.min(Math.max(parseFloat(annualIncrease) || 0, -50), 100)
    if (tuition <= 0 || y <= 0) return null
    let total = 0
    const breakdown: { year: number; amount: number }[] = []
    for (let i = 0; i < y; i++) {
      const amount = tuition * Math.pow(1 + inc / 100, i)
      breakdown.push({ year: i + 1, amount })
      total += amount
    }
    return { total, breakdown, avgPerYear: total / y }
  }, [annualTuition, years, annualIncrease])

  const t = locale === 'uz'
    ? { tuition: 'Yillik to\'lov (UZS)', years: 'O\'qish davri (yil)', increase: 'Yillik oshish (%)', results: 'Natijalar', total: 'Jami xarajat', year: 'yil', placeholder: 'Summani kiriting' }
    : { tuition: 'Годовая стоимость (UZS)', years: 'Срок обучения (лет)', increase: 'Ежегодное повышение (%)', results: 'Результаты', total: 'Итого за обучение', year: 'год', placeholder: 'Введите сумму' }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div><Label htmlFor="tuition-tuition">{t.tuition}</Label><Input id="tuition-tuition" type="text" inputMode="decimal" placeholder={t.placeholder} value={annualTuition} onChange={(e) => setAnnualTuition(e.target.value)} className="mt-1 text-lg" /></div>
          <div className="grid grid-cols-2 items-end gap-4">
            <div><Label htmlFor="tuition-years">{t.years}</Label><Input id="tuition-years" type="number" value={years} onChange={(e) => setYears(e.target.value)} className="mt-1" min={1} max={8} /></div>
            <div><Label htmlFor="tuition-increase">{t.increase}</Label><Input id="tuition-increase" type="number" value={annualIncrease} onChange={(e) => setAnnualIncrease(e.target.value)} className="mt-1" min={0} max={50} step={1} /></div>
          </div>
        </CardContent>
      </Card>
      {result && (
        <Card className="border-primary/20">
          <CardHeader><CardTitle className="text-lg">{t.results}</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {result.breakdown.map(row => (
              <div key={row.year} className="flex justify-between gap-3"><span className="text-muted-foreground">{row.year} {t.year}</span><span>{formatCurrency(row.amount, 'UZS', locale)}</span></div>
            ))}
            <div className="border-t pt-3 flex flex-wrap justify-between gap-x-3 font-bold text-lg [&>:last-child]:ml-auto"><span>{t.total}</span><span className="text-primary">{formatCurrency(result.total, 'UZS', locale)}</span></div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
