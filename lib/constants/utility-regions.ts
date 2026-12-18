/**
 * Региональные тарифы на воду и вывоз мусора для населения (сентябрь 2026).
 *
 * ВОДА. Тарифы на питьевую воду и водоотведение утверждают областные кенгаши
 * (с 01.01.2027 это переходит к Межведомственной тарифной комиссии при КМ),
 * поэтому по регионам они различаются в разы. Цены без НДС — из единого реестра
 * «Узсувтаъминот», поле `population`:
 *   https://api.uzsuv.uz/api/v1/r/service/tariff/
 * Реестр стоит на мониторинге в DATA_HUB. Тарифные листы операторов местами
 * отстают от реестра (Джизак, Навои, Хорезм — ещё от 01.04.2024), поэтому цены
 * берутся из реестра, а не из листов.
 * ⚠️ Но и реестр отстаёт от самих решений — осенью 2026 на 2–3 недели (Ташкентская обл.,
 * Самарканд, Навои догнал к 19.10; Андижан на 30.10 ещё нет — там тариф применяется с 01.11). Первоисточник —
 * решение кенгаша на e-qaror: api-eqaror.gov.uz/v2/doc/list?limit=20&lang=oz&decision_type_id=279
 * (Самарканд лежит под типом 142), PDF — /v2/doc/show?code=<code>.
 *
 * Цена 1 м³ холодной воды по счётчику зависит от категории жилья
 * (ПКМ-194 от 15.07.2014, тарифные листы операторов):
 *   без канализации ................................. вода
 *   с канализацией .................................. вода + стоки
 *   с канализацией и центральным ГВС («4-код») ...... вода + стоки × k
 * k = норматив стоков / норматив воды в категории «4-код»: стоки горячей воды
 * оператор начисляет на счётчик холодной. В реестре k нет — он снят с листов
 * вручную и меняется редко.
 * Сверка с листами: г. Ташкент (1400 + 1000 × 2) × 1,12 = 3808,
 * Самарканд (2800 + 1900 × 1,3) × 1,12 = 5902 — до сума (по тарифу до 15.10.2026; с 15.10
 * (3600 + 2250 × 1,3) × 1,12 = 7308).
 *
 * МУСОР. Тариф с человека в месяц утверждает областной кенгаш. `center` — для
 * областного центра, `districts` — для районов, если ставка там своя. С НДС 12%.
 */

export const VAT_RATE = 0.12

export interface UtilityRegion {
  id: string
  nameRu: string
  nameUz: string
  water: {
    operator: string
    /** Питьевая вода, сум/м³ без НДС. */
    waterNet: number
    /** Водоотведение, сум/м³ без НДС. */
    sewerageNet: number
    /** Коэффициент стоков при центральном горячем водоснабжении (k). */
    hotWaterSewerageFactor: number
    /** Центральное ГВС типично для региона — положение переключателя по умолчанию. */
    centralHotWaterDefault: boolean
    /** Дата вступления тарифа в силу по реестру. */
    effectiveDate: string
  }
  waste: {
    /** Сум с человека в месяц с НДС — областной центр. */
    center: number
    /** То же для районов, если ставка отличается. */
    districts?: number
    act: string
  }
}

export const DEFAULT_REGION: UtilityRegion = {
  id: 'tashkent-city',
  nameRu: 'г. Ташкент',
  nameUz: 'Toshkent shahri',
  water: { operator: '«Toshkent shahar suv ta\'minoti» AJ', waterNet: 1400, sewerageNet: 1000, hotWaterSewerageFactor: 2, centralHotWaterDefault: true, effectiveDate: '2023-12-15' },
  waste: { center: 8400, act: 'хоким г. Ташкента 3-14-0-Q/24 от 04.01.2024' },
}

export const DEFAULT_REGION_ID = DEFAULT_REGION.id

