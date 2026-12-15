"use client"

import { useState, useMemo, useRef, useEffect, useCallback } from "react"
import { useTranslations, useLocale } from "next-intl"
import { Link, useRouter } from "@/i18n/navigation"
import { motion } from "framer-motion"
import {
  Search,
  Calculator,
  Receipt,
  Banknote,
  CreditCard,
  PiggyBank,
  ArrowLeftRight,
  Car,
  Zap,
  Home,
  Briefcase,
  Heart,
  GraduationCap,
  Moon,
  Wrench,
  Star,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { CALCULATORS } from "@/lib/data/calculators"
import { CATEGORIES } from "@/lib/data/categories"
import { getSlugByLocale } from "@/lib/data/calculator-slugs"
import { LazyCalculatorCard } from "@/components/calculator/LazyCalculatorCard"
import BasicCalculator from "@/components/calculators/BasicCalculator"
import type { CategoryId, CalculatorMeta } from "@/lib/types/calculator"

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Receipt,
  Banknote,
  CreditCard,
  PiggyBank,
  ArrowLeftRight,
  Car,
  Zap,
  Home,
  Briefcase,
  Heart,
  GraduationCap,
  Moon,
  Wrench,
  Star,
  Calculator,
  Sparkles,
}

const CATEGORY_ICONS: Record<CategoryId, React.ComponentType<{ className?: string }>> = {
  tax: Receipt,
  salary: Banknote,
  credit: CreditCard,
  deposit: PiggyBank,
  currency: ArrowLeftRight,
  auto: Car,
  utilities: Zap,
  realestate: Home,
  business: Briefcase,
  health: Heart,
  education: GraduationCap,
  religion: Moon,
  tools: Wrench,
  unique: Star,
}


interface HomePageClientProps {
  richIntro?: React.ReactNode
}

