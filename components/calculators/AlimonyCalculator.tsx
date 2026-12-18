'use client'

import { useState, useMemo } from 'react'
import { useLocale } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { calculateAlimony } from '@/lib/calculators/social'
import { formatCurrency, parseNumericInput, formatDecimal } from '@/lib/utils'

export default function AlimonyCalculator() {
  const locale = useLocale()
  const [income, setIncome] = useState('8 800 000')
  const [children, setChildren] = useState('2')

  const result = useMemo(() => {
    const val = parseNumericInput(income) || 0
    const c = parseInt(children) || 1
    if (val <= 0) return null
    return calculateAlimony(val, c)
  }, [income, children])

  const t = locale === 'uz'
    ? {
        income: 'Oylik daromad — soliqdan keyin (UZS)',
        children: 'Bolalar soni',
        results: 'Natijalar',
        rate: 'Alimentlar stavkasi',
        amount: 'Alimentlar summasi',
        remaining: 'Qolgan daromad',
        placeholder: 'Summani kiriting',
        minNotice: "Daromaddan ulush qonuniy eng kam miqdordan past — har bir bolaga MIHning 26,5% i hisoblandi.",
      }
    : {
        income: 'Ежемесячный доход — после налогов (UZS)',
        children: 'Количество детей',
        results: 'Результаты',
        rate: 'Ставка алиментов',
        amount: 'Сумма алиментов',
        remaining: 'Остаток дохода',
        placeholder: 'Введите сумму',
        minNotice: 'Доля от дохода ниже установленного минимума — начислено 26,5% МРОТ на каждого ребёнка.',
      }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div>
            <Label htmlFor="alimony-income">{t.income}</Label>
            <Input id="alimony-income" type="text" inputMode="decimal" placeholder={t.placeholder} value={income} onChange={(e) => setIncome(e.target.value)} className="mt-1 text-lg" />
          </div>
          <div>
            <Label htmlFor="alimony-children">{t.children}</Label>
            <Input id="alimony-children" type="number" value={children} onChange={(e) => setChildren(e.target.value)} className="mt-1 w-24" min={1} max={10} />
          </div>
        </CardContent>
      </Card>

      {result && (
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="text-lg">{t.results}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between gap-3">
              <span className="text-muted-foreground">{t.rate}</span>
              <span>{formatDecimal(result.alimonyRate, 1, 0)}%</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-muted-foreground">{t.amount}</span>
              <span className="text-destructive">{formatCurrency(result.alimonyAmount, 'UZS', locale)}</span>
            </div>
            <div className="border-t pt-3 flex flex-wrap justify-between gap-x-3 font-bold text-lg [&>:last-child]:ml-auto">
              <span>{t.remaining}</span>
              <span className="text-primary">{formatCurrency(result.remainingIncome, 'UZS', locale)}</span>
            </div>
            {result.minimumApplied && (
              <p className="text-sm text-muted-foreground border-t pt-3">{t.minNotice}</p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
