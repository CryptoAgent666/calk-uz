/**
 * Real-world example scenarios that go beyond a generic formula.
 * Adds unique editorial value vs. competitor sites — concrete numbers,
 * personas grounded in Uzbek labour and tax realities.
 *
 * Used to render a "Practical examples" section under the calculator UI for
 * priority-1 calculators.
 */

export interface CaseStudy {
  /** Persona / scenario title */
  titleRu: string
  titleUz: string
  /** Short context line shown under the title */
  contextRu: string
  contextUz: string
  /** Step-by-step calculation, ready for display as a definition list */
  stepsRu: { label: string; value: string }[]
  stepsUz: { label: string; value: string }[]
  /** Bottom-line takeaway / interpretation */
  conclusionRu: string
  conclusionUz: string
}

export interface CalculatorCaseStudies {
  slug: string
  /** Which year the cases were calibrated for — used in the "Updated for {year}" label */
  calibratedFor: string
  cases: CaseStudy[]
}

const CASE_STUDIES: CalculatorCaseStudies[] = [
  {
    slug: 'income-tax',
    calibratedFor: '2026',
    cases: [
      {
        titleRu: 'Айбек, разработчик в IT Park (Ташкент)',
        titleUz: 'Ayebek, IT Parkda dasturchi (Toshkent)',
        contextRu: 'Резидент IT Park, оклад 25 000 000 сум/мес, 2026 год',
        contextUz: "IT Park rezidenti, ish haqi oyiga 25 000 000 so'm, 2026-yil",
        stepsRu: [
          { label: 'Начисленная зарплата', value: '25 000 000 сум' },
          { label: 'НДФЛ (ставка IT Park 7,5%)', value: '1 875 000 сум' },
          { label: 'из них ИНПС (0,1%) — на счёт работника', value: '25 000 сум' },
          { label: 'На руки', value: '23 125 000 сум' },
          { label: 'Экономия vs обычная ставка 12%', value: '1 125 000 сум/мес' },
        ],
        stepsUz: [
          { label: "Hisoblangan ish haqi", value: "25 000 000 so'm" },
          { label: "JShShS (IT Park stavkasi 7,5%)", value: "1 875 000 so'm" },
          { label: "shundan IJPH (0,1%) — xodim hisobiga", value: "25 000 so'm" },
          { label: "Qo'lga", value: "23 125 000 so'm" },
          { label: "Oddiy 12% stavka bilan farq", value: "1 125 000 so'm/oy" },
        ],
        conclusionRu:
          'За год экономия на льготной ставке IT Park составит 13,5 млн сум. Это эквивалент 14-й зарплаты у обычного работодателя.',
        conclusionUz:
          "Yiliga IT Park imtiyozli stavkasi tufayli tejamkorlik 13,5 mln so'mni tashkil etadi. Bu oddiy ish beruvchidagi 14-oylik ish haqiga teng.",
      },
      {
        titleRu: 'Зарифа, бухгалтер в ООО (Самарканд)',
        titleUz: 'Zarifa, MChJ buxgalteri (Samarqand)',
        contextRu: 'Не резидент IT Park, оклад 7 000 000 сум, 2 ребёнка',
        contextUz: "IT Park rezidenti emas, ish haqi 7 000 000 so'm, 2 ta bola",
        stepsRu: [
          { label: 'Начисленная зарплата', value: '7 000 000 сум' },
          { label: 'НДФЛ 12%', value: '840 000 сум' },
          { label: 'из них ИНПС 0,1% — на счёт работника', value: '7 000 сум' },
          { label: 'На руки', value: '6 160 000 сум' },
          { label: 'Соцналог (платит работодатель, 12%)', value: '840 000 сум' },
        ],
        stepsUz: [
          { label: "Hisoblangan ish haqi", value: "7 000 000 so'm" },
          { label: "JShShS 12%", value: "840 000 so'm" },
          { label: "shundan IJPH 0,1% — xodim hisobiga", value: "7 000 so'm" },
          { label: "Qo'lga", value: "6 160 000 so'm" },
          { label: "Ijtimoiy soliq (ish beruvchi to'laydi, 12%)", value: "840 000 so'm" },
        ],
        conclusionRu:
          'Эффективная нагрузка на работодателя — 7 840 000 сум. Сотрудник может получить льготу по НДФЛ на оплату обучения детей в вузах Узбекистана — без ограничения по сумме (п. 16 ст. 378 НК), подав декларацию через my.soliq.uz.',
        conclusionUz:
          "Ish beruvchining samarali yuklamasi 7 840 000 so'm. Xodim my.soliq.uz orqali deklaratsiya topshirib, bolalarning O'zbekiston oliy ta'lim muassasalaridagi o'qishi uchun JShShS imtiyozini olishi mumkin — summa cheklovisiz (SK 378-moddasi 16-bandi).",
      },
      {
        titleRu: 'Дилшод, фрилансер из Германии',
        titleUz: 'Dilshod, Germaniyadagi frilanser',
        contextRu: 'Нерезидент РУз, разовый доход 15 000 USD от узбекского заказчика',
        contextUz: "O'zbekiston norezidenti, o'zbek mijozdan 15 000 USD bir martalik daromad",
        stepsRu: [
          { label: 'Доход (по курсу ЦБ 11 801, 28.08.2026)', value: '177 018 450 сум' },
          { label: 'НДФЛ для нерезидента 12%', value: '21 242 214 сум' },
          { label: 'К получению', value: '155 776 236 сум' },
        ],
        stepsUz: [
          { label: "Daromad (MB kursi 11 801, 28.08.2026)", value: "177 018 450 so'm" },
          { label: "Norezident JShShS 12%", value: "21 242 214 so'm" },
          { label: "Olinadigan summa", value: "155 776 236 so'm" },
        ],
        conclusionRu:
          'Ставка НДФЛ по доходам из источников в Узбекистане для нерезидентов такая же, как для резидентов — 12%, поэтому налоговый статус на этот доход не влияет.',
        conclusionUz:
          "O'zbekistondagi manbalardan olingan daromadlar bo'yicha JShShS stavkasi norezidentlar uchun ham rezidentlardagi kabi — 12%, shuning uchun soliq maqomi bu daromadga ta'sir qilmaydi.",
      },
    ],
  },
  {
    slug: 'vat',
    calibratedFor: '2026',
    cases: [
      {
        titleRu: 'Розничная цена с НДС → цена без НДС',
        titleUz: 'Chakana QQS bilan narx → QQSsiz narx',
        contextRu: 'Партия товара 1 200 000 сум с НДС 12%, нужно посчитать «чистую» цену',
        contextUz: "1 200 000 so'm QQS 12% bilan tovar partiyasi, «toza» narxni hisoblash kerak",
        stepsRu: [
          { label: 'Цена с НДС', value: '1 200 000 сум' },
          { label: 'Сумма НДС (12 / 112)', value: '128 571 сум' },
          { label: 'Цена без НДС', value: '1 071 429 сум' },
          { label: 'Эффективная доля НДС', value: '10,71%' },
        ],
        stepsUz: [
          { label: "QQS bilan narx", value: "1 200 000 so'm" },
          { label: "QQS summasi (12 / 112)", value: "128 571 so'm" },
          { label: "QQSsiz narx", value: "1 071 429 so'm" },
          { label: "QQSning samarali ulushi", value: "10,71%" },
        ],
        conclusionRu:
          'Помните: при ставке 12% НДС не равен «12% от цены с НДС». Доля НДС в финальной цене — 10,71%.',
        conclusionUz:
          "Eslatma: 12% stavkada QQS «QQS bilan narxning 12%» ga teng emas. Yakuniy narxdagi QQS ulushi 10,71%.",
      },
      {
        titleRu: 'Импортёр электроники: расчёт зачёта',
        titleUz: 'Elektronika importyori: hisobga olish',
        contextRu: 'Закуплено товара на 500 млн (НДС включён). Реализовано на 800 млн (НДС включён).',
        contextUz: "500 mln (QQS kiritilgan) ga tovar sotib olindi. 800 mln (QQS kiritilgan) ga sotildi.",
        stepsRu: [
          { label: 'Входящий НДС (500 × 12 / 112)', value: '53 571 429 сум' },
          { label: 'Исходящий НДС (800 × 12 / 112)', value: '85 714 286 сум' },
          { label: 'НДС к уплате', value: '32 142 857 сум' },
          { label: 'Срок уплаты (налоговый период — месяц)', value: 'до 20-го числа след. месяца' },
        ],
        stepsUz: [
          { label: "Kirish QQS (500 × 12 / 112)", value: "53 571 429 so'm" },
          { label: "Chiqish QQS (800 × 12 / 112)", value: "85 714 286 so'm" },
          { label: "To'lanadigan QQS", value: "32 142 857 so'm" },
          { label: "To'lash muddati (soliq davri — oy)", value: "keyingi oy 20-sanasigacha" },
        ],
        conclusionRu:
          'Без электронных счетов-фактур (faktura.soliq.uz) зачёт входящего НДС не предоставляется. Проверяйте статус контрагента в реестре.',
        conclusionUz:
          "Elektron hisob-fakturasiz (faktura.soliq.uz) kirish QQS hisobga olinmaydi. Kontragent statusini reestrda tekshiring.",
      },
    ],
  },
  {
    slug: 'salary',
    calibratedFor: '2026',
    cases: [
      {
        titleRu: 'Считаем «грязную» зарплату из «чистой»',
        titleUz: '«Brutto» ni «netto» dan hisoblash',
        contextRu: 'Сотрудник договорился на 10 000 000 сум на руки. Что должна указать бухгалтерия?',
        contextUz: "Xodim qo'lga 10 000 000 so'm ga kelishdi. Buxgalteriya nimani ko'rsatishi kerak?",
        stepsRu: [
          { label: 'Чистая зарплата (на руки)', value: '10 000 000 сум' },
          { label: 'Делитель (1 − 0,12)', value: '0,88' },
          { label: 'Начисленная зарплата', value: '11 363 636 сум' },
          { label: 'НДФЛ 12%', value: '1 363 636 сум' },
          { label: 'из них ИНПС 0,1% — на счёт работника', value: '11 364 сум' },
          { label: 'Соцналог (12%, оплачивает работодатель)', value: '1 363 636 сум' },
          { label: 'Полная стоимость для работодателя', value: '12 727 273 сум' },
        ],
        stepsUz: [
          { label: "Sof ish haqi (qo'lga)", value: "10 000 000 so'm" },
          { label: "Bo'luvchi (1 − 0,12)", value: "0,88" },
          { label: "Hisoblangan ish haqi", value: "11 363 636 so'm" },
          { label: "JShShS 12%", value: "1 363 636 so'm" },
          { label: "shundan IJPH 0,1% — xodim hisobiga", value: "11 364 so'm" },
          { label: "Ijtimoiy soliq (12%, ish beruvchi)", value: "1 363 636 so'm" },
          { label: "Ish beruvchining to'liq xarajati", value: "12 727 273 so'm" },
        ],
        conclusionRu:
          'Работодатель тратит 12,7 млн, чтобы сотрудник получил 10 млн на руки. «Накладные» — 27,3% от чистой зарплаты.',
        conclusionUz:
          "Xodim qo'lga 10 mln olishi uchun ish beruvchi 12,7 mln sarflaydi. «Qo'shimcha» — sof ish haqining 27,3%.",
      },
    ],
  },
  {
    slug: 'mortgage',
    calibratedFor: '2026',
    cases: [
      {
        titleRu: 'Ипотека от Узпромстройбанка, новостройка',
        titleUz: 'O\'zsanoatqurilishbank ipotekasi, yangi qurilish',
        contextRu: 'Стоимость 1,5 млрд сум, 25% первый взнос, 20 лет, ставка 19% годовых',
        contextUz: "Narxi 1,5 mlrd so'm, 25% boshlang'ich, 20 yil, yillik 19% stavka",
        stepsRu: [
          { label: 'Стоимость квартиры', value: '1 500 000 000 сум' },
          { label: 'Первоначальный взнос (25%)', value: '375 000 000 сум' },
          { label: 'Сумма кредита', value: '1 125 000 000 сум' },
          { label: 'Ежемесячный платёж (аннуитет)', value: '~18 230 000 сум' },
          { label: 'Переплата за 20 лет', value: '~3 251 000 000 сум' },
          { label: 'Переплата к сумме кредита', value: '~289%' },
        ],
        stepsUz: [
          { label: "Kvartira narxi", value: "1 500 000 000 so'm" },
          { label: "Boshlang'ich to'lov (25%)", value: "375 000 000 so'm" },
          { label: "Kredit summasi", value: "1 125 000 000 so'm" },
          { label: "Oylik to'lov (annuitet)", value: "~18 230 000 so'm" },
          { label: "20 yillik ortiqcha to'lov", value: "~3 251 000 000 so'm" },
          { label: "Kredit summasiga ortiqcha to'lov", value: "~289%" },
        ],
        conclusionRu:
          'Льготные госпрограммы меняются: проверьте в банке, подходите ли вы под условия, и пересчитайте платёж по их ставке.',
        conclusionUz:
          "Imtiyozli davlat dasturlari o'zgarib turadi: shartlarga mosligingizni bankdan tekshiring va to'lovni ularning stavkasi bo'yicha qayta hisoblang.",
      },
    ],
  },
  {
    slug: 'credit',
    calibratedFor: '2026',
    cases: [
      {
        titleRu: 'Потребительский кредит на ремонт',
        titleUz: "Ta'mirlash uchun iste'mol krediti",
        contextRu: '50 000 000 сум, 24 месяца, ставка 26% годовых, аннуитет',
        contextUz: "50 000 000 so'm, 24 oy, yillik 26%, annuitet",
        stepsRu: [
          { label: 'Сумма кредита', value: '50 000 000 сум' },
          { label: 'Срок', value: '24 месяца' },
          { label: 'Ставка', value: '26% годовых' },
          { label: 'Ежемесячный платёж', value: '~2 694 000 сум' },
          { label: 'Общая выплата', value: '~64 650 000 сум' },
          { label: 'Переплата', value: '~14 650 000 сум' },
        ],
        stepsUz: [
          { label: "Kredit summasi", value: "50 000 000 so'm" },
          { label: "Muddat", value: "24 oy" },
          { label: "Stavka", value: "yillik 26%" },
          { label: "Oylik to'lov", value: "~2 694 000 so'm" },
          { label: "Umumiy to'lov", value: "~64 650 000 so'm" },
          { label: "Ortiqcha to'lov", value: "~14 650 000 so'm" },
        ],
        conclusionRu:
          'При досрочном погашении через 12 месяцев (выплата основного долга ~22 млн) экономия на процентах составит ~4,1 млн сум.',
        conclusionUz:
          "12 oydan keyin muddatidan oldin to'lashda (asosiy qarz ~22 mln) foizlardagi tejamkorlik ~4,1 mln so'm bo'ladi.",
      },
    ],
  },
  {
    slug: 'auto-credit',
    calibratedFor: '2026',
    cases: [
      {
        titleRu: 'Chevrolet Cobalt в кредит',
        titleUz: 'Chevrolet Cobalt kreditga',
        contextRu: '160 000 000 сум, 30% первый взнос, 5 лет, ставка 24% годовых',
        contextUz: "160 000 000 so'm, 30% boshlang'ich, 5 yil, yillik 24%",
        stepsRu: [
          { label: 'Стоимость авто', value: '160 000 000 сум' },
          { label: 'Первый взнос (30%)', value: '48 000 000 сум' },
          { label: 'Сумма кредита', value: '112 000 000 сум' },
          { label: 'Ежемесячный платёж', value: '~3 224 000 сум' },
          { label: 'Переплата', value: '~81 440 000 сум' },
          { label: 'ОСАГО за 5 лет (Ташкент, без ограничения водителей)', value: '~1 920 000 сум' },
        ],
        stepsUz: [
          { label: "Avto narxi", value: "160 000 000 so'm" },
          { label: "Boshlang'ich to'lov (30%)", value: "48 000 000 so'm" },
          { label: "Kredit summasi", value: "112 000 000 so'm" },
          { label: "Oylik to'lov", value: "~3 224 000 so'm" },
          { label: "Ortiqcha to'lov", value: "~81 440 000 so'm" },
          { label: "5 yillik OSAGO (Toshkent, haydovchilar cheklovisiz)", value: "~1 920 000 so'm" },
        ],
        conclusionRu:
          'Закладывайте в бюджет не только платёж, но и ОСАГО с техобслуживанием. Ежегодного транспортного налога в Узбекистане нет — при покупке платятся разовые госпошлины за постановку на учёт. Полная стоимость владения — на 6-8% выше платежа по кредиту.',
        conclusionUz:
          "Byudjetga faqat to'lovni emas, OSAGO va texnik ko'rikni ham kiriting. Egalik qiymati kredit to'lovidan 6-8% yuqori.",
      },
    ],
  },
  {
    slug: 'deposit',
    calibratedFor: '2026',
    cases: [
      {
        titleRu: 'Срочный вклад с капитализацией',
        titleUz: 'Kapitalizatsiya bilan muddatli omonat',
        contextRu: '50 000 000 сум, 12 месяцев, 22% годовых, ежемесячная капитализация',
        contextUz: "50 000 000 so'm, 12 oy, yillik 22%, oylik kapitalizatsiya",
        stepsRu: [
          { label: 'Сумма вклада', value: '50 000 000 сум' },
          { label: 'Эффективная ставка', value: '~24,36% годовых' },
          { label: 'Сумма к возврату', value: '~62 178 000 сум' },
          { label: 'Доход за год', value: '~12 178 000 сум' },
        ],
        stepsUz: [
          { label: "Omonat summasi", value: "50 000 000 so'm" },
          { label: "Samarali stavka", value: "yillik ~24,36%" },
          { label: "Qaytariladigan summa", value: "~62 178 000 so'm" },
          { label: "Yillik daromad", value: "~12 178 000 so'm" },
        ],
        conclusionRu:
          'При той же ставке без капитализации доход составил бы 11 000 000 сум — капитализация даёт +1,18 млн.',
        conclusionUz:
          "Xuddi shu stavkada kapitalizatsiyasiz daromad 11 000 000 so'm bo'lardi — kapitalizatsiya +1,18 mln beradi.",
      },
    ],
  },
  {
    slug: 'currency-converter',
    calibratedFor: '2026',
    cases: [
      {
        titleRu: 'Перевод 5 000 USD в сум',
        titleUz: '5 000 USD ni so\'mga o\'tkazish',
        contextRu: 'Курс ЦБ vs курс банковского обмена (спред ~50 сум)',
        contextUz: "MB kursi vs bank ayirboshlash kursi (spread ~50 so'm)",
        stepsRu: [
          { label: 'Сумма USD', value: '5 000 USD' },
          { label: 'Курс ЦБ (28.08.2026)', value: '11 801 сум' },
          { label: 'По курсу ЦБ', value: '~59 006 000 сум' },
          { label: 'По курсу банка (продажа)', value: '~58 756 000 сум' },
          { label: 'Потеря на спреде', value: '~250 000 сум' },
        ],
        stepsUz: [
          { label: "USD summasi", value: "5 000 USD" },
          { label: "MB kursi (28.08.2026)", value: "11 801 so'm" },
          { label: "MB kursi bo'yicha", value: "~59 006 000 so'm" },
          { label: "Bank kursi bo'yicha (sotish)", value: "~58 756 000 so'm" },
          { label: "Spreddan yo'qotish", value: "~250 000 so'm" },
        ],
        conclusionRu:
          'Калькулятор использует свежий курс ЦБ (cbu.uz). Реальный курс в кассе банка отличается на 30-80 сум — закладывайте этот спред в крупные сделки.',
        conclusionUz:
          "Kalkulyator MB ning so'nggi kursini ishlatadi (cbu.uz). Bank kassasidagi haqiqiy kurs 30-80 so'mga farq qiladi — yirik bitimlarda bu spreadni hisobga oling.",
      },
    ],
  },
  {
    slug: 'customs',
    calibratedFor: '2026',
    cases: [
      {
        titleRu: 'Растаможка iPhone 17 из ОАЭ',
        titleUz: 'BAA dan iPhone 17 ni rasmiylashtirish',
        contextRu: 'Стоимость в ОАЭ 1 200 USD, прилёт самолётом после 5 дней за рубежом, для личного пользования',
        contextUz: "BAAdagi narxi 1 200 USD, chet elda 5 kun bo'lgach samolyotda qaytish, shaxsiy foydalanish uchun",
        stepsRu: [
          { label: 'Стоимость (курс ЦБ 11 801,23, 28.08.2026)', value: '14 161 476 сум' },
          { label: 'Беспошлинная норма при въезде самолётом (1 000 USD)', value: '11 801 230 сум' },
          { label: 'Сумма сверх нормы (200 USD)', value: '2 360 246 сум' },
          { label: 'Единый таможенный платёж: 30% от превышения, не менее $3 за 1 кг (60 USD)', value: '708 074 сум' },
          { label: 'Итого с платежом', value: '14 869 550 сум' },
        ],
        stepsUz: [
          { label: "Narxi (MB kursi 11 801,23, 28.08.2026)", value: "14 161 476 so'm" },
          { label: "Samolyotda kirishda bojsiz norma (1 000 USD)", value: "11 801 230 so'm" },
          { label: "Normadan ortiq summa (200 USD)", value: "2 360 246 so'm" },
          { label: "Yagona bojxona to'lovi: ortig'idan 30%, 1 kg uchun kamida $3 (60 USD)", value: "708 074 so'm" },
          { label: "To'lov bilan jami", value: "14 869 550 so'm" },
        ],
        conclusionRu:
          'Единый таможенный платёж заменяет пошлину, НДС и акциз. Норма 1 000 USD действует при въезде самолётом, если вы пробыли за рубежом не менее 3 календарных дней; при более короткой поездке платёж берётся со всей стоимости — 360 USD (~4 248 000 сум). С 1 января 2027 года ставка снижается до 20% (не менее $2 за 1 кг), и за этот же телефон придётся заплатить 40 USD.',
        conclusionUz:
          "Yagona bojxona to'lovi boj, QQS va aksiz o'rniga olinadi. 1 000 USD norma samolyotda kirishda, agar chet elda kamida 3 kalendar kun bo'lgan bo'lsangiz, amal qiladi; safar qisqaroq bo'lsa, to'lov butun qiymatdan olinadi — 360 USD (~4 248 000 so'm). 2027-yil 1-yanvardan stavka 20% gacha (1 kg uchun kamida $2) tushiriladi va xuddi shu telefon uchun 40 USD to'lanadi.",
      },
    ],
  },
  {
    slug: 'utilities-total',
    calibratedFor: '2026',
    cases: [
      {
        titleRu: 'Стандартная семья из 4 человек, Ташкент, зимний месяц',
        titleUz: 'Standart 4 kishilik oila, Toshkent, qish oyi',
        contextRu: '70 м², газовое отопление, дом с централизованными электроплитами',
        contextUz: "70 m², gazli isitish, markazlashgan elektr plitali uy",
        stepsRu: [
          { label: 'Электроэнергия (~280 кВт·ч, льготный тариф)', value: '~101 000 сум' },
          { label: 'Газ (~210 м³, зимний тариф)', value: '~231 000 сум' },
          { label: 'Холодная вода (~9 м³ × 4)', value: '~137 000 сум' },
          { label: 'Горячая вода (~3 м³ × 4, тариф с 15.12.2026)', value: '~139 000 сум' },
          { label: 'Вывоз мусора (4 чел.)', value: '~33 600 сум' },
          { label: 'Итого за месяц', value: '~640 000 сум' },
        ],
        stepsUz: [
          { label: "Elektr (~280 kVt·s, imtiyozli tarif)", value: "~101 000 so'm" },
          { label: "Gaz (~210 m³, qishki tarif)", value: "~231 000 so'm" },
          { label: "Sovuq suv (~9 m³ × 4)", value: "~137 000 so'm" },
          { label: "Issiq suv (~3 m³ × 4, 15.12.2026 dan tarif)", value: "~139 000 so'm" },
          { label: "Chiqindi olib chiqish (4 kishi)", value: "~33 600 so'm" },
          { label: "Bir oyga jami", value: "~640 000 so'm" },
        ],
        conclusionRu:
          'В летние месяцы платёж снижается на 35-40% за счёт газа и горячей воды. Запасайте бюджет на пиковые январь-февраль.',
        conclusionUz:
          "Yoz oylarida to'lov gaz va issiq suv hisobiga 35-40% kamayadi. Eng yuqori yanvar-fevral uchun byudjetni rejalashtiring.",
      },
    ],
  },
  {
    slug: 'brv',
    calibratedFor: '2026',
    cases: [
      {
        titleRu: 'Расчёт лимитов в БРВ и МРОТ',
        titleUz: 'BHK va MIH dagi limitlarni hisoblash',
        contextRu: 'БРВ с 1 сентября 2026 = 440 000 сум, МРОТ = 1 360 000 сум',
        contextUz: "2026-yil 1-sentabridan BHK = 440 000 so'm, MIH = 1 360 000 so'm",
        stepsRu: [
          { label: 'Госпошлина за регистрацию брака (0,2 БРВ)', value: '88 000 сум' },
          { label: 'Льгота по НДФЛ на погашение ипотеки (80 МРОТ)', value: '108 800 000 сум' },
          { label: 'Освобождение от НДФЛ матпомощи (4,22 МРОТ)', value: '5 739 200 сум' },
          { label: 'Порог обязательной регистрации НДС (12 000 БРВ)', value: '5 280 000 000 сум' },
        ],
        stepsUz: [
          { label: "Nikohni ro'yxatdan o'tkazish boji (0,2 BHK)", value: "88 000 so'm" },
          { label: "Ipotekani to'lashga JShShS imtiyozi (80 MIH)", value: "108 800 000 so'm" },
          { label: "Moddiy yordam JShShSdan ozod (4,22 MIH)", value: "5 739 200 so'm" },
          { label: "QQS majburiy ro'yxatga olish chegarasi (12 000 BHK)", value: "5 280 000 000 so'm" },
        ],
        conclusionRu:
          'БРВ пересматривается ежегодно, и привязанные к ней лимиты растут вместе с ней. Но база у лимитов разная: пошлины, штрафы и налоговые пороги считаются в БРВ, а льготы по НДФЛ — в МРОТ. Спутать их — значит ошибиться втрое.',
        conclusionUz:
          "BHK har yili qayta ko'rib chiqiladi va unga bog'langan limitlar u bilan birga o'sadi. Lekin limitlarning asosi har xil: bojlar, jarimalar va soliq chegaralari BHK da, JShShS imtiyozlari esa MIH da hisoblanadi. Ularni chalkashtirish — uch barobar xato qilish demakdir.",
      },
    ],
  },
  {
    slug: 'osago',
    calibratedFor: '2026',
    cases: [
      {
        titleRu: 'ОСАГО в Ташкенте после одного ДТП по вине',
        titleUz: "Toshkentda aybdor bir hodisadan keyingi OSAGO",
        contextRu: 'Легковой автомобиль, ограниченный круг водителей, одно ДТП по вине за прошлый период',
        contextUz: "Yengil avtomobil, cheklangan haydovchilar doirasi, o'tgan davrda aybdor bitta hodisa",
        stepsRu: [
          { label: 'Базовый тариф (Ташкент, ограниченный круг)', value: '192 000 сум' },
          { label: 'Коэффициент истории (1 ДТП по вине)', value: '×1,3' },
          { label: 'Итоговая премия', value: '249 600 сум' },
        ],
        stepsUz: [
          { label: "Bazaviy tarif (Toshkent, cheklangan doira)", value: "192 000 so'm" },
          { label: "Tarix koeffitsiyenti (aybdor 1 hodisa)", value: "×1,3" },
          { label: "Yakuniy mukofot", value: "249 600 so'm" },
        ],
        conclusionRu:
          'В тарифе 2026 года скидки за безаварийность нет: чистая история — это базовый тариф без надбавки. Зато каждое ДТП по вине дорого стоит — два поднимают премию вдвое, три и больше втрое.',
        conclusionUz:
          "2026 tarifida baxtsiz hodisasizlik uchun chegirma yo'q: toza tarix — bu ustamasiz bazaviy tarif. Aybdor hodisa esa qimmatga tushadi: ikkitasi mukofotni ikki barobar, uch va undan ortig'i uch barobar oshiradi.",
      },
    ],
  },
]

export function getCaseStudies(slug: string): CalculatorCaseStudies | null {
  return CASE_STUDIES.find((c) => c.slug === slug) ?? null
}

export const CASE_STUDY_SLUGS = CASE_STUDIES.map((c) => c.slug)
