/**
 * Utility tariffs for Uzbekistan (2026)
 * Source: Government-regulated tariffs.
 * Electricity + gas raised 1 Jun 2026 per ПКМ-243 (~8-12%).
 * С 01.11.2026 (ПКМ-601) цены те же, первая ступень привязана к базовой норме ПКМ-204.
 */

export interface TariffTier {
  /** Upper limit in units (kWh, m3, etc.). null = unlimited */
  upTo: number | null
  /** Price per unit in UZS */
  pricePerUnit: number
}

// =============================================
// ELECTRICITY (Электроэнергия / Elektr energiya)
// =============================================

/**
 * Базовая норма электроэнергии, кВт·ч в месяц (ПКМ-204, прил. 2 в ред. ПКМ-601
 * от 31.10.2026, с 01.11.2026). По ней проходит граница первой ступени тарифа.
 */
export const ELECTRICITY_BASE_NORM_KWH = 200

/**
 * Норма в отопительный сезон (ноябрь–февраль, в Каракалпакстане и Хорезме
 * октябрь–февраль) для домов из утверждённого хокимиятом списка: газа нет или
 * его подача затруднена.
 */
export const ELECTRICITY_BASE_NORM_NO_GAS_HEATING_KWH = 350

/**
 * Многоквартирные дома и общежития с централизованными электроплитами: каждая
 * ступень вдвое дешевле — 325/450/550/800/950/1 100 сум (ПКМ-243, прил. 1, п. 1.2.1).
 */
export const ELECTRIC_STOVE_DISCOUNT = 0.5

/**
 * Electricity tiers per month per household (UZS/kWh). Первая ступень — в пределах
 * базовой нормы; калькулятор подставляет 350 вместо 200 для домов без газа зимой.
 */
export const ELECTRICITY_TIERS: TariffTier[] = [
  { upTo: 200, pricePerUnit: 650 },
  { upTo: 500, pricePerUnit: 900 },
  { upTo: 1000, pricePerUnit: 1100 },
  { upTo: 5000, pricePerUnit: 1600 },
  { upTo: 10000, pricePerUnit: 1900 },
  { upTo: null, pricePerUnit: 2200 },
]

// =============================================
// GAS (Газ / Gaz)
// =============================================

/** Gas tiers — summer rates per month (UZS/m3) */
export const GAS_TIERS_SUMMER: TariffTier[] = [
  { upTo: 100, pricePerUnit: 1100 },
  { upTo: 2500, pricePerUnit: 2000 },
  { upTo: 5000, pricePerUnit: 2300 },
  { upTo: 10000, pricePerUnit: 2700 },
  { upTo: null, pricePerUnit: 3300 },
]

/** Gas tiers — winter rates per month (UZS/m3) — typically same structure, higher consumption */
export const GAS_TIERS_WINTER: TariffTier[] = [
  { upTo: 500, pricePerUnit: 1100 },
  { upTo: 2500, pricePerUnit: 2000 },
  { upTo: 5000, pricePerUnit: 2300 },
  { upTo: 10000, pricePerUnit: 2700 },
  { upTo: null, pricePerUnit: 3300 },
]

// =============================================
// WATER (Вода / Suv)
// =============================================

/**
 * Сводный тариф по счётчику для «4-кода» Ташкента (UZS за м³) — питьевая вода
 * ПЛЮС водоотведение, а не цена одной холодной воды.
 *
 * Официальные составляющие с НДС (Toshsuvta'minoti): питьевая вода 1 568 сум/м³,
 * сточные воды 1 120 сум/м³. Нетто-тарифы (1 400 / 1 000) не менялись с
 * 15.12.2023; версия с НДС действует с 01.04.2024 — из-за отмены льготы по НДС
 * на коммунальные услуги, а не из-за повышения самих тарифов.
 * ⚠️ ПКМ-243 от 15.05.2026 поднял электричество и газ, воды он НЕ касался.
 */
// Это ставка ТОЛЬКО города Ташкента (дом с центральным ГВС). Региональные тарифы
// и расчёт по категориям жилья — lib/constants/utility-regions.ts.
export const WATER_COLD_RATE = 3808

/**
 * Горячая вода по счётчику, Ташкент (Veolia Energy Tashkent), сум/м³ с НДС.
 * С 15.12.2026 — 11 607 (ПКМ-644 от 25.11.2026, прил., п. 21; в постановлении — с 10.12, Veolia
 * начисляет с 15.12 — veoliaenergy.uz, разъяснение 01.12.2026); до этого 8 928,67.
 * Без счётчика — 67 995 сум на человека в месяц (тариф 45 330 × 1,5 по ПКМ-300 от 06.11.2013),
 * в общежитиях с общими душевыми — 50 580.
 */
export const WATER_HOT_RATE = 11607

// Note: canalization (водоотведение) is NOT a separate constant — the official
// Tashkent metered cold-water tariff (3808) already bundles sewerage for both
// cold and hot water, so it must not be charged again on top.

// =============================================
// HEATING (Отопление / Isitish)
// =============================================

/**
 * Центральное отопление, Ташкент (Veolia Energy Tashkent), сум за м² в сутки с НДС.
 * С 15.12.2026 — 314 (ПКМ-644 от 25.11.2026, прил., п. 21; в постановлении — с 10.12, Veolia
 * начисляет с 15.12); до этого 241,44.
 * С 2028 года индексация раз в год с 1 мая, не больше 10%.
 */
export const HEATING_RATE_PER_M2_DAY = 314

/** Heating season months (October through March) */
export const HEATING_SEASON_MONTHS = [10, 11, 12, 1, 2, 3]

/** Average heating season duration in days */
export const HEATING_SEASON_DAYS = 140 // Ташкент 2025-26: начало ноября — поэтапно с 24 марта

// =============================================
// WASTE DISPOSAL (Мусор / Chiqindi)
// =============================================

/** Waste disposal fee per person per month (UZS) */
export const WASTE_FEE_PER_PERSON = 8400

// =============================================
// UTILITY CALCULATION HELPERS
// =============================================

/**
 * Calculate cost for tiered tariffs (electricity, gas)
 * @param consumption - Total consumption in units
 * @param tiers - Tariff tier definitions
 * @returns Total cost in UZS
 */
export function calculateTieredCost(consumption: number, tiers: TariffTier[]): number {
  let remaining = consumption
  let totalCost = 0
  let previousLimit = 0

  for (const tier of tiers) {
    if (remaining <= 0) break

    const tierLimit = tier.upTo !== null ? tier.upTo - previousLimit : remaining
    const usedInTier = Math.min(remaining, tierLimit)

    totalCost += usedInTier * tier.pricePerUnit
    remaining -= usedInTier
    previousLimit = tier.upTo ?? previousLimit + remaining
  }

  return Math.round(totalCost)
}

/**
 * Calculate monthly heating cost
 * @param areaM2 - Apartment area in square meters
 * @param daysInMonth - Number of days in the billing month
 * @returns Cost in UZS
 */
export function calculateHeatingCost(areaM2: number, daysInMonth: number = 30): number {
  return Math.round(areaM2 * HEATING_RATE_PER_M2_DAY * daysInMonth)
}

/**
 * Calculate monthly water cost. Canalization is already bundled into the
 * cold/hot water tariffs, so it is not added separately.
 * @param coldM3 - Cold water consumption in m3
 * @param hotM3 - Hot water consumption in m3
 * @returns Cost in UZS
 */
export function calculateWaterCost(
  coldM3: number,
  hotM3: number
): number {
  return Math.round(coldM3 * WATER_COLD_RATE + hotM3 * WATER_HOT_RATE)
}