export default function HomePageClient({ richIntro }: HomePageClientProps = {}) {
  const t = useTranslations()
  const locale = useLocale()
  const router = useRouter()
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState<string>("all")

  const filteredCalculators = useMemo(() => {
    let result: CalculatorMeta[] = [...CALCULATORS]

    if (activeCategory !== "all") {
      result = result.filter((c) => c.category === activeCategory)
    }

    if (search.trim()) {
      const query = search.toLowerCase().trim()
      result = result.filter(
        (c) =>
          c.titleRu.toLowerCase().includes(query) ||
          c.titleUz.toLowerCase().includes(query) ||
          c.descriptionRu.toLowerCase().includes(query) ||
          c.descriptionUz.toLowerCase().includes(query) ||
          c.keywords.some((k) => k.toLowerCase().includes(query))
      )
    }

    return result.sort((a, b) => a.priority - b.priority)
  }, [search, activeCategory])

  // ─── Hero search dropdown ────────────────────────────────────────────────
  // The grid below the fold already filters, but from the hero viewport typing
  // looked like nothing happened. Surface the top matches right under the input
  // and let Enter jump to the full results.
  const [open, setOpen] = useState(false)
  const [highlight, setHighlight] = useState(-1)
  const searchBoxRef = useRef<HTMLDivElement>(null)
  const resultsRef = useRef<HTMLDivElement>(null)

  const suggestions = useMemo(
    () => (search.trim() ? filteredCalculators.slice(0, 5) : []),
    [search, filteredCalculators]
  )

  // Close on outside click — a dropdown that survives a click elsewhere reads as stuck.
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!searchBoxRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onDown)
    return () => document.removeEventListener("mousedown", onDown)
  }, [open])

  const scrollToResults = useCallback(() => {
    setOpen(false)
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [])

  const onSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setOpen(false)
      return
    }
    if (!open || suggestions.length === 0) {
      if (e.key === "Enter") scrollToResults()
      return
    }
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setHighlight((i) => (i + 1) % suggestions.length)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setHighlight((i) => (i <= 0 ? suggestions.length - 1 : i - 1))
    } else if (e.key === "Enter") {
      e.preventDefault()
      if (highlight < 0) {
        // Nothing picked → treat Enter as "show me everything".
        scrollToResults()
      } else {
        // Focus stays in the input, so the highlighted <Link> never receives the
        // key — navigate explicitly.
        setOpen(false)
        router.push(`/calculator/${suggestions[highlight].slug}`)
      }
    }
  }

  const getTitle = (c: CalculatorMeta) => (locale === "uz" ? c.titleUz : c.titleRu)
  const getDescription = (c: CalculatorMeta) => (locale === "uz" ? c.descriptionUz : c.descriptionRu)
  const getCategoryName = (id: string) => {
    if (id === "all") return t("category_all")
    const cat = CATEGORIES[id as CategoryId]
    return locale === "uz" ? cat.nameUz : cat.nameRu
  }

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 dark:from-emerald-900 dark:via-emerald-950 dark:to-teal-950">
        {/* The blurred blobs need clipping, but the section must NOT clip — the
            search dropdown hangs below the hero and overflow-hidden here would
            cut it off mid-list. So the decorative layer clips itself. */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 uzbek-pattern opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

          {/* Decorative elements */}
          <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
          <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />
          <div className="absolute top-40 right-1/4 h-48 w-48 rounded-full bg-teal-300/10 blur-2xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="text-center max-w-3xl mx-auto">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge
                variant="secondary"
                className="bg-white/15 text-white border-white/20 backdrop-blur-sm px-4 py-1.5 text-sm font-medium mb-6"
              >
                <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                {locale === "uz" ? `${CALCULATORS.length} ta bepul kalkulyator` : `${CALCULATORS.length} бесплатных калькуляторов`}
              </Badge>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight"
            >
              {t("hero_title")}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 text-lg sm:text-xl text-emerald-100/90 max-w-2xl mx-auto leading-relaxed"
            >
              {t("hero_description")}
            </motion.p>

            {/* Search */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 max-w-xl mx-auto"
            >
              <div className="relative group" ref={searchBoxRef}>
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/60 group-focus-within:text-emerald-600 transition-colors z-10" />
                <Input
                  type="text"
                  placeholder={t("hero_search_placeholder")}
                  aria-label={t("hero_search_placeholder").replace(/\.+$/, "")}
                  value={search}
                  onChange={(e) => {
                    // Reopen and reset the cursor whenever the query changes.
                    setSearch(e.target.value)
                    setOpen(e.target.value.trim().length > 0)
                    setHighlight(-1)
                  }}
                  onKeyDown={onSearchKeyDown}
                  onFocus={() => search.trim() && setOpen(true)}
                  // Clicking an already-focused input fires no focus event, so
                  // after Escape the list would stay shut until the next keystroke.
                  onClick={() => search.trim() && setOpen(true)}
                  role="combobox"
                  aria-expanded={open && search.trim().length > 0}
                  aria-controls="hero-search-results"
                  aria-autocomplete="list"
                  aria-activedescendant={highlight >= 0 ? `hero-search-opt-${highlight}` : undefined}
                  className="w-full h-14 pl-12 pr-4 text-base rounded-2xl bg-background/95 backdrop-blur-sm border-white/20 shadow-xl shadow-black/10 focus:border-emerald-400 focus:ring-emerald-400/20 placeholder:text-muted-foreground/50"
                />

                {/* z-[45] clears the fixed "Убрать рекламу" bar (z-40) in the
                    apps — an open suggestion list is a transient overlay the
                    user just asked for and must win — while staying under the
                    cookie/install banners (z-50). */}
                {open && search.trim() && (
                  <div
                    id="hero-search-results"
                    role="listbox"
                    className="absolute left-0 right-0 top-full z-[45] mt-2 max-h-[min(60vh,26rem)] overflow-y-auto rounded-2xl border border-border bg-popover text-left shadow-2xl"
                  >
                    {suggestions.length === 0 ? (
                      <p className="px-4 py-3 text-sm text-muted-foreground">
                        {locale === "uz" ? "Hech narsa topilmadi" : "Ничего не найдено"}
                      </p>
                    ) : (
                      <>
                        {suggestions.map((c, i) => (
                          <Link
                            key={c.slug}
                            href={`/calculator/${c.slug}`}
                            id={`hero-search-opt-${i}`}
                            role="option"
                            aria-selected={i === highlight}
                            onMouseEnter={() => setHighlight(i)}
                            onClick={() => setOpen(false)}
                            className={`flex items-center gap-3 px-4 py-3 transition-colors ${
                              i === highlight ? "bg-accent" : "hover:bg-accent/60"
                            }`}
                          >
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-medium text-foreground">
                                {getTitle(c)}
                              </span>
                              <span className="block truncate text-xs text-muted-foreground">
                                {getCategoryName(c.category)}
                              </span>
                            </span>
                            <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                          </Link>
                        ))}
                        {filteredCalculators.length > suggestions.length && (
                          <button
                            type="button"
                            onClick={scrollToResults}
                            className="w-full border-t border-border px-4 py-2.5 text-center text-xs font-medium text-emerald-700 transition-colors hover:bg-accent dark:text-emerald-400"
                          >
                            {locale === "uz"
                              ? `Barcha ${filteredCalculators.length} ta natijani ko'rish`
                              : `Показать все ${filteredCalculators.length}`}
                          </button>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
            preserveAspectRatio="none"
          >
            <path
              d="M0 56V20C240 4 480 0 720 8C960 16 1200 36 1440 20V56H0Z"
              className="fill-background"
            />
          </svg>
        </div>
      </section>

      {/* Обычный калькулятор на главной: по запросам «калькулятор», «kalkulyator»,
          «онлайн калькулятор» Google ведёт на главную (~100 тыс. показов за 90 дней, 12.2026),
          а люди ищут именно арифметический калькулятор. */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mx-auto max-w-md rounded-2xl border border-border bg-card p-4 sm:p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground mb-3 text-center">
            {locale === "uz" ? "Onlayn kalkulyator" : "Калькулятор онлайн"}
          </h2>
          <BasicCalculator />
        </div>
      </section>

      {/* Server-rendered rich intro: trust signals, featured calculators, recent updates, methodology */}
      {richIntro}

      {/* Category Filter */}
      <section className="relative -mt-2 pb-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
            <button
              onClick={() => setActiveCategory("all")}
              className={`shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                activeCategory === "all"
                  ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/25"
                  : "bg-card text-muted-foreground border-border hover:bg-accent hover:text-foreground"
              }`}
            >
              <Calculator className="h-4 w-4" />
              {t("category_all")}
              <span className="ml-1 text-xs opacity-70">{CALCULATORS.length}</span>
            </button>

            {(Object.keys(CATEGORIES) as CategoryId[]).map((catId) => {
              const Icon = CATEGORY_ICONS[catId]
              const count = CALCULATORS.filter((c) => c.category === catId).length
              return (
                <button
                  key={catId}
                  onClick={() => setActiveCategory(catId)}
                  className={`shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                    activeCategory === catId
                      ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/25"
                      : "bg-card text-muted-foreground border-border hover:bg-accent hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {getCategoryName(catId)}
                  <span className="ml-1 text-xs opacity-70">{count}</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Calculator Grid */}
      <section className="py-8 pb-20" ref={resultsRef}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Results count */}
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {locale === "uz"
                ? `${filteredCalculators.length} ta kalkulyator topildi`
                : `Найдено ${filteredCalculators.length} калькуляторов`}
            </p>
          </div>

          {filteredCalculators.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
                <Search className="h-7 w-7 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-1">
                {locale === "uz" ? "Hech narsa topilmadi" : "Ничего не найдено"}
              </h3>
              <p className="text-sm text-muted-foreground max-w-md">
                {locale === "uz"
                  ? "Qidiruv so'rovingizni o'zgartirib ko'ring"
                  : "Попробуйте изменить поисковый запрос"}
              </p>
            </div>
          ) : (
            <div
              key={`${activeCategory}-${search}`}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            >
              {filteredCalculators.map((calc, index) => {
                const cat = CATEGORIES[calc.category]
                const CatIcon = CATEGORY_ICONS[calc.category]
                const localizedSlug = getSlugByLocale(calc.slug, locale)

                return (
                  <LazyCalculatorCard key={calc.slug} index={index}>
                    <Link
                      href={`/calculator/${localizedSlug}`}
                      className="group block h-full"
                    >
                      <div className="relative h-full rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
                        {/* Priority indicator */}
                        {calc.priority === 1 && (
                          <div className="absolute top-3 right-3">
                            <div className="h-2 w-2 rounded-full bg-amber-400 shadow-sm shadow-amber-400/50" />
                          </div>
                        )}

                        {/* Icon */}
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${cat.color} dark:bg-opacity-20 mb-4 transition-transform group-hover:scale-110`}
                        >
                          <CatIcon className={`h-5 w-5 ${cat.iconColor}`} />
                        </div>

                        {/* Title */}
                        <h3 className="font-semibold text-foreground mb-1.5 leading-tight group-hover:text-primary transition-colors">
                          {getTitle(calc)}
                        </h3>

                        {/* Description */}
                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">
                          {getDescription(calc)}
                        </p>

                        {/* Footer */}
                        <div className="flex items-center justify-between mt-auto pt-3 border-t border-border/50">
                          <Badge variant="secondary" className="text-xs font-medium">
                            {getCategoryName(calc.category)}
                          </Badge>
                          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                        </div>
                      </div>
                    </Link>
                  </LazyCalculatorCard>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
