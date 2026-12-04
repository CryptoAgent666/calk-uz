/**
 * Заголовки и описания для поисковой выдачи (title / meta description).
 *
 * Зачем отдельно от calculators.ts. Там названия для интерфейса («Газ»,
 * «Базовая расчётная величина»), а в выдаче люди ищут цену или число:
 * «1 kub gaz narxi», «bhm miqdori 2026», «тарифы ЖКХ Ташкент 2026». По данным
 * Search Console на 04.12.2026 такие страницы стояли на 6–9 месте с CTR 0,1–1%.
 *
 * Все цифры берутся из констант, поэтому сниппет обновляется вместе с тарифом.
 * Год — год сборки. Страницы с высоким CTR (декретные, конвертер валют,
 * отпускные) здесь намеренно не трогаем: их сниппеты уже работают.
 */
import { BRV, MIN_WAGE } from '@/lib/constants/brv'
import {
  ELECTRICITY_BASE_NORM_KWH,
  ELECTRICITY_BASE_NORM_NO_GAS_HEATING_KWH,
  ELECTRICITY_TIERS,
  GAS_TIERS_SUMMER,
  GAS_TIERS_WINTER,
  HEATING_RATE_PER_M2_DAY,
  WATER_HOT_RATE,
} from '@/lib/constants/utility-tariffs'
import { UTILITY_REGIONS, VAT_RATE } from '@/lib/constants/utility-regions'
import { PASSPORT_FEE_BRV } from '@/lib/calculators/unique'

export interface SeoMeta {
  title: string
  description: string
}

const YEAR = new Date().getFullYear()

/** «440 000» с обычным пробелом: неразрывный в сниппете иногда превращается в «&nbsp;». */
const n = (value: number) =>
  Math.round(value).toLocaleString('ru-RU').replace(/ | /g, ' ')

const fmtDecimal = (value: number) => value.toLocaleString('ru-RU').replace(/ | /g, ' ')

const elecMin = ELECTRICITY_TIERS[0].pricePerUnit
const elecMax = ELECTRICITY_TIERS[ELECTRICITY_TIERS.length - 1].pricePerUnit
const gasBase = GAS_TIERS_WINTER[0].pricePerUnit
const gasMax = GAS_TIERS_WINTER[GAS_TIERS_WINTER.length - 1].pricePerUnit
const gasNextTier = GAS_TIERS_WINTER[1].pricePerUnit
const gasWinterNorm = GAS_TIERS_WINTER[0].upTo ?? 0
const gasSummerNorm = GAS_TIERS_SUMMER[0].upTo ?? 0
const waterPrices = UTILITY_REGIONS.map((r) => r.water.waterNet * (1 + VAT_RATE))
const waterMin = Math.min(...waterPrices)
const waterMax = Math.max(...waterPrices)
const idCard = PASSPORT_FEE_BRV['id-card'] * BRV
const passport = PASSPORT_FEE_BRV.passport * BRV

type Builder = () => { ru: SeoMeta; uz: SeoMeta }

