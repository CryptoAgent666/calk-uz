'use client'

import { useState, useMemo } from 'react'
import { useLocale } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { calculateOvertime } from '@/lib/calculators/social'
import { formatCurrency, parseNumericInput, formatDecimal } from '@/lib/utils'

export default function OvertimeCalculator() {
  const locale = useLocale()
  const [salary, setSalary] = useState('10 000 000')
  const [hours, setHours] = useState('4')
  const [isHoliday, setIsHoliday] = useState(false)

  const result = useMemo(() => {
    const sal = parseNumericInput(salary) || 0
    const h = parseFloat(hours) || 0
    if (sal <= 0 || h <= 0) return null
    return calculateOvertime(sal, h, isHoliday)
  }, [salary, hours, isHoliday])

  const t = locale === 'uz'
    ? {
        salary: 'Oylik maosh (UZS)',
        hours: 'Qo\'shimcha soatlar',
        isHoliday: 'Dam olish / bayram kuni (okladdan tashqari)',
        results: 'Natijalar',
        hourlyRate: 'Soatlik stavka',
        multiplier: 'Koeffitsiyent',
        holidayRate: '×1 okladdan tashqari',
        hoursUnit: 'soat',
        overtimePay: 'Qo\'shimcha haq',
        placeholder: 'Summani kiriting',
      }
    : {
        salary: 'Месячная зарплата (UZS)',
        hours: 'Часов переработки',
        isHoliday: 'Выходной / праздничный день (сверх оклада)',
        results: 'Результаты',
        hourlyRate: 'Часовая ставка',
        multiplier: 'Коэффициент',
        holidayRate: '×1 сверх оклада',
        hoursUnit: 'ч',
        overtimePay: 'Оплата переработки',
        placeholder: 'Введите сумму',
      }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div>
            <Label htmlFor="overtime-salary">{t.salary}</Label>
            <Input id="overtime-salary" type="text" inputMode="decimal" placeholder={t.placeholder} value={salary} onChange={(e) => setSalary(e.target.value)} className="mt-1 text-lg" />
          </div>
          <div>
            <Label htmlFor="overtime-hours">{t.hours}</Label>
            <Input id="overtime-hours" type="number" value={hours} onChange={(e) => setHours(e.target.value)} className="mt-1" min={1} step={0.5} />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="holiday" className="cursor-pointer">{t.isHoliday}</Label>
            <Switch id="holiday" checked={isHoliday} onCheckedChange={setIsHoliday} />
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
              <span className="text-muted-foreground">{t.hourlyRate}</span>
              <span>{formatCurrency(result.hourlyRate, 'UZS', locale)}</span>
            </div>
            {isHoliday ? (
              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">{t.multiplier}</span>
                <span>{t.holidayRate}</span>
              </div>
            ) : (
              // ТК ст. 262: первые два часа — в полуторном размере, дальше — в двойном.
              [
                { h: Math.min(result.overtimeHours, 2), k: 1.5 },
                { h: Math.max(result.overtimeHours - 2, 0), k: 2 },
              ].filter((part) => part.h > 0).map((part) => (
                <div key={part.k} className="flex justify-between gap-3">
                  <span className="text-muted-foreground">{formatDecimal(part.h, 1, 0)} {t.hoursUnit} × {formatDecimal(part.k, 1, 0)}</span>
                  <span>{formatCurrency(result.hourlyRate * part.h * part.k, 'UZS', locale)}</span>
                </div>
              ))
            )}
            <div className="border-t pt-3 flex flex-wrap justify-between gap-x-3 font-bold text-lg [&>:last-child]:ml-auto">
              <span>{t.overtimePay}</span>
              <span className="text-primary">{formatCurrency(result.overtimePay, 'UZS', locale)}</span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
