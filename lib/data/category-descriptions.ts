import type { CategoryId } from '@/lib/types/calculator'

export interface CategoryDescription {
  titleRu: string
  titleUz: string
  descriptionRu: string
  descriptionUz: string
  seoTitleRu: string
  seoTitleUz: string
  seoDescriptionRu: string
  seoDescriptionUz: string
}

export const CATEGORY_DESCRIPTIONS: Record<CategoryId, CategoryDescription> = {
  tax: {
    titleRu: 'Налоговые калькуляторы',
    titleUz: 'Soliq kalkulyatorlari',
    descriptionRu:
      'Рассчитайте все виды налогов в Узбекистане: НДФЛ, НДС, налог на имущество, земельный и госпошлины за постановку на учёт, налог на прибыль и налог с оборота. Наши калькуляторы основаны на актуальных ставках Налогового кодекса Республики Узбекистан и ежегодно обновляются в соответствии с постановлениями Президента и Кабинета Министров. Вы можете быстро определить сумму налога, проверить порог НДС, рассчитать пени за просрочку или узнать налоговую нагрузку для ИП и самозанятых. Все расчёты бесплатны и не требуют регистрации.',
    descriptionUz:
      "O'zbekistondagi barcha turdagi soliqlarni hisoblang: JShShS, QQS, mol-mulk solig'i, yer solig'i va avtomobilni hisobga qo'yish bojlari, foyda solig'i va aylanma solig'i. Bizning kalkulyatorlarimiz O'zbekiston Respublikasi Soliq kodeksining dolzarb stavkalariga asoslangan va Prezident hamda Vazirlar Mahkamasi qarorlariga muvofiq har yili yangilanadi. Soliq summasini tez aniqlash, QQS chegarasini tekshirish, kechikish uchun peniya hisoblash yoki YaTT va o'z-o'zini band qilganlar uchun soliq yukini bilish mumkin. Barcha hisob-kitoblar bepul va ro'yxatdan o'tishni talab qilmaydi.",
    seoTitleRu: 'Налоговые калькуляторы Узбекистана — НДФЛ, НДС, налог на прибыль',
    seoTitleUz: "O'zbekiston soliq kalkulyatorlari — JShShS, QQS, foyda solig'i",
    seoDescriptionRu: 'Бесплатные онлайн калькуляторы налогов Узбекистана: НДФЛ 12%, НДС, налог на имущество, земельный и госпошлины за постановку авто на учёт. Актуальные ставки 2026.',
    seoDescriptionUz: "O'zbekiston soliqlari uchun bepul onlayn kalkulyatorlar: JShShS 12%, QQS, mol-mulk solig'i, yer solig'i va avtomobilni hisobga qo'yish bojlari. 2026-yil dolzarb stavkalari.",
  },
  salary: {
    titleRu: 'Калькуляторы зарплаты',
    titleUz: 'Ish haqi kalkulyatorlari',
    descriptionRu:
      'Рассчитайте чистую зарплату, отпускные, больничные, декретные выплаты, компенсацию при увольнении и алименты по нормам Трудового кодекса Узбекистана. Калькулятор зарплаты учитывает НДФЛ 12%, пенсионные отчисления ИНПС и все обязательные удержания. Узнайте точную сумму к выплате на руки, рассчитайте стоимость сотрудника для работодателя или определите размер пенсии. Все формулы соответствуют действующему законодательству и регулярно обновляются.',
    descriptionUz:
      "O'zbekiston Mehnat kodeksi normalariga muvofiq sof ish haqini, tatil pulini, kasallik varaqasini, tug'ruq ta'tilini, ishdan bo'shatish kompensatsiyasini va nafaqani hisoblang. Ish haqi kalkulyatori JShShS 12%, INPS pensiya ajratmalari va barcha majburiy ushlanmalarni hisobga oladi. Qo'lga tegadigan aniq summani bilib oling, ish beruvchi uchun xodim narxini hisoblang yoki pensiya miqdorini aniqlang. Barcha formulalar amaldagi qonunchilikka mos va muntazam yangilanadi.",
    seoTitleRu: 'Калькулятор зарплаты Узбекистана, отпускных и больничных',
    seoTitleUz: "Ish haqi kalkulyatori: qo'lga, tatil puli, kasallik varaqasi",
    seoDescriptionRu: 'Рассчитайте зарплату на руки в Узбекистане с учётом НДФЛ и ИНПС. Калькуляторы отпускных, больничных, декретных, пенсии.',
    seoDescriptionUz: "JShShS va INPS hisobiga O'zbekistonda qo'lga tegadigan ish haqini hisoblang. Tatil puli, kasallik varaqasi, tug'ruq ta'tili, pensiya kalkulyatorlari.",
  },
  credit: {
    titleRu: 'Кредитные калькуляторы',
    titleUz: 'Kredit kalkulyatorlari',
    descriptionRu:
      'Рассчитайте ежемесячный платёж по кредиту, ипотеке или автокредиту в банках Узбекистана. Сравните аннуитетный и дифференцированный графики погашения, оцените переплату и определите выгоду досрочного погашения или рефинансирования. Наши калькуляторы поддерживают расчёт рассрочки и помогут выбрать оптимальные условия кредитования среди предложений узбекских банков.',
    descriptionUz:
      "O'zbekiston banklarida kredit, ipoteka yoki avtokredit bo'yicha oylik to'lovni hisoblang. Annuitet va differensial to'lov jadvallarini solishtiring, ortiqcha to'lovni baholang va muddatidan oldin to'lash yoki qayta moliyalashtirishning foydaliligini aniqlang. Bizning kalkulyatorlarimiz bo'lib to'lash hisobini qo'llab-quvvatlaydi va o'zbek banklari takliflari orasida optimal kreditlash shartlarini tanlashga yordam beradi.",
    seoTitleRu: 'Кредитный калькулятор, ипотека, автокредит и рассрочка',
    seoTitleUz: "Kredit kalkulyatori: ipoteka, avtokredit, bo'lib to'lash",
    seoDescriptionRu: 'Рассчитайте кредит, ипотеку, автокредит онлайн. Аннуитетный и дифференцированный графики, досрочное погашение, рефинансирование.',
    seoDescriptionUz: "Kredit, ipoteka, avtokreditni onlayn hisoblang. Annuitet va differensial jadvallar, muddatidan oldin to'lash, qayta moliyalashtirish.",
  },
  deposit: {
    titleRu: 'Калькуляторы вкладов',
    titleUz: 'Depozit kalkulyatorlari',
    descriptionRu:
      'Рассчитайте доходность банковского вклада в Узбекистане с учётом процентной ставки, капитализации и срока. Сравните вклад с капитализацией и без неё, оцените эффект сложного процента на долгом сроке и выберите выгодный вариант размещения средств.',
    descriptionUz:
      "O'zbekistondagi bank omonati daromadliligini foiz stavkasi, kapitalizatsiya va muddat hisobiga hisoblang. Kapitalizatsiyali va kapitalizatsiyasiz omonatni solishtiring, uzoq muddatda murakkab foiz ta'sirini baholang va mablag'larni joylashtirish uchun foydali variantni tanlang.",
    seoTitleRu: 'Калькуляторы вкладов: депозит и сложный процент',
    seoTitleUz: "Depozit kalkulyatorlari: omonat va murakkab foiz",
    seoDescriptionRu: 'Рассчитайте доход по вкладу в банках Узбекистана: проценты с капитализацией и ежемесячным пополнением, эффективная ставка, сложный процент на долгом сроке.',
    seoDescriptionUz: "O'zbekiston banklaridagi omonat daromadini hisoblang: kapitalizatsiya va oylik to'ldirish bilan foizlar, samarali stavka, uzoq muddatdagi murakkab foiz.",
  },
  currency: {
    titleRu: 'Валютные калькуляторы',
    titleUz: 'Valyuta kalkulyatorlari',
    descriptionRu:
      'Конвертируйте валюту по актуальному курсу Центрального банка Узбекистана и рассчитайте стоимость денежных переводов. Наш конвертер поддерживает все основные мировые валюты и узбекский сум (UZS). Курсы обновляются ежедневно на основе данных ЦБ РУз.',
    descriptionUz:
      "O'zbekiston Markaziy banki dolzarb kursi bo'yicha valyutani konvertatsiya qiling va pul o'tkazmalar narxini hisoblang. Bizning konverterimiz barcha asosiy jahon valyutalari va o'zbek so'mini (UZS) qo'llab-quvvatlaydi. Kurslar O'zRMB ma'lumotlari asosida har kuni yangilanadi.",
    seoTitleRu: 'Конвертер валют по курсу ЦБ Узбекистана и переводы',
    seoTitleUz: "Valyuta konvertori MB kursi bo'yicha va pul o'tkazmalari",
    seoDescriptionRu: 'Конвертер валют по курсу ЦБ Узбекистана: доллар, евро, рубль, тенге и другие валюты в сумы и обратно. Расчёт комиссии за денежные переводы.',
    seoDescriptionUz: "O'zbekiston MB kursi bo'yicha valyuta konvertori: dollar, yevro, rubl, tenge va boshqa valyutalarni so'mga va aksincha. Pul o'tkazmalari komissiyasini hisoblash.",
  },
  auto: {
    titleRu: 'Автомобильные калькуляторы',
    titleUz: 'Avtomobil kalkulyatorlari',
    descriptionRu:
      'Рассчитайте стоимость растаможки автомобиля, ОСАГО, госпошлины при постановке на учёт, расход топлива и стоимость поездки в Узбекистане. Калькулятор растаможки учитывает акцизы, таможенные пошлины и НДС для новых и подержанных автомобилей. Также доступен расчёт автолизинга и автокредита от узбекских банков.',
    descriptionUz:
      "O'zbekistonda avtomobil rastamozhkasi narxini, OSAGO, hisobga qo'yish davlat bojlarini, yoqilg'i sarfini va sayohat narxini hisoblang. Rastamozhka kalkulyatori yangi va ishlatilgan avtomobillar uchun aktsizlar, bojxona bojlari va QQSni hisobga oladi. Shuningdek, o'zbek banklaridan avto lizing va avtokredit hisobi mavjud.",
    seoTitleRu: 'Автомобильные калькуляторы — растаможка, ОСАГО, расход топлива',
    seoTitleUz: "Avtomobil kalkulyatorlari — rastamozhka, OSAGO, yoqilg'i sarfi",
    seoDescriptionRu: 'Рассчитайте растаможку авто, ОСАГО, госпошлины при постановке на учёт и расход топлива в Узбекистане. Актуальные тарифы и пошлины.',
    seoDescriptionUz: "O'zbekistonda avto rastamozhkasi, OSAGO, hisobga qo'yish davlat boji va yoqilg'i sarfini hisoblang. Dolzarb tariflar va bojlar.",
  },
  utilities: {
    titleRu: 'Калькуляторы коммунальных услуг',
    titleUz: 'Kommunal xizmatlar kalkulyatorlari',
    descriptionRu:
      'Рассчитайте стоимость электроэнергии, газа, воды и отопления в Узбекистане по актуальным тарифам. Калькуляторы учитывают ступенчатые тарифы, сезонные нормы потребления и тарифы воды по регионам. Калькулятор общей коммуналки покажет итоговую сумму ежемесячных платежей за все коммунальные услуги.',
    descriptionUz:
      "O'zbekistonda dolzarb tariflar bo'yicha elektr energiya, gaz, suv va isitish narxini hisoblang. Kalkulyatorlar pog'onali tariflar, mavsumiy iste'mol normalari va viloyatlar bo'yicha suv tariflarini hisobga oladi. Umumiy kommunal kalkulyator barcha kommunal xizmatlar uchun oylik to'lovlarning yakuniy summasini ko'rsatadi.",
    seoTitleRu: 'Коммунальные калькуляторы — электричество, газ, вода, отопление',
    seoTitleUz: "Kommunal kalkulyatorlar — elektr, gaz, suv, isitish",
    seoDescriptionRu: 'Рассчитайте коммунальные платежи в Узбекистане: электричество, газ, вода, отопление и вывоз мусора. Тарифы по регионам, нормы и льгота для домов с электроплитами.',
    seoDescriptionUz: "O'zbekistonda kommunal to'lovlarni hisoblang: elektr, gaz, suv, isitish va chiqindi olib ketish. Viloyatlar bo'yicha tariflar, normalar va elektr plitali uylar uchun imtiyoz.",
  },
  realestate: {
    titleRu: 'Калькуляторы недвижимости',
    titleUz: "Ko'chmas mulk kalkulyatorlari",
    descriptionRu:
      'Оцените стоимость квартиры, сравните аренду и покупку жилья, рассчитайте стоимость ремонта в Узбекистане. Калькуляторы помогут принять обоснованное решение при выборе недвижимости с учётом ипотеки, налогов и коммунальных расходов.',
    descriptionUz:
      "O'zbekistonda kvartira narxini baholang, uy-joy ijarasi va sotib olishni solishtiring, ta'mirlash narxini hisoblang. Kalkulyatorlar ipoteka, soliqlar va kommunal xarajatlarni hisobga olgan holda ko'chmas mulkni tanlashda asosli qaror qabul qilishga yordam beradi.",
    seoTitleRu: 'Калькуляторы недвижимости: квартира, аренда или покупка, ремонт',
    seoTitleUz: "Ko'chmas mulk: kvartira narxi, ijara yoki sotib olish, ta'mir",
    seoDescriptionRu: 'Рассчитайте полную стоимость квартиры в Узбекистане с регистрацией и нотариусом, сравните аренду и покупку жилья, оцените ремонт по площади.',
    seoDescriptionUz: "O'zbekistonda kvartiraning ro'yxatdan o'tkazish va notarius bilan to'liq narxini hisoblang, ijara va sotib olishni solishtiring, ta'mirni maydon bo'yicha baholang.",
  },
  business: {
    titleRu: 'Бизнес-калькуляторы',
    titleUz: 'Biznes kalkulyatorlari',
    descriptionRu:
      'Калькуляторы для предпринимателей Узбекистана: расчёт налогов ИП и ООО, маржинальность, точка безубыточности, возврат инвестиций и стоимость сотрудника. Помогут оценить финансовые показатели бизнеса и выбрать оптимальную форму налогообложения для индивидуальных предпринимателей и юридических лиц.',
    descriptionUz:
      "O'zbekiston tadbirkorlari uchun kalkulyatorlar: YaTT va MChJ soliqlari hisobi, marjinallik, zararsizlik nuqtasi, investitsiya qaytimi va xodim narxi. Biznesning moliyaviy ko'rsatkichlarini baholash va yakka tartibdagi tadbirkorlar hamda yuridik shaxslar uchun optimal soliqqa tortish shaklini tanlashga yordam beradi.",
    seoTitleRu: 'Бизнес-калькуляторы — ИП, ООО, маржа, рентабельность',
    seoTitleUz: "Biznes kalkulyatorlari — YaTT, MChJ, marja, rentabellik",
    seoDescriptionRu: 'Калькуляторы для бизнеса в Узбекистане: налоги ИП и ООО, стоимость сотрудника для работодателя, маржинальность, точка безубыточности и ROI.',
    seoDescriptionUz: "O'zbekistonda biznes uchun kalkulyatorlar: YaTT va MChJ soliqlari, marjinallik, zararsizlik nuqtasi, ROI.",
  },
  health: {
    titleRu: 'Калькуляторы здоровья',
    titleUz: 'Salomatlik kalkulyatorlari',
    descriptionRu:
      'Рассчитайте суточную норму калорий, индекс массы тела (ИМТ), идеальный вес и соотношение БЖУ. Калькулятор беременности поможет определить дату родов и отслеживать сроки. Все расчёты основаны на общепринятых медицинских формулах и адаптированы для жителей Узбекистана.',
    descriptionUz:
      "Kunlik kaloriya me'yorini, tana massa indeksini (TMI), ideal vaznni va OYU nisbatini hisoblang. Homiladorlik kalkulyatori tug'ilish sanasini aniqlash va muddatlarni kuzatishga yordam beradi. Barcha hisob-kitoblar umumqabul qilingan tibbiy formulalarga asoslangan va O'zbekiston aholisi uchun moslashtirilgan.",
    seoTitleRu: 'Калькуляторы здоровья — калории, ИМТ, идеальный вес, БЖУ',
    seoTitleUz: "Salomatlik kalkulyatorlari — kaloriya, TMI, ideal vazn, OYU",
    seoDescriptionRu: 'Рассчитайте калории, ИМТ, идеальный вес и БЖУ онлайн. Калькуляторы беременности и овуляции: срок, дата родов, дни для зачатия.',
    seoDescriptionUz: "Kaloriya, TMI, ideal vazn va OYUni onlayn hisoblang. Homiladorlik va ovulyatsiya kalkulyatorlari: muddat, tug'ruq sanasi, homilador bo'lish kunlari.",
  },
  education: {
    titleRu: 'Образовательные калькуляторы',
    titleUz: "Ta'lim kalkulyatorlari",
    descriptionRu:
      'Рассчитайте стоимость обучения в вузах Узбекистана, ежемесячный платёж по образовательному кредиту и средний балл GPA. Калькуляторы помогут спланировать расходы на образование и оценить условия кредитования для студентов.',
    descriptionUz:
      "O'zbekiston oliy ta'lim muassasalarida o'qish narxini, ta'lim krediti bo'yicha oylik to'lovni va o'rtacha GPA ballni hisoblang. Kalkulyatorlar ta'lim xarajatlarini rejalashtirish va talabalar uchun kreditlash shartlarini baholashga yordam beradi.",
    seoTitleRu: 'Стоимость обучения, GPA и кредит на учёбу — калькуляторы',
    seoTitleUz: "Ta'lim kalkulyatorlari — o'qish narxi, GPA, ta'lim krediti",
    seoDescriptionRu: 'Рассчитайте стоимость обучения в Узбекистане за весь срок, ежемесячный платёж по образовательному кредиту и средний балл GPA.',
    seoDescriptionUz: "O'zbekistonda butun muddat uchun o'qish narxini, ta'lim krediti bo'yicha oylik to'lovni va o'rtacha GPA ballini hisoblang.",
  },
  religion: {
    titleRu: 'Религиозные калькуляторы',
    titleUz: 'Diniy kalkulyatorlar',
    descriptionRu:
      'Рассчитайте закят, фитр-садака, фидия-садака и стоимость курбана по нормам ислама. Калькуляторы учитывают актуальные цены на продовольствие в Узбекистане и помогают точно определить размер обязательных и добровольных пожертвований.',
    descriptionUz:
      "Islom normalari bo'yicha zakot, fitr-sadaqa, fidiya-sadaqa va qurbon narxini hisoblang. Kalkulyatorlar O'zbekistondagi dolzarb oziq-ovqat narxlarini hisobga oladi va majburiy hamda ixtiyoriy xayriya miqdorini aniq aniqlashga yordam beradi.",
    seoTitleRu: 'Религиозные калькуляторы: закят, фитр-садака, фидия',
    seoTitleUz: "Diniy kalkulyatorlar — zakot, fitr-sadaqa, fidiya, qurbon",
    seoDescriptionRu: 'Рассчитайте закят, фитр-садака, фидию и курбан онлайн. Нисаб и суммы по фетве Управления мусульман Узбекистана, цены для Узбекистана.',
    seoDescriptionUz: "Zakot, fitr-sadaqa, fidiya va qurbonni onlayn hisoblang. Nisob va miqdorlar O'zbekiston musulmonlari idorasi fatvosi bo'yicha, dolzarb narxlar.",
  },
  tools: {
    titleRu: 'Инструменты и утилиты',
    titleUz: 'Asboblar va utilitalar',
    descriptionRu:
      'Универсальные онлайн-инструменты: расчёт процентов и скидок, калькулятор дат и возраста, конвертер единиц измерения, вычисление площади, генератор случайных чисел и перевод числа в пропись. Удобные инструменты для повседневных расчётов.',
    descriptionUz:
      "Universal onlayn asboblar: foiz va chegirmalar hisobi, sana va yosh kalkulyatori, o'lchov birliklar konvertori, maydon hisoblash, tasodifiy sonlar generatori va sonni so'z bilan yozish. Kundalik hisob-kitoblar uchun qulay asboblar.",
    seoTitleRu: 'Онлайн инструменты — проценты, даты, площадь, конвертер единиц',
    seoTitleUz: "Onlayn asboblar — foiz, sana, maydon, birlik konvertori",
    seoDescriptionRu: 'Бесплатные онлайн инструменты: обычный калькулятор, проценты, скидки, даты, площадь, конвертер единиц, сумма прописью и генератор случайных чисел.',
    seoDescriptionUz: "Bepul onlayn asboblar: oddiy kalkulyator, foiz, chegirma, sana, maydon, birlik konvertori, summani so'z bilan yozish va tasodifiy son generatori.",
  },
  unique: {
    titleRu: 'Калькуляторы для Узбекистана',
    titleUz: "O'zbekiston kalkulyatorlari",
    descriptionRu:
      'Уникальные калькуляторы, специфичные для Узбекистана: расчёт госпошлин, паспортных сборов, стоимости визы, свадебного бюджета и базовой расчётной величины (БРВ). Незаменимые инструменты для жителей и гостей Узбекистана.',
    descriptionUz:
      "O'zbekistonga xos noyob kalkulyatorlar: davlat boji, pasport yig'imlari, viza narxi, to'y byudjeti va bazaviy hisoblash miqdori (BHM) hisobi. O'zbekiston aholisi va mehmonlari uchun ajralmas asboblar.",
    seoTitleRu: 'Калькуляторы Узбекистана — БРВ, госпошлины, паспорт, визы',
    seoTitleUz: "O'zbekiston kalkulyatorlari — BHM, davlat boji, pasport, viza",
    seoDescriptionRu: 'Калькуляторы для Узбекистана: БРВ и суммы от неё, госпошлины, паспортные сборы, стоимость визы и бюджет свадьбы.',
    seoDescriptionUz: "O'zbekiston uchun kalkulyatorlar: BHM va undan hisoblanadigan summalar, davlat boji, pasport yig'imlari, viza narxi va to'y byudjeti.",
  },
}
