'use client'

import { useState, useMemo } from 'react'
import { useLocale } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { calculateGas } from '@/lib/calculators/utilities'
import { useTodayIso } from '@/lib/hooks/useTodayIso'
import { formatCurrency, formatNumber } from '@/lib/utils'

export default function GasCalculator() {
  const locale = useLocale()
  const [consumption, setConsumption] = useState('600')
  const today = useTodayIso()
  // Пока сезон не выбран руками, он берётся по текущему месяцу: летняя норма действует с марта по октябрь.
  const [seasonChoice, setSeasonChoice] = useState<boolean | null>(null)
  const month = Number(today.slice(5, 7))
  const isSummer = seasonChoice ?? (today ? month >= 3 && month <= 10 : true)

  const result = useMemo(() => {
    const c = parseFloat(consumption) || 0
    if (c <= 0) return null
    return calculateGas(c, isSummer)
  }, [consumption, isSummer])

  const t = locale === 'uz'
    ? { consumption: 'Iste\'mol (m\u00B3)', isSummer: 'Yozgi davr (mart — oktabr)', results: 'Natijalar', total: 'Jami to\'lov', m3: 'm³', placeholder: 'm\u00B3 kiriting' }
    : { consumption: 'Потребление (м\u00B3)', isSummer: 'Летний период (март — октябрь)', results: 'Результаты', total: 'Итого к оплате', m3: 'м³', placeholder: 'Введите м\u00B3' }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div>
            <Label htmlFor="gas-consumption">{t.consumption}</Label>
            <Input id="gas-consumption" type="number" placeholder={t.placeholder} value={consumption} onChange={(e) => setConsumption(e.target.value)} className="mt-1 text-lg" min={0} />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="summer" className="cursor-pointer">{t.isSummer}</Label>
            <Switch id="summer" checked={isSummer} onCheckedChange={setSeasonChoice} />
          </div>
        </CardContent>
      </Card>

      {result && (
        <Card className="border-primary/20">
          <CardHeader><CardTitle className="text-lg">{t.results}</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {result.breakdown.map((tier, i) => (
              <div key={i} className="flex justify-between gap-3 text-sm">
                <span className="text-muted-foreground">{formatNumber(tier.from, locale)}–{formatNumber(tier.to, locale)} {t.m3} ({formatCurrency(tier.rate, 'UZS', locale)})</span>
                <span>{formatCurrency(tier.cost, 'UZS', locale)}</span>
              </div>
            ))}
            <div className="border-t pt-3 flex flex-wrap justify-between gap-x-3 font-bold text-lg [&>:last-child]:ml-auto">
              <span>{t.total}</span>
              <span className="text-primary">{formatCurrency(result.total, 'UZS', locale)}</span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
