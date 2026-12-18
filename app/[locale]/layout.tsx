import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import Script from "next/script"
import { NextIntlClientProvider, hasLocale } from "next-intl"
import { getMessages, setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"
import { routing } from "@/i18n/routing"
import { ThemeProvider } from "@/components/layout/ThemeProvider"
import { ToastProvider } from "@/components/ui/toast-simple"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { AppInstallBanner } from "@/components/AppInstallBanner"
import { Monetization } from "@/components/Monetization"
import { NativeAds } from "@/components/NativeAds"
import { RemoveAdsBar } from "@/components/RemoveAdsBar"
import { RemoveAdsToast } from "@/components/RemoveAdsToast"
import { RemoveAdsOffer } from "@/components/RemoveAdsOffer"
import { getAuthorBySlug, PRIMARY_AUTHOR_SLUG } from "@/lib/data/authors"
import "@/app/globals.css"

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-sans" })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#059669' },
    { media: '(prefers-color-scheme: dark)', color: '#0A0F1C' },
  ],
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

// Только ru и uz. Без этого любой адрес сканера (/phpmyadmin, /.env, …) попадал в
// [locale], рендерился как 404 и оседал на диске ISR-кэшем — по 9 файлов на адрес;
// к 28.10.2026 так набралось 214 МБ и подписка упёрлась в квоту.
export const dynamicParams = false

export const metadata: Metadata = {
  metadataBase: new URL("https://calk.uz"),
  title: { template: "%s | Calk.UZ", default: "Calk.UZ — Онлайн калькуляторы для Узбекистана" },
  description:
    "74 бесплатных онлайн-калькулятора для Узбекистана: налоги, кредиты, зарплата, ипотека, коммунальные услуги, валюта и многое другое.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.json",
}

function OrganizationJsonLd({ locale }: { locale: string }) {
  const author = getAuthorBySlug(PRIMARY_AUTHOR_SLUG)
  const isUz = locale === "uz"
  const founderUrl = `https://calk.uz/${locale}/author/${PRIMARY_AUTHOR_SLUG}`
  const founderSameAs = author
    ? author.social.filter((s) => s.url.startsWith("http")).map((s) => s.url)
    : []

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://calk.uz/#organization",
      name: "Calk.UZ",
      url: "https://calk.uz",
      logo: {
        "@type": "ImageObject",
        url: "https://calk.uz/favicon.svg",
        width: 512,
        height: 512,
      },
      description: isUz
        ? "O'zbekiston aholisi uchun bepul onlayn kalkulyatorlar: soliqlar, ish haqi, kreditlar, omonatlar va boshqa moliyaviy hisob-kitoblar."
        : "Бесплатные онлайн-калькуляторы для жителей Узбекистана. Налоги, зарплата, кредиты, вклады и другие финансовые расчёты.",
      sameAs: [
        "https://t.me/calkuz_bot",
        "https://play.google.com/store/apps/details?id=uz.calk.calculator",
        "https://apps.apple.com/app/id6782391910",
      ],
      founder: { "@id": "https://calk.uz/#founder" },
      foundingDate: "2025-01-01",
      areaServed: {
        "@type": "Country",
        name: "Uzbekistan",
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: "info@calk.uz",
        contactType: "customer service",
        availableLanguage: ["Russian", "Uzbek"],
      },
    },
    author && {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": "https://calk.uz/#founder",
      name: author.name,
      alternateName: author.alternateName,
      jobTitle: isUz ? author.jobTitleUz : author.jobTitleRu,
      description: isUz ? author.shortBioUz : author.shortBioRu,
      url: founderUrl,
      image: `https://calk.uz${author.imagePath}`,
      email: author.email,
      knowsLanguage: ["ru", "uz", "en"],
      knowsAbout: isUz ? author.expertiseUz : author.expertiseRu,
      sameAs: founderSameAs,
      worksFor: { "@id": "https://calk.uz/#organization" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Tashkent",
        addressCountry: "UZ",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Calk.UZ",
      url: "https://calk.uz",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `https://calk.uz/${locale}?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ].filter(Boolean)

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <html lang={locale} className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Preconnect to third-party origins used by calculators */}
        <link rel="preconnect" href="https://cbu.uz" />
        <link rel="dns-prefetch" href="https://cbu.uz" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />

        <OrganizationJsonLd locale={locale} />

        {/*
          Ставим data-native-app на <html> ДО первой отрисовки. Нужно, чтобы
          внутри приложений не показывались ссылки на магазины: бейдж Google
          Play в iOS-бинаре — реджект по гайдлайну 2.3.10 (во флоте уже был
          Review Suspended ровно за бейдж в футере). Сайт статический и один
          бандл отдаётся и вебу, и приложению, поэтому вырезать на сборке
          нельзя — гейт рантаймовый, но выполняется синхронно в <head>, так
          что бейдж не успевает мигнуть. CSS-правило — в globals.css.
        */}
        <script
          id="native-app-stamp"
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var u=navigator.userAgent||'';var c=window.Capacitor;" +
              "var n=/CalkUZ/i.test(u)||(c&&(typeof c.isNativePlatform==='function'?c.isNativePlatform():!!c.isNative));" +
              "if(n)document.documentElement.setAttribute('data-native-app','1')}catch(e){}})()",
          }}
        />

        {/* Analytics + AdSense load via <Monetization/> (web only; gated off in native apps). */}
        {/* Service Worker for offline support */}
        <Script id="sw-register" strategy="afterInteractive">
          {`if('serviceWorker' in navigator){navigator.serviceWorker.register('/sw.js')}`}
        </Script>
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <NextIntlClientProvider messages={messages}>
            <Header />
            <ToastProvider>
              <main className="flex-1">{children}</main>
            </ToastProvider>
            <Footer />
            {/* Cookie-баннера больше нет: consent собирает Google CMP внутри
                adsbygoogle.js (см. Monetization.tsx), отозвать — PrivacySettings в футере. */}
            <AppInstallBanner />
            <Monetization />
            <NativeAds />
            <RemoveAdsBar />
            <RemoveAdsToast />
            <RemoveAdsOffer />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