const SEO: Record<string, Builder> = {
  brv: () => ({
    ru: {
      title: `БРВ ${YEAR} в Узбекистане — ${n(BRV)} сум: калькулятор`,
      description: `Базовая расчётная величина в ${YEAR} году — ${n(BRV)} сум, МРОТ — ${n(MIN_WAGE)} сум. Переведите штрафы, пошлины и сборы из БРВ в сумы и обратно.`,
    },
    uz: {
      title: `BHM ${YEAR} — ${n(BRV)} so'm: bazaviy hisoblash miqdori`,
      description: `${YEAR}-yilda bazaviy hisoblash miqdori — ${n(BRV)} so'm, eng kam ish haqi — ${n(MIN_WAGE)} so'm. Jarima va bojlarni BHMdan so'mga o'tkazing.`,
    },
  }),
  gas: () => ({
    ru: {
      title: `Цена газа ${YEAR}: ${n(gasBase)} сум за м³ — калькулятор`,
      description: `Тариф для населения: ${n(gasBase)} сум за м³ в пределах нормы (${gasWinterNorm} м³ в ноябре–феврале, ${gasSummerNorm} м³ в остальные месяцы), сверх нормы — ${n(gasNextTier)}–${n(gasMax)} сум. Посчитайте счёт за газ.`,
    },
    uz: {
      title: `Gaz narxi ${YEAR}: 1 kub ${n(gasBase)} so'm — kalkulyator`,
      description: `Aholi uchun tarif: me'yor doirasida 1 kub ${n(gasBase)} so'm (noyabr–fevralda ${gasWinterNorm} m³, qolgan oylarda ${gasSummerNorm} m³), me'yordan ortig'i ${n(gasNextTier)}–${n(gasMax)} so'm. Gaz uchun to'lovni hisoblang.`,
    },
  }),
  electricity: () => ({
    ru: {
      title: `Цена электроэнергии ${YEAR}: ${n(elecMin)}–${n(elecMax)} сум за кВт·ч`,
      description: `Тариф для населения: ${n(elecMin)} сум за кВт·ч в пределах нормы ${ELECTRICITY_BASE_NORM_KWH} кВт·ч (в домах без газа зимой ${ELECTRICITY_BASE_NORM_NO_GAS_HEATING_KWH}), дальше до ${n(elecMax)} сум. С централизованной электроплитой — вдвое дешевле.`,
    },
    uz: {
      title: `Elektr energiya narxi ${YEAR}: ${n(elecMin)}–${n(elecMax)} so'm kVt·soat`,
      description: `Aholi uchun tarif: ${ELECTRICITY_BASE_NORM_KWH} kVt·soatlik me'yor doirasida ${n(elecMin)} so'm (gazsiz uylarda qishda ${ELECTRICITY_BASE_NORM_NO_GAS_HEATING_KWH}), undan ortig'i ${n(elecMax)} so'mgacha. Markazlashgan elektr plitali uyda — ikki baravar arzon.`,
    },
  }),
  water: () => ({
    ru: {
      title: `Цена воды ${YEAR}: 1 м³ от ${n(waterMin)} до ${n(waterMax)} сум`,
      description: `Тарифы на холодную воду и канализацию по всем 14 регионам Узбекистана с НДС. Посчитайте счёт по счётчику или по нормативу.`,
    },
    uz: {
      title: `Suv narxi ${YEAR}: 1 kub ${n(waterMin)}–${n(waterMax)} so'm`,
      description: `O'zbekistonning 14 ta hududi bo'yicha sovuq suv va kanalizatsiya tariflari QQS bilan. Hisoblagich yoki me'yor bo'yicha to'lovni hisoblang.`,
    },
  }),
  heating: () => ({
    ru: {
      title: `Отопление в Ташкенте ${YEAR}: ${fmtDecimal(HEATING_RATE_PER_M2_DAY)} сум за м² в сутки`,
      description: `Тариф Veolia Energy Tashkent — ${fmtDecimal(HEATING_RATE_PER_M2_DAY)} сум за м² в сутки, горячая вода — ${n(WATER_HOT_RATE)} сум за м³. Посчитайте отопление за месяц и сезон, сравните с котлом и обогревателем.`,
    },
    uz: {
      title: `Isitish narxi ${YEAR}: Toshkentda kuniga m² uchun ${fmtDecimal(HEATING_RATE_PER_M2_DAY)} so'm`,
      description: `Veolia Energy Tashkent tarifi — kuniga m² uchun ${fmtDecimal(HEATING_RATE_PER_M2_DAY)} so'm, issiq suv — kub metri ${n(WATER_HOT_RATE)} so'm. Oylik va mavsumiy isitish narxini hisoblang.`,
    },
  }),
  'utilities-total': () => ({
    ru: {
      title: `Коммунальные тарифы ${YEAR} в Ташкенте и регионах — калькулятор`,
      description: `Свет ${n(elecMin)}–${n(elecMax)} сум/кВт·ч, газ ${n(gasBase)} сум/м³, вода от ${n(waterMin)} сум/м³, отопление ${fmtDecimal(HEATING_RATE_PER_M2_DAY)} сум/м². Посчитайте коммуналку за месяц по своему региону.`,
    },
    uz: {
      title: `Kommunal tariflar ${YEAR}: Toshkent va viloyatlar — kalkulyator`,
      description: `Elektr ${n(elecMin)}–${n(elecMax)} so'm/kVt·s, gaz ${n(gasBase)} so'm/m³, suv ${n(waterMin)} so'm/m³ dan, isitish ${fmtDecimal(HEATING_RATE_PER_M2_DAY)} so'm/m². Hududingiz bo'yicha oylik kommunal to'lovni hisoblang.`,
    },
  }),
  random: () => ({
    ru: {
      title: 'Генератор случайных чисел онлайн — рандомайзер',
      description: 'Случайное число в любом диапазоне, несколько чисел без повторов — для розыгрышей, лотерей и жеребьёвки. Бесплатно, без регистрации.',
    },
    uz: {
      title: 'Tasodifiy son generatori onlayn — randomayzer',
      description: "Istalgan oraliqda tasodifiy son, takrorlanmaydigan bir nechta son — o'yinlar, lotereya va qur'a uchun. Bepul, ro'yxatdan o'tmasdan.",
    },
  }),
  'number-to-words': () => ({
    ru: {
      title: 'Сумма прописью онлайн — число прописью в сумах',
      description: 'Переведите число или сумму в сумах в текст прописью на русском и узбекском для договоров, счетов и платёжных документов.',
    },
    uz: {
      title: "Summa so'z bilan onlayn — sonni yozuvda yozish",
      description: "Son yoki so'mdagi summani shartnoma, hisob va to'lov hujjatlari uchun o'zbek va rus tillarida so'z bilan yozing.",
    },
  }),
  percentage: () => ({
    ru: {
      title: 'Калькулятор процентов онлайн — процент от числа',
      description: 'Процент от числа, сколько процентов одно число от другого, прибавить и вычесть процент, изменение в процентах. Все расчёты сразу.',
    },
    uz: {
      title: 'Foiz hisoblash kalkulyatori — sondan foiz chiqarish',
      description: "Sondan foiz, bir son boshqasining necha foizi, foiz qo'shish va ayirish, foizdagi o'zgarish. Barcha hisob-kitoblar bir joyda.",
    },
  }),
  'date-calc': () => ({
    ru: {
      title: 'Калькулятор дней между датами онлайн',
      description: 'Сколько дней между двумя датами: календарные и рабочие дни (понедельник–пятница), недели, месяцы и годы.',
    },
    uz: {
      title: 'Sanalar orasidagi kunlar kalkulyatori',
      description: "Ikki sana orasida necha kun: kalendar va ish kunlari (dushanba–juma), haftalar, oylar va yillar.",
    },
  }),
  discount: () => ({
    ru: {
      title: 'Калькулятор скидок онлайн — цена со скидкой',
      description: 'Цена со скидкой и сумма экономии по проценту скидки. Для покупок в сумах и любой валюте.',
    },
    uz: {
      title: 'Chegirma kalkulyatori — chegirmali narx',
      description: "Chegirma foizi bo'yicha chegirmali narx va tejalgan summa. So'm va istalgan valyutada.",
    },
  }),
  salary: () => ({
    ru: {
      title: `Калькулятор зарплаты ${YEAR} в Узбекистане — на руки`,
      description: `Зарплата на руки и до вычетов: НДФЛ 12%, ИНПС 0,1% внутри налога, социальный налог работодателя. МРОТ — ${n(MIN_WAGE)} сум.`,
    },
    uz: {
      title: `Ish haqi kalkulyatori ${YEAR} — qo'lga va yalpi`,
      description: `Qo'lga va yalpi ish haqi: JShShS 12%, INPS 0,1% soliq ichida, ish beruvchining ijtimoiy solig'i. Eng kam ish haqi — ${n(MIN_WAGE)} so'm.`,
    },
  }),
  pregnancy: () => ({
    ru: {
      title: 'Калькулятор беременности — срок и дата родов по неделям',
      description: 'Срок беременности в неделях, предполагаемая дата родов и триместр по первому дню последних месячных или дате зачатия.',
    },
    uz: {
      title: `Homiladorlik kalendari ${YEAR} — haftalab hisoblash`,
      description: "Homiladorlik muddati haftalarda, taxminiy tug'ruq sanasi va trimestr — oxirgi hayzning birinchi kuni yoki homila bo'lgan sana bo'yicha.",
    },
  }),
  'passport-fees': () => ({
    ru: {
      title: `Стоимость паспорта ${YEAR}: ID-карта ${n(idCard)} сум`,
      description: `Пошлина за ID-карту — ${n(idCard)} сум, за загранпаспорт — ${n(passport)} сум, через my.gov.uz — 90%. Сроки оформления и порядок оплаты.`,
    },
    uz: {
      title: `Pasport olish narxi ${YEAR}: ID-karta ${n(idCard)} so'm`,
      description: `ID-karta uchun boj — ${n(idCard)} so'm, xorijga chiqish pasporti — ${n(passport)} so'm, my.gov.uz orqali — 90%. Rasmiylashtirish muddatlari.`,
    },
  }),
  'ip-calculator': () => ({
    ru: {
      title: `Калькулятор ИП ${YEAR}: налоги и платежи в Узбекистане`,
      description: `Налоги ИП на налоге с оборота, самозанятости или общем режиме, социальный налог и доход на руки. Регистрация ИП — ${n(BRV)} сум, через my.gov.uz — 90%.`,
    },
    uz: {
      title: `YaTT ochish ${YEAR}: soliqlar va to'lovlar kalkulyatori`,
      description: `Aylanmadan soliq, o'zini o'zi band qilish yoki umumiy rejimdagi YaTT soliqlari, ijtimoiy soliq va sof daromad. YaTT ro'yxatdan o'tkazish — ${n(BRV)} so'm, my.gov.uz orqali 90%.`,
    },
  }),
  'basic-calculator': () => ({
    ru: {
      title: 'Калькулятор онлайн — простой, со скобками и процентами',
      description: 'Обычный калькулятор онлайн: сложение, вычитание, умножение, деление, скобки и проценты как на телефоне. Работает с клавиатуры, хранит историю.',
    },
    uz: {
      title: "Onlayn kalkulyator — oddiy, qavslar va foizlar bilan",
      description: "Oddiy onlayn kalkulyator: qo'shish, ayirish, ko'paytirish, bo'lish, qavslar va telefondagidek foizlar. Klaviaturadan ishlaydi, tarixni saqlaydi.",
    },
  }),
  'utility-tariffs': () => ({
    ru: {
      title: `Тарифы ЖКХ ${YEAR} в Узбекистане: свет, газ, вода, отопление`,
      description: `Свет ${n(elecMin)}–${n(elecMax)} сум/кВт·ч, газ ${n(gasBase)} сум/м³, вода от ${n(waterMin)} до ${n(waterMax)} сум/м³ по регионам, отопление ${fmtDecimal(HEATING_RATE_PER_M2_DAY)} сум/м². Все тарифы для населения с НДС.`,
    },
    uz: {
      title: `Kommunal tariflar ${YEAR}: elektr, gaz, suv, isitish narxi`,
      description: `Elektr ${n(elecMin)}–${n(elecMax)} so'm/kVt·s, gaz ${n(gasBase)} so'm/m³, suv hududlar bo'yicha ${n(waterMin)}–${n(waterMax)} so'm/m³, isitish ${fmtDecimal(HEATING_RATE_PER_M2_DAY)} so'm/m². Aholi uchun barcha tariflar QQS bilan.`,
    },
  }),
  ovulation: () => ({
    ru: {
      title: 'Калькулятор овуляции — дни для зачатия и пол ребёнка',
      description: 'День овуляции и благоприятные дни для зачатия на три цикла вперёд, предполагаемая дата родов и сроки, когда можно узнать пол ребёнка.',
    },
    uz: {
      title: "Ovulyatsiya kalkulyatori — homilador bo'lish kunlari",
      description: "Uch sikl oldinga ovulyatsiya kuni va homilador bo'lish uchun qulay kunlar, taxminiy tug'ruq sanasi va bola jinsini qachon bilish mumkinligi.",
    },
  }),
}


/** Сниппет для выдачи или null — тогда страница берёт название и описание из calculators.ts. */
export function getSeoMeta(slug: string, locale: string): SeoMeta | null {
  const build = SEO[slug]
  if (!build) return null
  const meta = build()
  return locale === 'uz' ? meta.uz : meta.ru
}
