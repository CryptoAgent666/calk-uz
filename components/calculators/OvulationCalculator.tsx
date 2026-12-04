'use client'

import { useMemo, useState } from 'react'
import { useLocale } from 'next-intl'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { calculateOvulation, parseIsoDate } from '@/lib/calculators/ovulation'
import { useTodayIso } from '@/lib/hooks/useTodayIso'

export default function OvulationCalculator() {
  const locale = useLocale()
  const uz = locale === 'uz'
  const todayIso = useTodayIso()
  const [lastPeriod, setLastPeriod] = useState('')
  const [cycle, setCycle] = useState('28')
  const [period, setPeriod] = useState('5')

  const result = useMemo(() => {
    const start = parseIsoDate(lastPeriod)
    if (!start) return null
    const cycleLength = parseInt(cycle) || 28
    const periodLength = parseInt(period) || 5
    return calculateOvulation(start, cycleLength, periodLength, parseIsoDate(todayIso))
  }, [lastPeriod, cycle, period, todayIso])

  const t = uz
    ? {
        lastPeriod: 'Oxirgi hayzning birinchi kuni', cycle: 'Hayz sikli davomiyligi (kun)', period: 'Hayz davomiyligi (kun)',
        results: 'Natijalar', ovulation: 'Ovulyatsiya', fertile: 'Homilador bo\'lish ehtimoli yuqori kunlar', nextPeriod: 'Keyingi hayz',
        cycleN: 'Sikl', ifPregnant: 'Agar shu siklda homiladorlik boshlansa', dueDate: 'Taxminiy tug\'ruq sanasi',
        sex: 'Bola jinsini qachon bilish mumkin', nipt: 'NIPT (qon tahlili) — ', ultrasound: 'UTT (18–21 hafta) — ',
        from: 'dan', note: 'Kalendar usuli taxminiy natija beradi: sikl notekis bo\'lsa xato katta. Kontratseptsiya usuli sifatida ishonchsiz.',
      }
    : {
        lastPeriod: 'Первый день последних месячных', cycle: 'Длина цикла (дней)', period: 'Длительность месячных (дней)',
        results: 'Результаты', ovulation: 'Овуляция', fertile: 'Дни с высокой вероятностью зачатия', nextPeriod: 'Следующие месячные',
        cycleN: 'Цикл', ifPregnant: 'Если беременность наступит в этом цикле', dueDate: 'Предполагаемая дата родов',
        sex: 'Когда можно узнать пол ребёнка', nipt: 'НИПТ (анализ крови) — с ', ultrasound: 'УЗИ (18–21 неделя) — ',
        from: '', note: 'Календарный метод даёт ориентир: при нерегулярном цикле ошибка велика. Как способ контрацепции он ненадёжен.',
      }

  const fmt = (d: Date) => d.toLocaleDateString(uz ? 'uz-UZ' : 'ru-RU', { day: 'numeric', month: 'long' })
  const fmtFull = (d: Date) => d.toLocaleDateString(uz ? 'uz-UZ' : 'ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div>
            <Label htmlFor="ov-last">{t.lastPeriod}</Label>
            <Input id="ov-last" type="date" value={lastPeriod} max={todayIso || undefined} onChange={(e) => setLastPeriod(e.target.value)} className="mt-1 text-lg" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="ov-cycle">{t.cycle}</Label>
              <Input id="ov-cycle" type="number" inputMode="numeric" min={21} max={45} value={cycle} onChange={(e) => setCycle(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="ov-period">{t.period}</Label>
              <Input id="ov-period" type="number" inputMode="numeric" min={2} max={10} value={period} onChange={(e) => setPeriod(e.target.value)} className="mt-1" />
            </div>
          </div>
        </CardContent>
      </Card>

      {result && (
        <Card className="border-primary/20">
          <CardHeader><CardTitle className="text-lg">{t.results}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {result.cycles.map((c, i) => (
              <div key={c.periodStart.toISOString()} className={`rounded-xl border p-4 ${i === 0 ? 'border-primary/40 bg-primary/5' : 'border-border'}`}>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                  {t.cycleN} {i + 1}: {fmt(c.periodStart)} — {fmt(c.periodEnd)}
                </p>
                <div className="flex justify-between gap-3 font-semibold"><span>{t.ovulation}</span><span className="text-primary">{fmt(c.ovulation)}</span></div>
                <div className="flex justify-between gap-3 text-sm mt-1"><span className="text-muted-foreground">{t.fertile}</span><span>{fmt(c.fertileStart)} — {fmt(c.fertileEnd)}</span></div>
                <div className="flex justify-between gap-3 text-sm mt-1"><span className="text-muted-foreground">{t.nextPeriod}</span><span>{fmt(c.nextPeriod)}</span></div>
              </div>
            ))}
            <div className="rounded-xl bg-muted/40 p-4 text-sm space-y-1">
              <p className="font-medium">{t.ifPregnant}:</p>
              <div className="flex justify-between gap-3"><span className="text-muted-foreground">{t.dueDate}</span><span>{fmtFull(result.dueDate)}</span></div>
              <p className="font-medium pt-2">{t.sex}:</p>
              <p className="text-muted-foreground">{t.nipt}{fmtFull(result.niptFrom)}{uz ? ` ${t.from}` : ''}</p>
              <p className="text-muted-foreground">{t.ultrasound}{fmt(result.ultrasoundFrom)} — {fmtFull(result.ultrasoundTo)}</p>
            </div>
            <p className="text-xs text-muted-foreground">{t.note}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
