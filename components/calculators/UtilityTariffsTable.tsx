'use client'

import { useLocale } from 'next-intl'
import {
  ELECTRIC_STOVE_DISCOUNT,
  ELECTRICITY_BASE_NORM_KWH,
  ELECTRICITY_BASE_NORM_NO_GAS_HEATING_KWH,
  ELECTRICITY_TIERS,
  GAS_TIERS_SUMMER,
  GAS_TIERS_WINTER,
  HEATING_RATE_PER_M2_DAY,
  WATER_HOT_RATE,
  type TariffTier,
} from '@/lib/constants/utility-tariffs'
import { UTILITY_REGIONS, VAT_RATE } from '@/lib/constants/utility-regions'

const num = (v: number) => v.toLocaleString('ru-RU', { maximumFractionDigits: 2 })

function tierLabel(tiers: TariffTier[], i: number, unit: string, uz: boolean, firstNorm: string): string {
  const prev = i === 0 ? 0 : tiers[i - 1].upTo ?? 0
  const upTo = tiers[i].upTo
  if (i === 0) return firstNorm
  // вторая ступень начинается сразу после нормы, а норма бывает разной (200/350 кВт·ч, 100/500 м³)
  if (i === 1 && upTo !== null) return uz ? `me'yordan ortiq, ${num(upTo)} ${unit} gacha` : `сверх нормы до ${num(upTo)} ${unit}`
  if (upTo === null) return uz ? `${num(prev)} ${unit} dan ortiq` : `свыше ${num(prev)} ${unit}`
  return uz ? `${num(prev + 1)}–${num(upTo)} ${unit}` : `${num(prev + 1)}–${num(upTo)} ${unit}`
}

function Table({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-muted-foreground">
            {head.map((h) => <th key={h} className="py-2 pr-3 font-medium">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-border/50">
              {r.map((c, j) => <td key={j} className={`py-2 pr-3 ${j > 0 ? 'tabular-nums whitespace-nowrap' : ''}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Справочник тарифов ЖКХ для населения: все значения из lib/constants, обновляются вместе с калькуляторами. */
export default function UtilityTariffsTable() {
  const uz = useLocale() === 'uz'
  const so = uz ? "so'm" : 'сум'
  const vat = 1 + VAT_RATE

  const elecRows = ELECTRICITY_TIERS.map((tier, i) => [
    tierLabel(ELECTRICITY_TIERS, i, uz ? 'kVt·soat' : 'кВт·ч', uz,
      uz ? `Me'yor doirasida (${ELECTRICITY_BASE_NORM_KWH}, gazsiz uylarda qishda ${ELECTRICITY_BASE_NORM_NO_GAS_HEATING_KWH})` : `В пределах нормы (${ELECTRICITY_BASE_NORM_KWH}, в домах без газа зимой ${ELECTRICITY_BASE_NORM_NO_GAS_HEATING_KWH})`),
    num(tier.pricePerUnit),
    num(tier.pricePerUnit * (1 - ELECTRIC_STOVE_DISCOUNT)),
  ])

  const gasRows = GAS_TIERS_WINTER.map((tier, i) => [
    i === 0
      ? (uz ? `Me'yor doirasida (noyabr–fevral ${GAS_TIERS_WINTER[0].upTo}, mart–oktabr ${GAS_TIERS_SUMMER[0].upTo} m³)` : `В пределах нормы (ноябрь–февраль ${GAS_TIERS_WINTER[0].upTo}, март–октябрь ${GAS_TIERS_SUMMER[0].upTo} м³)`)
      : tierLabel(GAS_TIERS_WINTER, i, uz ? 'm³' : 'м³', uz, ''),
    num(tier.pricePerUnit),
  ])

  const waterRows = UTILITY_REGIONS.map((r) => [
    uz ? r.nameUz : r.nameRu,
    num(Math.round(r.water.waterNet * vat)),
    num(Math.round(r.water.sewerageNet * vat)),
    r.water.effectiveDate.split('-').reverse().join('.'),
  ])

  const wasteRows = UTILITY_REGIONS.map((r) => [
    uz ? r.nameUz : r.nameRu,
    num(r.waste.center),
    r.waste.districts ? num(r.waste.districts) : '—',
  ])

  const section = 'rounded-xl border border-border p-4 sm:p-5'
  const h = 'text-base font-semibold text-foreground mb-3'

  return (
    <div className="space-y-6">
      <section className={section}>
        <h2 className={h}>{uz ? `Elektr energiya, ${so}/kVt·soat` : `Электроэнергия, ${so}/кВт·ч`}</h2>
        <Table
          head={uz ? ['Oylik iste\'mol', 'Oddiy uy', 'Markazlashgan elektr plita'] : ['Потребление в месяц', 'Обычный дом', 'Централизованная электроплита']}
          rows={elecRows}
        />
      </section>

      <section className={section}>
        <h2 className={h}>{uz ? `Tabiiy gaz (hisoblagich bilan), ${so}/m³` : `Природный газ (по счётчику), ${so}/м³`}</h2>
        <Table head={uz ? ['Oylik iste\'mol', 'Narx'] : ['Потребление в месяц', 'Цена']} rows={gasRows} />
      </section>

      <section className={section}>
        <h2 className={h}>{uz ? `Sovuq suv va kanalizatsiya, ${so}/m³ (QQS bilan)` : `Холодная вода и канализация, ${so}/м³ с НДС`}</h2>
        <Table
          head={uz ? ['Hudud', 'Ichimlik suvi', 'Oqova suv', 'Tarif sanasi'] : ['Регион', 'Питьевая вода', 'Канализация', 'Тариф с']}
          rows={waterRows}
        />
      </section>

      <section className={section}>
        <h2 className={h}>{uz ? 'Isitish va issiq suv (Toshkent shahri)' : 'Отопление и горячая вода (г. Ташкент)'}</h2>
        <Table
          head={uz ? ['Xizmat', 'Tarif'] : ['Услуга', 'Тариф']}
          rows={[
            [uz ? 'Isitish' : 'Отопление', `${num(HEATING_RATE_PER_M2_DAY)} ${so} / m² ${uz ? 'kuniga' : 'в сутки'}`],
            [uz ? 'Issiq suv (hisoblagich bilan)' : 'Горячая вода по счётчику', `${num(WATER_HOT_RATE)} ${so} / m³`],
          ]}
        />
      </section>

      <section className={section}>
        <h2 className={h}>{uz ? `Chiqindilarni olib chiqish, ${so} kishi boshiga oyiga` : `Вывоз мусора, ${so} с человека в месяц`}</h2>
        <Table head={uz ? ['Hudud', 'Viloyat markazi', 'Tumanlar'] : ['Регион', 'Областной центр', 'Районы']} rows={wasteRows} />
      </section>
    </div>
  )
}
