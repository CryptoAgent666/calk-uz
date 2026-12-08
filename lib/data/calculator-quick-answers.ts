/**
 * Quick Answer / TL;DR blocks — 1-3 sentence summaries optimized for
 * AI search citation (ChatGPT, Perplexity, Google AI Overviews).
 *
 * Format: direct answer to the most common user query about the calculator,
 * with concrete numbers and current-year currency.
 *
 * Rendered as a prominent block above the long-form article.
 */

export interface QuickAnswer {
  slug: string
  /** Russian — 1-3 sentences, hardened numbers, no marketing fluff */
  textRu: string
  /** Uzbek — independent localization, not literal translation */
  textUz: string
}

const QUICK_ANSWERS: QuickAnswer[] = [
  {
    slug: 'income-tax',
    textRu:
      'НДФЛ в Узбекистане в 2026 году — 12% от начисленной зарплаты, в том числе для нерезидентов (7,5% для резидентов IT Park). Взнос на ИНПС 0,1% — не отдельное удержание сверх налога, а часть этих 12%: исчисленный НДФЛ уменьшается на сумму взноса, и в бюджет уходит 11,9%, а 0,1% зачисляется на персональный пенсионный счёт работника (НК ст. 385, ПП-4086 от 26.12.2018). Итого с зарплаты удерживается ровно 12%, на руки работник получает 88% (для IT Park — 92,5%).',
    textUz:
      "2026-yilda O'zbekistonda JShShS — hisoblangan ish haqining 12%, shu jumladan norezidentlar uchun ham (IT Park rezidentlari uchun 7,5%). 0,1% IJPH badali soliq ustidan alohida ushlanma emas, balki ana shu 12% ning bir qismi: hisoblangan JShShS badal summasiga kamaytiriladi, byudjetga 11,9% ketadi, 0,1% esa xodimning shaxsiy pensiya hisobiga o'tkaziladi (SK 385-moddasi, 26.12.2018-yildagi PQ-4086). Jami ish haqidan aynan 12% ushlanadi, xodim qo'liga 88% oladi (IT Park uchun — 92,5%).",
  },
  {
    slug: 'vat',
    textRu:
      'Ставка НДС в Узбекистане — 12%, одна из самых низких в СНГ. Для выделения НДС из суммы с НДС: сумма × 12 / 112. Для начисления НДС на сумму без НДС: сумма × 12%. Обязательная регистрация плательщиком НДС — при совокупном доходе за налоговый период свыше 12 000 БРВ (5 280 000 000 сум).',
    textUz:
      "O'zbekistonda QQS stavkasi — 12%, MDHdagi eng past stavkalardan biri. QQS bilan summadan QQS ajratish: summa × 12 / 112. QQSsiz summaga QQS qo'shish: summa × 12%. QQS to'lovchisi sifatida majburiy ro'yxatga olish — soliq davri uchun umumiy daromad 12 000 BHK (5 280 000 000 so'm) dan oshganda.",
  },
  {
    slug: 'salary',
    textRu:
      'Зарплата «на руки» в Узбекистане = начисленная × 0,88 (для IT Park × 0,925). Из зарплаты удерживается НДФЛ 12%, и взнос на ИНПС 0,1% входит в него, а не добавляется сверх. Работодатель сверх зарплаты платит соцналог 12% (25% для бюджетных организаций), что увеличивает полную стоимость сотрудника на 12%.',
    textUz:
      "O'zbekistonda «qo'lga» ish haqi = hisoblangan × 0,88 (IT Park uchun × 0,925). Ish haqidan JShShS 12% ushlanadi, 0,1% IJPH badali esa uning ustiga qo'shilmay, ichiga kiradi. Ish beruvchi ish haqi ustiga ijtimoiy soliq 12% to'laydi (byudjet tashkilotlari uchun 25%), bu xodimning to'liq qiymatini 12% ga oshiradi.",
  },
  {
    slug: 'mortgage',
    textRu:
      'Ставки по ипотеке в Узбекистане в 2026 году: обычно 17–23% годовых, государственная ипотека — 17–20%; льготные программы зависят от категории заёмщика. Первоначальный взнос — от 15%, срок — до 20 лет. Ежемесячный платёж по аннуитету = Сумма × i / (1 − (1 + i)⁻ⁿ).',
    textUz:
      "2026-yilda O'zbekistonda ipoteka stavkalari: odatda yillik 17–23%, davlat ipotekasi — 17–20%; imtiyozli dasturlar qarz oluvchi toifasiga bog'liq. Boshlang'ich to'lov — 15% dan, muddat — 20 yilgacha. Annuitet bo'yicha oylik to'lov = Summa × i / (1 − (1 + i)⁻ⁿ).",
  },
  {
    slug: 'credit',
    textRu:
      'Ставки по потребительским кредитам в банках Узбекистана в 2026 году — 22–28% годовых в сумах. Аннуитетный платёж рассчитывается по формуле P = S × i / (1 − (1 + i)⁻ⁿ), где S — сумма кредита, i — месячная ставка, n — срок в месяцах. Дифференцированный платёж снижается каждый месяц.',
    textUz:
      "2026-yilda O'zbekiston banklarida iste'mol kredit stavkalari — so'mda yillik 22–28%. Annuitet to'lov P = S × i / (1 − (1 + i)⁻ⁿ) formulasi bo'yicha hisoblanadi, bu yerda S — kredit summasi, i — oylik stavka, n — oylar bo'yicha muddat. Differensial to'lov har oy kamayadi.",
  },
  {
    slug: 'deposit',
    textRu:
      'Ставки по сумовым вкладам в банках Узбекистана в 2026 году — 17–22,5% годовых, в среднем 18,4%, валютные (USD) — 4–6%. С капитализацией процентов эффективная ставка выше номинальной: при 22% с ежемесячной капитализацией эффективная ставка ~24,4%. Расчёт: FV = PV × (1 + r/n)^(n·t).',
    textUz:
      "2026-yilda O'zbekiston banklarida so'mdagi omonatlar stavkalari — yillik 17–22,5%, o'rtacha 18,4%, valyutaviy (USD) — 4–6%. Foizlarning kapitalizatsiyasi bilan samarali stavka nominalidan yuqori: 22% da oylik kapitalizatsiya bilan samarali stavka ~24,4%. Hisoblash: FV = PV × (1 + r/n)^(n·t).",
  },
  {
    slug: 'auto-credit',
    textRu:
      'Автокредит в Узбекистане в 2026: ставка 22–26% годовых, первый взнос 20–30%, срок 3–7 лет. Дополнительно: ОСАГО (от 160 000 сум/год) и разовые госпошлины при постановке на учёт — 13,04 БРВ с новыми номерами. Ежегодного транспортного налога в Узбекистане нет. На Chevrolet Cobalt за 160 млн сум при 30% взносе и 5 годах кредита ежемесячный платёж составит ~3,2 млн сум.',
    textUz:
      "2026-yilda O'zbekistonda avtokredit: stavka yillik 22–26%, boshlang'ich to'lov 20–30%, muddat 3–7 yil. Qo'shimcha: OSAGO (yiliga 160 000 so'mdan) va ro'yxatdan o'tkazishdagi bir martalik davlat bojlari — yangi raqamlar bilan 13,04 BHK. O'zbekistonda yillik transport solig'i yo'q. 160 mln so'mdagi Chevrolet Cobalt uchun 30% to'lov va 5 yil kreditda oylik to'lov ~3,2 mln so'm bo'ladi.",
  },
  {
    slug: 'currency-converter',
    textRu:
      'Конвертер берёт официальный курс ЦБ Узбекистана и обновляет его ежедневно с cbu.uz — актуальные значения по всем валютам показаны прямо в калькуляторе, отдельной сверки не нужно. Реальный курс в кассе банка отличается от курса ЦБ на 30–80 сум за счёт спреда — закладывайте это при крупных операциях.',
    textUz:
      "Konvertor O'zbekiston Markaziy bankining rasmiy kursini oladi va uni har kuni cbu.uz dan yangilaydi — barcha valyutalar bo'yicha joriy qiymatlar kalkulyatorning o'zida ko'rsatiladi. Bank kassasidagi haqiqiy kurs MB kursidan spread hisobiga 30–80 so'mga farq qiladi — yirik operatsiyalarda buni hisobga oling.",
  },
  {
    slug: 'utilities-total',
    textRu:
      'Коммунальные услуги в Узбекистане для семьи из 4 человек в Ташкенте (квартира 70 м²) в 2026 году: зимой около 640 000 сум/мес (с учётом горячей воды по тарифу с 10 декабря), летом примерно 400 000. Точная сумма сильно зависит от расхода — посчитайте в калькуляторе. Электричество — 650–2 200 сум/кВт·ч (по тарифным ступеням), газ — 1 100–3 300 сум/м³, холодная вода с канализацией — 3 808 сум/м³ в Ташкенте, в областях от 4 175 до 12 992 сум/м³.',
    textUz:
      "2026-yilda O'zbekistonda Toshkentdagi 4 kishilik oila uchun (70 m² kvartira) kommunal xizmatlar 2026-yilda: qishda taxminan 640 000 so'm/oy (10-dekabrdagi issiq suv tarifini hisobga olganda), yozda 400 000 atrofida. Aniq summa sarfga juda bog'liq — kalkulyatorda hisoblang. Elektr — 650–2 200 so'm/kVt·s (tarif bosqichlari bo'yicha), gaz — 1 100–3 300 so'm/m³, kanalizatsiya bilan sovuq suv — Toshkentda 3 808 so'm/m³, viloyatlarda 4 175 dan 12 992 so'm/m³ gacha.",
  },
  {
    slug: 'customs',
    textRu:
      'Растаможка автомобиля в Узбекистане в 2026: таможенная пошлина — процент от стоимости плюс надбавка за см³ объёма двигателя: до 1 года 15% + 0,4–1,0 USD/см³, от 1 до 3 лет 30% + 1,8–3,0, старше 3 лет 40% + 3,0. Отдельного акциза на легковые авто нет. Сверх этого — НДС 12% и утильсбор 30–480 БРВ. Электромобили — 0% пошлины и акциза до 1 января 2030 года (утильсбор платится). На новое авто $20 000 с двигателем 2 000 см³ — ~$12 900 дополнительно к цене.',
    textUz:
      "2026-yilda O'zbekistonda avtomobilni bojxonadan o'tkazish: bojxona boji — narxdan foiz va dvigatel hajmining har bir sm³ i uchun ustama: 1 yilgacha 15% + 0,4–1,0 USD/sm³, 1 yildan 3 yilgacha 30% + 1,8–3,0, 3 yildan katta 40% + 3,0. Yengil avtomobillarga alohida aksiz yo'q. Bundan tashqari — QQS 12% va utilizatsiya yig'imi 30–480 BHK. Elektromobillar — 2030-yil 1-yanvarigacha 0% boj va aksiz (utilizatsiya yig'imi to'lanadi). 2 000 sm³ dvigatelli yangi $20 000 avto uchun — narxga qo'shimcha ~$12 900.",
  },
  {
    slug: 'rental',
    textRu: "Аренда или покупка зависит прежде всего от ставок. При квартире за 720 млн сум, аренде 7 млн сум, ипотеке 20% и вкладе 18% через 10 лет выгоднее аренда, а при вкладе 10% выгоднее покупка. Результат сильно зависит от допущений, поэтому введите свои цифры.",
    textUz: "Ijara yoki sotib olish avvalo stavkalarga bog'liq. Kvartira 720 mln so'm, ijara 7 mln so'm, ipoteka 20% va omonat 18% bo'lsa, 10 yildan keyin ijara foydaliroq, omonat 10% bo'lsa esa sotib olish foydaliroq. Natija taxminlarga kuchli bog'liq, shuning uchun o'z raqamlaringizni kiriting.",
  },
  {
    slug: 'brv',
    textRu:
      'БРВ (Базовая расчётная величина) в Узбекистане с 1 сентября 2026 года — 440 000 сум (Указ УП-115 от 23.06.2026); до этого, с августа 2025 года, было 412 000 сум. Используется для расчёта государственных пошлин, штрафов и налоговых порогов. Например: регистрация ООО — 1 БРВ, порог обязательной регистрации по НДС — 12 000 БРВ. Льготы по НДФЛ считаются не в БРВ, а в МРОТ (1 360 000 сум).',
    textUz:
      "O'zbekistonda BHK (Bazaviy hisoblash kattaligi) 2026-yil 1-sentabridan — 440 000 so'm (23.06.2026-yildagi PF-115 Farmoni); bundan oldin, 2025-yil avgustdan, 412 000 so'm edi. Davlat bojlari, jarimalar va soliq chegaralarini hisoblash uchun ishlatiladi. Masalan: MChJ ro'yxatdan o'tkazish — 1 BHK, QQS bo'yicha majburiy ro'yxatdan o'tish chegarasi — 12 000 BHK. JShShS imtiyozlari esa BHK da emas, MIH da (1 360 000 so'm) hisoblanadi.",
  },
  {
    slug: 'osago',
    textRu:
      'ОСАГО в Узбекистане в 2026 году: 192 000 сум — Ташкент с ограниченным кругом водителей, 384 000 — без ограничений, 160 000/320 000 — для других регионов. Лимит выплаты — 80 млн сум. Коэффициент истории: чистая история — 1,0 (скидки за безаварийность в тарифе 2026 нет), 1 ДТП по вине — 1,3, два — 2,0, три и больше — 3,0.',
    textUz:
      "2026-yilda O'zbekistonda OSAGO: Toshkentda cheklangan haydovchilar doirasida — 192 000 so'm, cheksiz — 384 000, boshqa hududlarda — 160 000/320 000. To'lov chegarasi — 80 mln so'm. Tarix koeffitsiyenti: toza tarix — 1,0 (2026 tarifida baxtsiz hodisasizlik uchun chegirma yo'q), aybdor 1 hodisa — 1,3, ikkita — 2,0, uch va undan ortiq — 3,0.",
  },
  {
    slug: 'vehicle-tax',
    textRu:
      'Ежегодного транспортного налога в Узбекистане нет: перечень налогов в статье 17 Налогового кодекса закрытый, транспортного среди них не значится. Владелец платит разово при постановке на учёт — 13,04 БРВ (5 737 600 сум) с новыми номерами: регистрация 6,84 БРВ, техпаспорт 0,7 БРВ, номера 5,5 БРВ. Электромобиль или гибрид — 7,7 БРВ. Сроки 15 апреля и 15 октября относятся к налогу на имущество и земельному, а не к автомобилю.',
    textUz:
      "O'zbekistonda yillik transport solig'i yo'q: Soliq kodeksining 17-moddasidagi soliqlar ro'yxati yopiq va transport solig'i unda yo'q. Egasi hisobga qo'yishda bir marta to'laydi — yangi raqam bilan 13,04 BHM (5 737 600 so'm): ro'yxatga olish 6,84 BHM, texpasport 0,7 BHM, raqamlar 5,5 BHM. Elektromobil yoki gibrid — 7,7 BHM. 15-aprel va 15-oktabr muddatlari mol-mulk va yer solig'iga tegishli, avtomobilga emas.",
  },
  {
    slug: 'property-tax',
    textRu:
      'Налог на имущество физлиц в Узбекистане: жильё до 200 м² — 0,36%, 200–500 м² — 0,48%, свыше 500 м² — 0,64% от кадастровой стоимости (ст. 422 НК; ступень 0,64% — только в городах, в прочих населённых пунктах всё свыше 200 м² — 0,48%). Для юридических лиц — 1,5%. Уплата — равными долями до 15 апреля и 15 октября текущего года.',
    textUz:
      "O'zbekistonda jismoniy shaxslar mulk solig'i: 200 m² gacha uy-joy — 0,36%, 200–500 m² — 0,48%, 500 m² dan ortiq — 0,64% kadastr qiymatidan (SK 422-moddasi; 0,64% — faqat shaharlarda, boshqa aholi punktlarida 200 m² dan ortig'i — 0,48%). Yuridik shaxslar uchun — 1,5%. To'lov — joriy yilning 15-aprel va 15-oktabrigacha teng ulushlarda.",
  },
  {
    slug: 'corporate-tax',
    textRu:
      'Налог на прибыль в Узбекистане для ООО и АО — 15% от чистой прибыли. Дополнительно: НДС 12% (если плательщик), социальный налог 12% от ФОТ. ИП на упрощённой системе платит налог с оборота 1% вместо налога на прибыль.',
    textUz:
      "O'zbekistonda MChJ va AJ uchun foyda solig'i — sof foydaning 15%. Qo'shimcha: QQS 12% (to'lovchi bo'lsa), ish haqi fondidan ijtimoiy soliq 12%. Soddalashtirilgan tizimdagi YaTT foyda solig'i o'rniga aylanma solig'ini 1% stavkada to'laydi.",
  },
  {
    slug: 'self-employed',
    textRu:
      'С 2026 года самозанятые в Узбекистане платят налог 1% с оборота через приложение Soliq.uz. Регистрация бесплатная, без поездок в налоговую. Прежний лимит 100 млн сум отменён, но доход должен оставаться в пределах порога налога с оборота — 12 000 БРВ (5 280 000 000 сум) за налоговый период; сверх него нужно переходить на НДС и налог на прибыль. Социальный налог не платится. Декларации — автоматически. Подходит для фрилансеров, репетиторов, частных мастеров.',
    textUz:
      "2026-yildan O'zbekistondagi o'z-o'zini band qilganlar Soliq.uz ilovasi orqali aylanmadan 1% soliq to'laydilar. Ro'yxatga olish bepul, soliq idorasiga borishsiz. Avvalgi 100 mln so'mlik limit bekor qilindi, lekin daromad aylanma solig'i chegarasi — soliq davri uchun 12 000 BHK (5 280 000 000 so'm) doirasida qolishi kerak; undan oshsa QQS va foyda solig'iga o'tish kerak. Ijtimoiy soliq to'lanmaydi. Deklaratsiyalar — avtomatik. Frilanserlar, repetitorlar, xususiy ustalar uchun mos.",
  },
  {
    slug: 'vacation-pay',
    textRu:
      'Отпускные в Узбекистане рассчитываются по среднему заработку за 12 месяцев (ст. 257 ТК): Заработок за 12 мес ÷ 12 ÷ 25,3 × Дни отпуска без воскресений (ст. 233 ТК). Из суммы удерживается НДФЛ 12%. Минимальный отпуск по статье 217 Трудового кодекса — 21 календарный день, из них 18 оплачиваемых: 3 воскресенья не учитываются, а праздники в длительность отпуска не входят. За вредные условия и в ряде других случаев положены дополнительные дни.',
    textUz:
      "O'zbekistonda ta'til puli 12 oylik o'rtacha ish haqi bo'yicha hisoblanadi (MK 257-modda): 12 oylik ish haqi ÷ 12 ÷ 25,3 × yakshanbalarsiz ta'til kunlari (233-modda). Summadan JShShS 12% ushlab qolinadi. Mehnat kodeksining 217-moddasi bo'yicha eng kam ta'til — 21 taqvim kuni, shundan 18 kuni to'lanadi: 3 ta yakshanba hisobga olinmaydi, bayramlar esa ta'til davomiyligiga kirmaydi. Zararli mehnat sharoitlari va ayrim boshqa hollarda qo'shimcha kunlar beriladi.",
  },
  {
    slug: 'maternity',
    textRu:
      'Декретное пособие в Узбекистане с 2026 года выплачивает Фонд госсоцстрахования. Минимум 10 месяцев страхового стажа. Размер: 75% при стаже 10–24 мес, 85% при 25–60 мес, 100% при стаже от 61 мес. Длительность: 70 дней до родов + 56 после (70 при осложнениях или двойне). Расчёт: среднемесячный заработок (не выше 10 МРОТ) ÷ 25,3 × процент × дни отпуска без воскресений и праздников. НДФЛ не удерживается.',
    textUz:
      "2026-yildan O'zbekistonda dekret nafaqasini Davlat ijtimoiy sug'urta jamg'armasi to'laydi. Minimum 10 oy sug'urta staji. Miqdori: 10–24 oy stajda 75%, 25–60 oyda 85%, 61 oy va undan ko'p bo'lsa 100%. Davomiyligi: tug'ruq oldidan 70 kun + tug'ruqdan keyin 56 (asoratlar yoki egizaklarda 70). Hisob: o'rtacha oylik ish haqi (10 MROT dan oshmagan) ÷ 25,3 × foiz × yakshanba va bayramlarsiz ta'til kunlari. JShShS ushlab qolinmaydi.",
  },
  {
    slug: 'sick-leave',
    textRu:
      'Больничный в Узбекистане с 1 июля 2026 года: первые 5 дней в году оплачивает работодатель, с 6-го дня — Фонд госсоцстрахования. Минимум 6 месяцев страхового стажа. Размер: 60% при стаже от 6 до 96 месяцев, 80% — от 97 месяцев. Расчёт: среднемесячный заработок за 12 месяцев (не выше 10 МРОТ) ÷ 25,3 × процент × дни болезни без воскресений и праздников. Оплачивается не больше 182 календарных дней в году.',
    textUz:
      "2026-yil 1-iyuldan O'zbekistonda kasallik varaqasining yildagi dastlabki 5 kunini ish beruvchi, 6-kundan Davlat ijtimoiy sug'urta jamg'armasi to'laydi. Minimum 6 oy sug'urta staji. Miqdori: 6 oydan 96 oygacha stajda 60%, 97 oydan boshlab 80%. Hisob: 12 oylik o'rtacha oylik ish haqi (10 MROT dan oshmagan) ÷ 25,3 × foiz × yakshanba va bayramlarsiz kasallik kunlari. Yiliga 182 kalendar kundan ortig'i to'lanmaydi.",
  },
  {
    slug: 'pension',
    textRu:
      'Пенсионный возраст в Узбекистане: мужчины — 60 лет (стаж от 25 лет), женщины — 55 лет (стаж от 20 лет). Размер пенсии = 55% от среднего заработка за лучшие 5 лет + 1% за каждый год стажа сверх минимума (макс 75%). Заработок для расчёта — не выше 6 048 000 сум (12 базовых величин, с 1 июля 2026), поэтому такая пенсия не превышает 4 536 000 сум. Льготные категории: шахтёры, химики — раньше.',
    textUz:
      "O'zbekistonda pensiya yoshi: erkaklar — 60 yosh (25 yildan ortiq staj), ayollar — 55 yosh (20 yildan ortiq staj). Pensiya miqdori = eng yaxshi 5 yillik o'rtacha ish haqining 55% + minimumdan ortiq har yillik staj uchun 1% (maks 75%). Hisob uchun ish haqi 6 048 000 so'mdan oshmaydi (12 bazaviy miqdor, 2026-yil 1-iyuldan), shuning uchun bunday pensiya 4 536 000 so'mdan oshmaydi. Imtiyozli toifalar: shaxtyorlar, kimyogarlar — erta.",
  },
  {
    slug: 'basic-calculator',
    textRu:
      "Онлайн-калькулятор считает выражения с учётом порядка действий: 2 + 2 × 2 = 6. Процент после сложения берётся от числа слева, как на телефоне: 200 000 + 12% = 224 000. Работает с клавиатуры и хранит пять последних расчётов.",
    textUz:
      "Onlayn kalkulyator ifodalarni amallar tartibini hisobga olib hisoblaydi: 2 + 2 × 2 = 6. Qo'shishdan keyingi foiz telefondagidek chapdagi sondan olinadi: 200 000 + 12% = 224 000. Klaviaturadan ishlaydi va oxirgi beshta hisobni saqlaydi.",
  },
  {
    slug: 'utility-tariffs',
    textRu:
      "Тарифы ЖКХ в Узбекистане на декабрь 2026 года: свет 650–2 200 сум за кВт·ч, газ 1 100 сум за м³ в пределах нормы, питьевая вода от 1 568 сум за м³ в Ташкенте до 7 616 сум в Сурхандарье, отопление в Ташкенте 314 сум за м² в сутки с 10 декабря. Все цены с НДС.",
    textUz:
      "O'zbekistonda 2026-yil dekabr holatiga kommunal tariflar: elektr kVt·soati 650–2 200 so'm, gaz me'yor doirasida kubi 1 100 so'm, ichimlik suvi Toshkentda kubi 1 568 so'mdan Surxondaryoda 7 616 so'mgacha, Toshkentda isitish 10-dekabrdan kuniga m² uchun 314 so'm. Barcha narxlar QQS bilan.",
  },
  {
    slug: 'ovulation',
    textRu:
      "Овуляция наступает примерно за 14 дней до следующих месячных: при цикле 28 дней — на 14-й день. Забеременеть вероятнее всего в пять дней до овуляции и в день овуляции. Пол ребёнка надёжно показывают НИПТ с 10 недель и УЗИ на 18–21 неделе; народные таблицы угадывают его примерно в половине случаев.",
    textUz:
      "Ovulyatsiya keyingi hayzdan taxminan 14 kun oldin bo'ladi: 28 kunlik siklda — 14-kuni. Homilador bo'lish ehtimoli ovulyatsiyadan oldingi besh kunda va ovulyatsiya kunida eng yuqori. Bola jinsini 10-haftadan NIPT va 18–21-haftada UTT ishonchli ko'rsatadi; xalq jadvallari uni taxminan yarim holatda topadi.",
  },
]

export function getQuickAnswer(slug: string): QuickAnswer | undefined {
  return QUICK_ANSWERS.find((q) => q.slug === slug)
}

export const QUICK_ANSWER_SLUGS = QUICK_ANSWERS.map((q) => q.slug)
