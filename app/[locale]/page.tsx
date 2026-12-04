import type { Metadata } from "next"
import { setRequestLocale } from "next-intl/server"
import HomePageClient from "@/components/HomePageClient"
import { HomeRichIntro } from "@/components/HomeRichIntro"

const BASE_URL = "https://calk.uz"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params

  const title =
    locale === "uz"
      ? "Onlayn kalkulyator va O'zbekiston uchun 74 ta kalkulyator — Calk.UZ"
      : "Калькулятор онлайн и 74 калькулятора для Узбекистана — Calk.UZ"

  const description =
    locale === "uz"
      ? "Oddiy onlayn kalkulyator va O'zbekiston uchun 74 ta bepul kalkulyator: ish haqi, soliqlar, kreditlar, kommunal tariflar, valyuta va boshqa hisob-kitoblar."
      : "Обычный онлайн-калькулятор и 74 бесплатных калькулятора для Узбекистана: зарплата, налоги, кредиты, тарифы ЖКХ, валюта и другие расчёты."

  const canonicalUrl = `${BASE_URL}/${locale}`

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ru: `${BASE_URL}/ru`,
        uz: `${BASE_URL}/uz`,
        "x-default": `${BASE_URL}/ru`,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: locale === "uz" ? "uz_UZ" : "ru_RU",
      alternateLocale: locale === "uz" ? "ru_RU" : "uz_UZ",
      url: canonicalUrl,
      siteName: "Calk.UZ",
    },
  }
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: locale === "uz"
      ? "Onlayn kalkulyator va O'zbekiston uchun 74 ta kalkulyator — Calk.UZ"
      : "Калькулятор онлайн и 74 калькулятора для Узбекистана — Calk.UZ",
    description: locale === "uz"
      ? "Oddiy onlayn kalkulyator va O'zbekiston uchun 74 ta bepul kalkulyator: ish haqi, soliqlar, kreditlar, kommunal tariflar, valyuta va boshqa hisob-kitoblar."
      : "Обычный онлайн-калькулятор и 74 бесплатных калькулятора для Узбекистана: зарплата, налоги, кредиты, тарифы ЖКХ, валюта и другие расчёты.",
    url: `${BASE_URL}/${locale}`,
    isPartOf: { "@type": "WebSite", name: "Calk.UZ", url: BASE_URL },
    inLanguage: locale === "uz" ? "uz" : "ru",
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <HomePageClient richIntro={<HomeRichIntro />} />
    </>
  )
}
