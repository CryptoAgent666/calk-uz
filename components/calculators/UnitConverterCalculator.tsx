'use client'

import { useState, useMemo } from 'react'
import { useLocale } from 'next-intl'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { convertUnit, type UnitCategory } from '@/lib/calculators/tools'
import { formatQuantity } from '@/lib/utils'

const UNITS: Record<UnitCategory, string[]> = {
  length: ['mm', 'cm', 'm', 'km', 'inch', 'ft', 'yard', 'mile'],
  weight: ['mg', 'g', 'kg', 'ton', 'lb', 'oz'],
  volume: ['ml', 'l', 'm3', 'gal', 'qt'],
  temperature: ['C', 'F', 'K'],
}

// Ключи единиц — латинские идентификаторы из lib/calculators/tools.ts; показываем
// локализованные названия, а в строке результата — короткие обозначения.
const UNIT_LABELS: Record<'ru' | 'uz', Record<string, [option: string, short: string]>> = {
  ru: {
    mm: ['мм', 'мм'], cm: ['см', 'см'], m: ['м', 'м'], km: ['км', 'км'],
    inch: ['дюйм (in)', 'in'], ft: ['фут (ft)', 'ft'], yard: ['ярд (yd)', 'yd'], mile: ['миля (mi)', 'mi'],
    mg: ['мг', 'мг'], g: ['г', 'г'], kg: ['кг', 'кг'], ton: ['т', 'т'], lb: ['фунт (lb)', 'lb'], oz: ['унция (oz)', 'oz'],
    ml: ['мл', 'мл'], l: ['л', 'л'], m3: ['м³', 'м³'], gal: ['галлон США (gal)', 'gal'], qt: ['кварта США (qt)', 'qt'],
    C: ['°C', '°C'], F: ['°F', '°F'], K: ['K', 'K'],
  },
  uz: {
    mm: ['mm', 'mm'], cm: ['sm', 'sm'], m: ['m', 'm'], km: ['km', 'km'],
    inch: ['dyuym (in)', 'in'], ft: ['fut (ft)', 'ft'], yard: ['yard (yd)', 'yd'], mile: ['mil (mi)', 'mi'],
    mg: ['mg', 'mg'], g: ['g', 'g'], kg: ['kg', 'kg'], ton: ['t', 't'], lb: ['funt (lb)', 'lb'], oz: ['unsiya (oz)', 'oz'],
    ml: ['ml', 'ml'], l: ['l', 'l'], m3: ['m³', 'm³'], gal: ['AQSH galloni (gal)', 'gal'], qt: ['AQSH kvartasi (qt)', 'qt'],
    C: ['°C', '°C'], F: ['°F', '°F'], K: ['K', 'K'],
  },
}

export default function UnitConverterCalculator() {
  const locale = useLocale()
  const [category, setCategory] = useState<UnitCategory>('length')
  const [value, setValue] = useState('1')
  const [from, setFrom] = useState('m')
  const [to, setTo] = useState('cm')

  const result = useMemo(() => {
    const v = parseFloat(value) || 0
    return convertUnit(v, from, to, category)
  }, [value, from, to, category])

  const t = locale === 'uz'
    ? { category: 'Kategoriya', value: 'Qiymat', from: 'Dan', to: 'Ga', result: 'Natija', length: 'Uzunlik', weight: 'Og\'irlik', volume: 'Hajm', temperature: 'Harorat' }
    : { category: 'Категория', value: 'Значение', from: 'Из', to: 'В', result: 'Результат', length: 'Длина', weight: 'Масса', volume: 'Объём', temperature: 'Температура' }

  const labels = UNIT_LABELS[locale === 'uz' ? 'uz' : 'ru']
  const categoryLabels: Record<UnitCategory, string> = { length: t.length, weight: t.weight, volume: t.volume, temperature: t.temperature }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div><Label htmlFor="unit-converter-category">{t.category}</Label><select id="unit-converter-category" value={category} onChange={(e) => { const c = e.target.value as UnitCategory; setCategory(c); setFrom(UNITS[c][0]); setTo(UNITS[c][1]) }} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">{Object.entries(categoryLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
          <div><Label htmlFor="unit-converter-value">{t.value}</Label><Input id="unit-converter-value" type="number" value={value} onChange={(e) => setValue(e.target.value)} className="mt-1 text-lg" step="any" /></div>
          <div className="grid grid-cols-2 items-end gap-4">
            <div><Label htmlFor="unit-converter-from">{t.from}</Label><select id="unit-converter-from" value={from} onChange={(e) => setFrom(e.target.value)} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">{UNITS[category].map(u => <option key={u} value={u}>{labels[u]?.[0] ?? u}</option>)}</select></div>
            <div><Label htmlFor="unit-converter-to">{t.to}</Label><select id="unit-converter-to" value={to} onChange={(e) => setTo(e.target.value)} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">{UNITS[category].map(u => <option key={u} value={u}>{labels[u]?.[0] ?? u}</option>)}</select></div>
          </div>
        </CardContent>
      </Card>
      <Card className="border-primary/30">
        <CardContent className="pt-6 text-center">
          <p className="text-sm text-muted-foreground">{value} {labels[from]?.[1] ?? from} =</p>
          <p className="text-3xl font-bold text-primary mt-2">{formatQuantity(result)} {labels[to]?.[1] ?? to}</p>
        </CardContent>
      </Card>
    </div>
  )
}