export const UTILITY_REGIONS: UtilityRegion[] = [
  DEFAULT_REGION,
  {
    id: 'tashkent-region', nameRu: 'Ташкентская область', nameUz: 'Toshkent viloyati',
    // Кенгаш Ташкентской обл. VII-43-127-10-0-K/26 от 16.09.2026 (e-qaror), в силе через 15 дней
    // после опубликования; реестр «Узсувтаъминот» (обновлён к 19.10) даёт дату 03.10.2026.
    water: { operator: '«Toshkent viloyati suv ta\'minoti» AJ', waterNet: 3100, sewerageNet: 1500, hotWaterSewerageFactor: 1.7, centralHotWaterDefault: false, effectiveDate: '2026-10-03' },
    waste: { center: 10864, act: 'Кенгаш Ташкентской обл. VII-30-33-10-0-K/26' },
  },
  {
    id: 'andijan', nameRu: 'Андижанская область', nameUz: 'Andijon viloyati',
    // Кенгаш Андижанской обл. VII-22-193-1-0-K/26 от 07.10.2026 (e-qaror), п. 4 — через 15 дней после
    // опубликования в СМИ (≈22.10). Оператор применяет с 01.11.2026 (объявление uzsuv.uz от 08.10, yangilik-307),
    // как и в прошлый раз: решение 14.05.2025 → реестр 01.06.2025. На 30.10 реестр ещё держит 1650/1650.
    water: { operator: '«Andijon suv ta\'minoti» AJ', waterNet: 2500, sewerageNet: 2500, hotWaterSewerageFactor: 1, centralHotWaterDefault: false, effectiveDate: '2026-11-01' },
    waste: { center: 6700, districts: 6200, act: 'Кенгаш Андижанской обл. VII-12-217-1-0-K/25 от 29.08.2025' },
  },
  {
    id: 'bukhara', nameRu: 'Бухарская область', nameUz: 'Buxoro viloyati',
    water: { operator: '«Buxoro suv ta\'minoti» AJ', waterNet: 4000, sewerageNet: 3800, hotWaterSewerageFactor: 2, centralHotWaterDefault: false, effectiveDate: '2025-07-01' },
    waste: { center: 7800, districts: 6700, act: 'Кенгаш Бухарской обл. VII-15-72-2-0-K/25' },
  },
  {
    id: 'jizzakh', nameRu: 'Джизакская область', nameUz: 'Jizzax viloyati',
    water: { operator: '«Jizzax suv ta\'minoti» AJ', waterNet: 4500, sewerageNet: 2000, hotWaterSewerageFactor: 1, centralHotWaterDefault: false, effectiveDate: '2026-05-01' },
    waste: { center: 6720, act: 'Кенгаш Джизакской обл. VI-51-37-3-0-K/24' },
  },
  {
    id: 'kashkadarya', nameRu: 'Кашкадарьинская область', nameUz: 'Qashqadaryo viloyati',
    water: { operator: '«Qashqadaryo suv ta\'minoti» AJ', waterNet: 3500, sewerageNet: 3000, hotWaterSewerageFactor: 1, centralHotWaterDefault: false, effectiveDate: '2025-05-10' },
    waste: { center: 7392, districts: 6935, act: 'Кенгаш Кашкадарьинской обл. VII-13-113-4-0-K/25 (г. Карши), VII-21-13-4-0-K/26 (остальная область)' },
  },
  {
    id: 'navoi', nameRu: 'Навоийская область', nameUz: 'Navoiy viloyati',
    // Кенгаш Навоийской обл. VII-38-111-5-0-K/26 от 30.09.2026 (e-qaror), в силе через 15 дней
    // после опубликования (30.09) — с 15.10.2026. Реестр «Узсувтаъминот» на 15.10 ещё держит 3500/1800.
    water: { operator: '«Navoiy suv ta\'minoti» AJ', waterNet: 4200, sewerageNet: 2100, hotWaterSewerageFactor: 1, centralHotWaterDefault: false, effectiveDate: '2026-10-15' },
    waste: { center: 7900, act: 'Кенгаш Навоийской обл. VII-23-5-5-0-K/26' },
  },
  {
    id: 'namangan', nameRu: 'Наманганская область', nameUz: 'Namangan viloyati',
    water: { operator: '«Namangan suv ta\'minoti» AJ', waterNet: 4900, sewerageNet: 1700, hotWaterSewerageFactor: 2, centralHotWaterDefault: false, effectiveDate: '2025-07-13' },
    waste: { center: 7280, act: 'Кенгаш Наманганской обл. VII-15-146-6-0-K/25 от 01.11.2025' },
  },
  {
    id: 'samarkand', nameRu: 'Самаркандская область', nameUz: 'Samarqand viloyati',
    // Кенгаш Самаркандской обл. VII-37-177-7-0-K/26 от 22.09.2026 (e-qaror), п. 4 — в силе
    // с 15.10.2026. Реестр «Узсувтаъминот» на 15.10 ещё держит 2800/1900.
    water: { operator: '«Samarqand suv ta\'minoti» AJ', waterNet: 3600, sewerageNet: 2250, hotWaterSewerageFactor: 1.3, centralHotWaterDefault: false, effectiveDate: '2026-10-15' },
    waste: { center: 9500, districts: 8000, act: 'Кенгаш Самаркандской обл. VII-13-75-7-0-K/25 от 03.06.2025' },
  },
  {
    id: 'surkhandarya', nameRu: 'Сурхандарьинская область', nameUz: 'Surxondaryo viloyati',
    water: { operator: '«Surxondaryo suv ta\'minoti» AJ', waterNet: 6800, sewerageNet: 3250, hotWaterSewerageFactor: 1, centralHotWaterDefault: false, effectiveDate: '2026-09-05' },
    waste: { center: 8960, act: 'Кенгаш Сурхандарьинской обл. VII-17-14-8-0-K/26' },
  },
  {
    id: 'syrdarya', nameRu: 'Сырдарьинская область', nameUz: 'Sirdaryo viloyati',
    water: { operator: '«Sirdaryo suv ta\'minoti» AJ', waterNet: 4500, sewerageNet: 1200, hotWaterSewerageFactor: 1, centralHotWaterDefault: false, effectiveDate: '2025-07-10' },
    waste: { center: 6218, act: 'Кенгаш Сырдарьинской обл. VII-21-174-9-0-K/25' },
  },
  {
    id: 'fergana', nameRu: 'Ферганская область', nameUz: 'Farg\'ona viloyati',
    water: { operator: '«Farg\'ona suv ta\'minoti» AJ', waterNet: 3078, sewerageNet: 650, hotWaterSewerageFactor: 1.5, centralHotWaterDefault: false, effectiveDate: '2025-05-11' },
    waste: { center: 9500, act: 'Кенгаш Ферганской обл. VII-19-57-11-0-K/26 от 26.05.2026' },
  },
  {
    id: 'khorezm', nameRu: 'Хорезмская область', nameUz: 'Xorazm viloyati',
    water: { operator: '«Xorazm suv ta\'minoti» AJ', waterNet: 4500, sewerageNet: 1850, hotWaterSewerageFactor: 1.3, centralHotWaterDefault: false, effectiveDate: '2025-06-05' },
    waste: { center: 7600, districts: 6700, act: 'Кенгаш Хорезмской обл. VII-15-149-12-0-K/25 (г. Ургенч), VII-14-139-12-0-K/25 (остальная область)' },
  },
  {
    id: 'karakalpakstan', nameRu: 'Республика Каракалпакстан', nameUz: 'Qoraqalpog\'iston Respublikasi',
    water: { operator: '«Qoraqalpoq suv ta\'minoti» AJ', waterNet: 4200, sewerageNet: 1975, hotWaterSewerageFactor: 1, centralHotWaterDefault: false, effectiveDate: '2025-06-01' },
    waste: { center: 4032, act: 'Совмин Республики Каракалпакстан 233-13-0-Q/24' },
  },
]
