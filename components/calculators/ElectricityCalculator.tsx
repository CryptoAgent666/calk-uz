'use client'

import { useState, useMemo } from 'react'
import { useLocale } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { calculateElectricity } from '@/lib/calculators/utilities'
import { formatCurrency, formatNumber } from '@/lib/utils'

export default function ElectricityCalculator() {
  const locale = useLocale()
  const [consumption, setConsumption] = useState('700')
  const [hasElectricStove, setHasElectricStove] = useState(false)
  const [noGasWinter, setNoGasWinter] = useState(false)

  const result = useMemo(() => {
    const c = parseFloat(consumption) || 0
    if (c <= 0) return null
    return calculateElectricity(c, hasElectricStove, noGasWinter)
  }, [consumption, hasElectricStove, noGasWinter])

  const t = locale === 'uz'
    ? {
        consumption: 'Iste\'mol (kVt·soat)', electricStove: "Markazlashgan elektr plitali ko'p kvartirali uy",
        noGas: "Gazsiz uy, noyabr–fevral",
        noGasNote: "Uy hokimlik tasdiqlagan gaz yo'q yoki gaz yetkazish qiyin hududlar ro'yxatida bo'lsa, birinchi bosqich me'yori 200 emas, 350 kVt·soat (2026-yil 1-noyabrdan). Qoraqalpog'iston va Xorazmda — oktabrdan.",
        results: 'Natijalar', breakdown: 'Tarif bo\'yicha', from: 'dan', to: 'gacha',
        rate: 'Tarif', cost: 'Summa', discount: 'Chegirma (elektr plita)',
        total: 'Jami to\'lov', placeholder: 'kVt·soatni kiriting', unit: 'kVt·soat', currency: "so'm",
      }
    : {
        consumption: 'Потребление (кВт·ч)', electricStove: 'Многоквартирный дом с централизованными электроплитами',
        noGas: 'Дом без газа, ноябрь–февраль',
        noGasNote: 'Если дом в утверждённом хокимиятом списке негазифицированных или с затруднённой подачей газа, норма первой ступени — 350 кВт·ч вместо 200 (с 1 ноября 2026 года). В Каракалпакстане и Хорезме — с октября.',
        results: 'Результаты', breakdown: 'По тарифам', from: 'от', to: 'до',
        rate: 'Тариф', cost: 'Сумма', discount: 'Скидка (эл. плита)',
        total: 'Итого к оплате', placeholder: 'Введите кВт·ч', unit: 'кВт·ч', currency: 'сум',
      }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div>
            <Label htmlFor="electricity-consumption">{t.consumption}</Label>
            <Input id="electricity-consumption" type="number" placeholder={t.placeholder} value={consumption} onChange={(e) => setConsumption(e.target.value)} className="mt-1 text-lg" min={0} />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="stove" className="cursor-pointer">{t.electricStove}</Label>
            <Switch id="stove" checked={hasElectricStove} onCheckedChange={setHasElectricStove} />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <Label htmlFor="electricity-no-gas" className="cursor-pointer">{t.noGas}</Label>
              <Switch id="electricity-no-gas" checked={noGasWinter} onCheckedChange={setNoGasWinter} />
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{t.noGasNote}</p>
          </div>
        </CardContent>
      </Card>

      {result && (
        <Card className="border-primary/20">
          <CardHeader><CardTitle className="text-lg">{t.results}</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {result.breakdown.map((tier, i) => (
              <div key={i} className="flex justify-between gap-3 text-sm">
                <span className="text-muted-foreground">{formatNumber(tier.from, locale)}–{formatNumber(tier.to, locale)} {t.unit} ({formatNumber(tier.rate, locale)} {t.currency})</span>
                <span>{formatCurrency(tier.cost, 'UZS', locale)}</span>
              </div>
            ))}
            {result.discount > 0 && (
              <div className="flex justify-between gap-3 text-green-700 dark:text-green-400">
                <span>{t.discount}</span>
                <span>{formatCurrency(-result.discount, 'UZS', locale)}</span>
              </div>
            )}
            <div className="border-t pt-3 flex flex-wrap justify-between gap-x-3 font-bold text-lg [&>:last-child]:ml-auto">
              <span>{t.total}</span>
              <span className="text-primary">{formatCurrency(result.finalTotal, 'UZS', locale)}</span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
