import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { CALCULATOR_SLUGS } from "./lib/data/calculator-slugs";

const withNextIntl = createNextIntlPlugin();

/**
 * Content-Security-Policy.
 *
 * The ad/analytics hosts below are what Google AdSense **Auto Ads** and GA4
 * actually touch at runtime — verified empirically against the live site by
 * triggering each endpoint and collecting `securitypolicyviolation` events.
 * Auto Ads are not a single script: they fetch config, run ad-traffic-quality
 * (sodar) checks, and frame both creatives and the Privacy & messaging consent
 * UI, so they need script-src + connect-src + frame-src, not just script-src.
 * Dropping a host here silently kills fill rate rather than throwing an error.
 */
const GOOGLE_ADS_SCRIPT = [
  "https://pagead2.googlesyndication.com",
  "https://tpc.googlesyndication.com",
  "https://googleads.g.doubleclick.net",
  "https://adservice.google.com",
  "https://www.googletagservices.com",
  "https://securepubads.g.doubleclick.net",
  "https://fundingchoicesmessages.google.com",
  "https://ep1.adtrafficquality.google",
  "https://ep2.adtrafficquality.google",
];

const GOOGLE_ADS_CONNECT = [
  "https://pagead2.googlesyndication.com",
  "https://googleads.g.doubleclick.net",
  "https://securepubads.g.doubleclick.net",
  "https://adservice.google.com",
  "https://csi.gstatic.com",
  "https://www.google.com",
  "https://fundingchoicesmessages.google.com",
  "https://ep1.adtrafficquality.google",
  "https://ep2.adtrafficquality.google",
];

const GOOGLE_ADS_FRAME = [
  "https://googleads.g.doubleclick.net",
  "https://tpc.googlesyndication.com",
  "https://www.google.com",
  "https://fundingchoicesmessages.google.com",
  "https://ep1.adtrafficquality.google",
  "https://ep2.adtrafficquality.google",
];

// GA4 posts to a regional collector, not only www.google-analytics.com.
const GOOGLE_ANALYTICS_CONNECT = [
  "https://www.google-analytics.com",
  "https://region1.google-analytics.com",
  "https://analytics.google.com",
  "https://stats.g.doubleclick.net",
];

const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com ${GOOGLE_ADS_SCRIPT.join(" ")}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  `connect-src 'self' https://cbu.uz ${GOOGLE_ANALYTICS_CONNECT.join(" ")} ${GOOGLE_ADS_CONNECT.join(" ")}`,
  "font-src 'self' data:",
  `frame-src ${GOOGLE_ADS_FRAME.join(" ")}`,
  "worker-src 'self' blob:",
].join("; ");

