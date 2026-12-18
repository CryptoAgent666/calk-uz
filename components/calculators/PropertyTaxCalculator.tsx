'use client'

import { useState, useMemo } from 'react'
import { useLocale } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { calculatePropertyTax } from '@/lib/calculators/tax'
import { formatCurrency, parseNumericInput, formatDecimal } from '@/lib/utils'

export default function PropertyTaxCalculator() {
  const locale = useLocale()
  const [cadastralValue, setCadastralValue] = useState('500 000 000')
  const [area, setArea] = useState('80')
  const [isLegalEntity, setIsLegalEntity] = useState(false)
  // Ступень 0,64% (свыше 500 м²) есть только для городов — ст. 422 НК.
  const [isCity, setIsCity] = useState(true)

  const result = useMemo(() => {
    const val = parseNumericInput(cadastralValue) || 0
    const a = parseFloat(area) || 0
    if (val <= 0 || a <= 0) return null
    return calculatePropertyTax(val, a, isLegalEntity, isCity)
  }, [cadastralValue, area, isLegalEntity, isCity])

  const t = locale === 'uz'
    ? {
        cadastralValue: 'Kadastr qiymati (UZS)',
        area: 'Maydon (m²)',
        legalEntity: 'Yuridik shaxs',
        inCity: 'Shaharda joylashgan',
        results: 'Natijalar',
        taxRate: 'Soliq stavkasi',
        annualTax: 'Yillik soliq',
        quarterlyTax: '15-aprelgacha to\'lov',
        monthlyTax: '15-oktabrgacha to\'lov',
        placeholder: 'Summani kiriting',
        coeffNote: 'Qoraqalpog\'iston Jo\'qorg\'i Kengesi, viloyatlar va Toshkent shahar kengashlari stavkaga 0,7–1,3 koeffitsiyent qo\'llashi mumkin — hisobda inobatga olinmagan (SK 422-moddasi).',
      }
    : {
        cadastralValue: 'Кадастровая стоимость (UZS)',
        area: 'Площадь (м²)',
        legalEntity: 'Юридическое лицо',
        inCity: 'Объект в городе',
        results: 'Результаты',
        taxRate: 'Ставка налога',
        annualTax: 'Годовой налог',
        quarterlyTax: 'Платёж к 15 апреля',
        monthlyTax: 'Платёж к 15 октября',
        placeholder: 'Введите сумму',
        coeffNote: 'Жокаргы Кенес Каракалпакстана, кенгаши областей и Ташкента вправе применить к ставке коэффициент 0,7–1,3 — в расчёте он не учитывается (ст. 422 НК).',
      }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div>
            <Label htmlFor="property-tax-cadastral-value">{t.cadastralValue}</Label>
            <Input id="property-tax-cadastral-value" type="text" inputMode="decimal" placeholder={t.placeholder} value={cadastralValue} onChange={(e) => setCadastralValue(e.target.value)} className="mt-1 text-lg" />
          </div>
          <div>
            <Label htmlFor="property-tax-area">{t.area}</Label>
            <Input id="property-tax-area" type="number" value={area} onChange={(e) => setArea(e.target.value)} className="mt-1" min={1} />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="legal" className="cursor-pointer">{t.legalEntity}</Label>
            <Switch id="legal" checked={isLegalEntity} onCheckedChange={setIsLegalEntity} />
          </div>
          {!isLegalEntity && (
            <div className="flex items-center justify-between">
              <Label htmlFor="city" className="cursor-pointer">{t.inCity}</Label>
              <Switch id="city" checked={isCity} onCheckedChange={setIsCity} />
            </div>
          )}
        </CardContent>
      </Card>

      {result && (
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="text-lg">{t.results}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between gap-3">
              <span className="text-muted-foreground">{t.taxRate}</span>
              <span>{formatDecimal(result.taxRate, 3, 0)}%</span>
            </div>
            <div className="border-t pt-3 flex flex-wrap justify-between gap-x-3 font-bold text-lg [&>:last-child]:ml-auto">
              <span>{t.annualTax}</span>
              <span className="text-primary">{formatCurrency(result.annualTax, 'UZS', locale)}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-muted-foreground">{t.quarterlyTax}</span>
              <span>{formatCurrency(result.firstInstallment, 'UZS', locale)}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-muted-foreground">{t.monthlyTax}</span>
              <span>{formatCurrency(result.secondInstallment, 'UZS', locale)}</span>
            </div>
            {!isLegalEntity && <p className="text-xs text-muted-foreground pt-2">{t.coeffNote}</p>}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
