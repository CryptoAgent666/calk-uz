'use client'

import { useState, useMemo } from 'react'
import { useLocale } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { calculateFidiyaSadaqa, FITR_OFFICIAL_2026 } from '@/lib/calculators/religion'
import { formatCurrency } from '@/lib/utils'

export default function FidiyaSadakaCalculator() {
  const locale = useLocale()
  const [missedDays, setMissedDays] = useState('30')
  const [costPerDay, setCostPerDay] = useState(String(FITR_OFFICIAL_2026.wheat.sum))

  const result = useMemo(() => {
    const d = parseInt(missedDays) || 0
    const c = Math.max(parseFloat(costPerDay) || FITR_OFFICIAL_2026.wheat.sum, 0)
    if (d <= 0) return null
    return calculateFidiyaSadaqa(d, c)
  }, [missedDays, costPerDay])

  const t = locale === 'uz'
    ? { missedDays: 'O\'tkazib yuborilgan kunlar', costPerDayInput: 'Bir kunlik summa (UZS)', results: 'Natijalar', costPerDay: 'Kunlik fidiya', totalAmount: 'Jami summa', placeholder: 'Kunlar sonini kiriting' }
    : { missedDays: 'Пропущенных дней', costPerDayInput: 'Сумма за один день (UZS)', results: 'Результаты', costPerDay: 'Фидия за день', totalAmount: 'Общая сумма', placeholder: 'Введите количество дней' }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div><Label htmlFor="fidiya-sadaka-missed-days">{t.missedDays}</Label><Input id="fidiya-sadaka-missed-days" type="number" placeholder={t.placeholder} value={missedDays} onChange={(e) => setMissedDays(e.target.value)} className="mt-1 text-lg" min={1} max={30} /></div>
          <div><Label htmlFor="fidiya-sadaka-cost-per-day-input">{t.costPerDayInput}</Label><Input id="fidiya-sadaka-cost-per-day-input" type="number" value={costPerDay} onChange={(e) => setCostPerDay(e.target.value)} className="mt-1" min={1000} /></div>
        </CardContent>
      </Card>
      {result && (
        <Card className="border-primary/20">
          <CardHeader><CardTitle className="text-lg">{t.results}</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between gap-3"><span className="text-muted-foreground">{t.costPerDay}</span><span>{formatCurrency(result.costPerDay, 'UZS', locale)}</span></div>
            <div className="border-t pt-3 flex flex-wrap justify-between gap-x-3 font-bold text-lg [&>:last-child]:ml-auto"><span>{t.totalAmount}</span><span className="text-primary">{formatCurrency(result.totalAmount, 'UZS', locale)}</span></div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