const nextConfig: NextConfig = {
  /**
   * Сервер на хостинге запускается из .next/standalone (app.js → server.js): туда
   * попадают только нужные рантайму пакеты, ~десятки МБ вместо полного node_modules
   * (~370 МБ на сервере, квота подписки BillurCom кончалась 28.10 и 18.12.2026).
   * public и .next/static копирует в standalone шаг деплоя в .github/workflows/deploy.yml.
   */
  output: "standalone",
  /**
   * Калькуляторы, убранные 04.12.2026 (меньше 50 кликов за 90 дней, дубли тем
   * или рыночные цены, которые некому поддерживать). 301 на ближайшую живую
   * страницу, для локализованных и английских слагов. См. GROWTH-2026-12-04.md.
   */
  async redirects() {
    // [английский слаг, ru, uz, куда ru, куда uz]
    const gone: [string, string, string, string, string][] = [
      ['remittances', 'perevody-iz-za-rubezha', 'xorijdan-pul-otkazmalari', '/ru/calculator/denezhnye-perevody', '/uz/calculator/pul-otkazmalari'],
      ['deposit-comparison', 'sravnenie-depozitov', 'depozitlarni-solishtirish', '/ru/calculator/depozit', '/uz/calculator/depozit'],
      ['bank-rates', 'kursy-bankov', 'bank-kurslari', '/ru/calculator/valyuta', '/uz/calculator/valyuta-konvertori'],
      ['trip-cost', 'stoimost-poezdki', 'sayohat-narxi', '/ru/calculator/rashod-topliva', '/uz/calculator/yoqilgi-sarfi'],
      ['internet', 'internet', 'internet', '/ru/calculator/tarify-zhkh', '/uz/calculator/kommunal-tariflar'],
      ['moving', 'stoimost-pereezda', 'kochish-narxi', '/ru/calculator/stoimost-kvartiry', '/uz/calculator/kvartira-narxi'],
      ['cotton-yield', 'urozhaynost-khlopka', 'paxta-hosildorligi', '/ru/category/unique', '/uz/category/unique'],
    ]
    const removed = gone.flatMap(([en, ru, uz, toRu, toUz]) => {
      const rules = [
        { source: `/ru/calculator/${ru}`, destination: toRu },
        { source: `/uz/calculator/${uz}`, destination: toUz },
        // Закладки iOS-приложения (BookmarksViewController) подставляют русский слаг и в /uz.
        { source: `/uz/calculator/${ru}`, destination: toUz },
        { source: `/ru/calculator/${uz}`, destination: toRu },
        { source: `/ru/calculator/${en}`, destination: toRu },
        { source: `/uz/calculator/${en}`, destination: toUz },
        { source: `/calculator/${ru}`, destination: toRu },
        { source: `/calculator/${uz}`, destination: toUz },
        { source: `/calculator/${en}`, destination: toRu },
      ]
      // ru и uz слаг совпадают с английским — не дублировать правило
      const seen = new Set<string>()
      return rules
        .filter((r) => !seen.has(r.source) && seen.add(r.source))
        .map((r) => ({ ...r, statusCode: 301 as const }))
    })

    /**
     * Адреса без языкового префикса и слаги не того языка. Middleware (next-intl)
     * обрабатывает только «/» и /ru|/uz, поэтому /calculator/alimenty отдавал 404,
     * а Яндекс по таким адресам ходит (история обхода в Вебмастере, 26–28.11.2026).
     * Это следы старой структуры URL и переключателя языка до 06.10.2026.
     */
    const seen = new Set(removed.map((r) => r.source))
    const slugRules: { source: string; destination: string; statusCode: 301 }[] = []
    const add = (source: string, destination: string) => {
      if (source === destination || seen.has(source)) return
      seen.add(source)
      slugRules.push({ source, destination, statusCode: 301 })
    }
    for (const [en, { ru, uz }] of Object.entries(CALCULATOR_SLUGS)) {
      add(`/calculator/${ru}`, `/ru/calculator/${ru}`)
      add(`/calculator/${uz}`, `/uz/calculator/${uz}`)
      add(`/calculator/${en}`, `/ru/calculator/${ru}`)
      add(`/uz/calculator/${ru}`, `/uz/calculator/${uz}`)
      add(`/ru/calculator/${uz}`, `/ru/calculator/${ru}`)
    }
    const pages = ["about", "contact", "privacy", "terms", "updates", "methodology"].flatMap((page) => [
      { source: `/${page}`, destination: `/ru/${page}`, statusCode: 301 as const },
    ])
    // iOS-приложение (SettingsViewController) открывает /privacy-policy/ — такой страницы
    // нет, политика живёт на /{locale}/privacy. Редирект чинит уже установленные версии.
    const legacy = [
      { source: "/privacy-policy", destination: "/ru/privacy", statusCode: 301 as const },
      { source: "/ru/privacy-policy", destination: "/ru/privacy", statusCode: 301 as const },
      { source: "/uz/privacy-policy", destination: "/uz/privacy", statusCode: 301 as const },
    ]
    const sections = [
      { source: "/category/:id", destination: "/ru/category/:id", statusCode: 301 as const },
      { source: "/author/:id", destination: "/ru/author/:id", statusCode: 301 as const },
    ]
    return [...removed, ...slugRules, ...pages, ...legacy, ...sections]
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Content-Security-Policy",
            value: CSP,
          },
        ],
      },
    ]
  },
};

export default withNextIntl(nextConfig);
