import { ExternalLink } from "lucide-react"

/**
 * Ссылка на подбор банковских продуктов на zanimaem.uz под кредитными калькуляторами.
 *
 * Почему. calk.uz зарабатывает на AdSense около $0,5 на 1 000 просмотров:
 * узбекская аудитория и некоммерческие темы. zanimaem.uz с той же аудиторией
 * и темой займов даёт $5 (AdSense, ноябрь 2026). Тот, кто посчитал платёж по
 * кредиту, следующим шагом ищет банк — даём на это ссылку. См. GROWTH-2026-12-04.md.
 *
 * nofollow: перекрёстные ссылки между своими сайтами не должны выглядеть как
 * обмен ссылками; нужны переходы, а не вес. UTM — чтобы видеть их в GA4 zanimaem.uz.
 */
const OFFERS: Record<string, { path: string; ru: string; uz: string }> = {
  credit: { path: "kredity/", ru: "Кредиты банков Узбекистана: ставки и условия", uz: "O'zbekiston banklari kreditlari: stavkalar va shartlar" },
  refinancing: { path: "kredity/", ru: "Кредиты банков Узбекистана: ставки и условия", uz: "O'zbekiston banklari kreditlari: stavkalar va shartlar" },
  "early-repayment": { path: "kredity/", ru: "Кредиты банков Узбекистана: ставки и условия", uz: "O'zbekiston banklari kreditlari: stavkalar va shartlar" },
  "education-loan": { path: "kredity/", ru: "Кредиты банков Узбекистана: ставки и условия", uz: "O'zbekiston banklari kreditlari: stavkalar va shartlar" },
  mortgage: { path: "ipoteka/", ru: "Ипотека в банках Узбекистана: ставки и условия", uz: "O'zbekiston banklarida ipoteka: stavkalar va shartlar" },
  "auto-credit": { path: "avtokredity/", ru: "Автокредиты банков Узбекистана", uz: "O'zbekiston banklari avtokreditlari" },
  "car-leasing": { path: "avtokredity/", ru: "Автокредиты банков Узбекистана", uz: "O'zbekiston banklari avtokreditlari" },
  installment: { path: "kreditnye-karty/", ru: "Кредитные карты и рассрочка банков Узбекистана", uz: "O'zbekiston banklarining kredit kartalari va muddatli to'lovi" },
  deposit: { path: "banki/", ru: "Банки Узбекистана: вклады и условия", uz: "O'zbekiston banklari: omonatlar va shartlar" },
}

export function PartnerOffers({ slug, locale }: { slug: string; locale: string }) {
  const offer = OFFERS[slug]
  if (!offer) return null
  const uz = locale === "uz"
  const href = `https://zanimaem.uz/${offer.path}?utm_source=calk.uz&utm_medium=referral&utm_campaign=${encodeURIComponent(slug)}`
  return (
    <div className="mt-6 rounded-xl border border-border bg-card p-4">
      <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
        {uz ? "Bank tanlash" : "Выбрать банк"}
      </p>
      <a
        href={href}
        target="_blank"
        rel="nofollow noopener"
        className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
      >
        {uz ? offer.uz : offer.ru}
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
      <p className="text-xs text-muted-foreground mt-1">
        {uz ? "Zanimaem.uz — Calk.UZ hamkor sayti (rus tilida)." : "Zanimaem.uz — партнёрский сайт Calk.UZ."}
      </p>
    </div>
  )
}
