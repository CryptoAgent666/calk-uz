'use client'

import { useState, useMemo } from 'react'
import { useLocale } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { calculateVacationPay } from '@/lib/calculators/social'
import { formatCurrency, parseNumericInput } from '@/lib/utils'

export default function VacationPayCalculator() {
  const locale = useLocale()
  const [totalEarnings, setTotalEarnings] = useState('120 000 000')
  const [vacationDays, setVacationDays] = useState('21')
  const [sundays, setSundays] = useState('3')

  const result = useMemo(() => {
    const earnings = parseNumericInput(totalEarnings) || 0
    const days = Math.min(parseInt(vacationDays) || 0, 366)
    const sun = Math.min(Math.max(parseInt(sundays) || 0, 0), days)
    if (earnings <= 0 || days <= 0) return null
    return calculateVacationPay(earnings, days, sun)
  }, [totalEarnings, vacationDays, sundays])

  const t = locale === 'uz'
    ? {
        totalEarnings: '12 oylik jami daromad (UZS)',
        vacationDays: "Ta'til kunlari (kalendar, bayramlarsiz)",
        sundays: 'Shundan yakshanbalar',
        paidDays: "To'lanadigan kunlar",
        results: 'Natijalar',
        avgDaily: 'O\'rtacha kunlik daromad',
        vacationPay: 'Ta\'til puli',
        ndfl: 'JSHSHS (12%)',
        netPay: 'Qo\'lga olinadigan summa',
        placeholder: 'Summani kiriting',
      }
    : {
        totalEarnings: 'Общий заработок за 12 мес. (UZS)',
        vacationDays: 'Дней отпуска (календарных, без праздников)',
        sundays: 'Из них воскресений',
        paidDays: 'Оплачиваемых дней',
        results: 'Результаты',
        avgDaily: 'Среднедневной заработок',
        vacationPay: 'Отпускные (брутто)',
        ndfl: 'НДФЛ (12%)',
        netPay: 'К выплате (нетто)',
        placeholder: 'Введите сумму',
      }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div>
            <Label htmlFor="vacation-pay-total-earnings">{t.totalEarnings}</Label>
            <Input id="vacation-pay-total-earnings" type="text" inputMode="decimal" placeholder={t.placeholder} value={totalEarnings} onChange={(e) => setTotalEarnings(e.target.value)} className="mt-1 text-lg" />
          </div>
          <div>
            <Label htmlFor="vacation-pay-vacation-days">{t.vacationDays}</Label>
            <Input id="vacation-pay-vacation-days" type="number" value={vacationDays} onChange={(e) => setVacationDays(e.target.value)} className="mt-1" min={1} max={56} />
          </div>
          <div>
            <Label htmlFor="vacation-pay-sundays">{t.sundays}</Label>
            <Input id="vacation-pay-sundays" type="number" value={sundays} onChange={(e) => setSundays(e.target.value)} className="mt-1" min={0} max={9} />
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
              <span className="text-muted-foreground">{t.avgDaily}</span>
              <span>{formatCurrency(result.averageDailyEarnings, 'UZS', locale)}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-muted-foreground">{t.paidDays}</span>
              <span>{result.paidDays}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-muted-foreground">{t.vacationPay}</span>
              <span>{formatCurrency(result.vacationPay, 'UZS', locale)}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-muted-foreground">{t.ndfl}</span>
              <span className="text-destructive">{formatCurrency(-result.ndflAmount, 'UZS', locale)}</span>
            </div>
            <div className="border-t pt-3 flex flex-wrap justify-between gap-x-3 font-bold text-lg [&>:last-child]:ml-auto">
              <span>{t.netPay}</span>
              <span className="text-primary">{formatCurrency(result.netVacationPay, 'UZS', locale)}</span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
