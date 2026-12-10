import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { categoryGradient } from '../types/properties'
import type { Category } from '../types/properties'
import { useProperties } from '../hooks/useProperties'
import PropertyCard from '../components/properties/PropertyCard'
import AuthModal from '../components/AuthModal'

const CATEGORIES = Object.keys(categoryGradient) as Category[]
const PAGE_SIZE = 12

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'area-desc'

const SORT_PARAM_MAP: Record<SortOption, string | undefined> = {
  featured: undefined,
  'price-asc': 'price:asc',
  'price-desc': 'price:desc',
  'area-desc': 'area:desc',
}

function isValidCategory(value: string | null): value is Category {
  return value !== null && CATEGORIES.includes(value as Category)
}

export default function Properties() {
  const { t } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortOption>('featured')
  const [page, setPage] = useState(1)
  const [authModalOpen, setAuthModalOpen] = useState(false)

  const rawCat = searchParams.get('cat')
  const activeCategory = isValidCategory(rawCat) ? rawCat : null

  const { properties, loading, error, isAuthError, refetch } = useProperties({
    category: activeCategory,
    page,
    size: PAGE_SIZE,
    sort: SORT_PARAM_MAP[sort],
  })

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return properties

    return properties.filter(p =>
      [p.title, p.district, p.council, p.parish, p.typology, p.landType]
        .filter(Boolean)
        .some(field => field!.toLowerCase().includes(normalized)),
    )
  }, [properties, query])

  const selectCategory = (cat: Category | null) => {
    const next = new URLSearchParams(searchParams)
    if (cat) next.set('cat', cat)
    else next.delete('cat')
    setPage(1)
    setSearchParams(next)
  }

  const handleSortChange = (nextSort: SortOption) => {
    setSort(nextSort)
    setPage(1)
  }

  const clearFilters = () => {
    setQuery('')
    setSort('featured')
    selectCategory(null)
  }

  const pillBase =
    'rounded-full px-5 py-2.5 text-sm font-semibold transition cursor-pointer'
  const pillActive = 'bg-navy-800 text-white dark:bg-gold dark:text-navy-800'
  const pillIdle =
    'border border-line bg-white text-ink hover:border-brand dark:border-white/15 dark:bg-[#0f2033] dark:text-white dark:hover:border-gold'

  return (
    <>
      <section className="flex flex-col gap-10 px-[6vw] pb-24 pt-36">
        <header className="flex flex-col gap-4">
          <div className="text-sm font-semibold tracking-[.2em] text-copper uppercase dark:text-gold">
            {t('propertiesPage.kicker')}
          </div>
          <h1 className="font-display text-5xl font-medium leading-[1.08] text-ink dark:text-white md:text-6xl">
            {activeCategory ? t(`cats.${activeCategory}`) : t('propertiesPage.title')}
          </h1>
          <p className="max-w-2xl text-lg text-slate dark:text-white/75">
            {t('propertiesPage.subtitle')}
          </p>
        </header>

        <div className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-6 dark:border-white/10 dark:bg-[#0f2033]">
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => selectCategory(null)}
              className={`${pillBase} ${activeCategory === null ? pillActive : pillIdle}`}
            >
              {t('propertiesPage.all')}
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => selectCategory(cat)}
                className={`${pillBase} ${activeCategory === cat ? pillActive : pillIdle}`}
              >
                {t(`cats.${cat}`)}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4 dark:border-white/10">
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={t('propertiesPage.searchPlaceholder')}
              className="min-w-[240px] flex-1 rounded-xl border border-line bg-cream px-4 py-3 text-sm text-ink placeholder:text-slate focus:border-brand focus:outline-none dark:border-white/15 dark:bg-[#0b1826] dark:text-white dark:placeholder:text-white/50"
            />

            <div className="flex items-center gap-3">
              <label
                htmlFor="sort-select"
                className="text-sm font-medium text-slate dark:text-white/70"
              >
                {t('propertiesPage.sortLabel')}
              </label>
              <select
                id="sort-select"
                value={sort}
                onChange={e => handleSortChange(e.target.value as SortOption)}
                className="rounded-xl border border-line bg-cream px-4 py-3 text-sm font-medium text-ink focus:border-brand focus:outline-none dark:border-white/15 dark:bg-[#0b1826] dark:text-white"
              >
                <option value="featured">{t('propertiesPage.sortDefault')}</option>
                <option value="price-asc">{t('propertiesPage.sortPriceAsc')}</option>
                <option value="price-desc">{t('propertiesPage.sortPriceDesc')}</option>
                <option value="area-desc">{t('propertiesPage.sortAreaDesc')}</option>
              </select>
            </div>
          </div>
        </div>

        <div className="text-sm font-medium text-slate dark:text-white/70">
          {loading
            ? t('propertiesPage.loading')
            : t('propertiesPage.resultsCount', { count: filtered.length })}
        </div>

        {loading ? (
          <div className="grid gap-7 [grid-template-columns:repeat(auto-fill,minmax(300px,1fr))]">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-[420px] animate-pulse rounded-3xl border border-line bg-white/70 dark:border-white/10 dark:bg-[#0f2033]/70"
              />
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-line bg-white px-6 py-16 text-center dark:border-white/10 dark:bg-[#0f2033]">
            <h2 className="font-display text-3xl font-medium text-ink dark:text-white">
              {isAuthError
                ? t('propertiesPage.authRequiredTitle')
                : t('propertiesPage.errorTitle')}
            </h2>
            <p className="max-w-md text-slate dark:text-white/70">
              {isAuthError ? t('propertiesPage.authRequiredText') : error}
            </p>
            {isAuthError ? (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="mt-2 rounded-full bg-gold px-7 py-3 font-semibold text-navy-800"
              >
                {t('propertiesPage.loginAction')}
              </button>
            ) : (
              <button
                type="button"
                onClick={refetch}
                className="mt-2 rounded-full bg-gold px-7 py-3 font-semibold text-navy-800"
              >
                {t('propertiesPage.retry')}
              </button>
            )}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-line bg-white px-6 py-16 text-center dark:border-white/10 dark:bg-[#0f2033]">
            <h2 className="font-display text-3xl font-medium text-ink dark:text-white">
              {t('propertiesPage.emptyTitle')}
            </h2>
            <p className="max-w-md text-slate dark:text-white/70">
              {t('propertiesPage.emptyText')}
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-2 rounded-full bg-gold px-7 py-3 font-semibold text-navy-800"
            >
              {t('propertiesPage.clearFilters')}
            </button>
          </div>
        ) : (
          <>
            <div className="grid gap-7 [grid-template-columns:repeat(auto-fill,minmax(300px,1fr))]">
              {filtered.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            {(page > 1 || properties.length === PAGE_SIZE) && (
              <div className="flex items-center justify-center gap-4 pt-4">
                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink disabled:opacity-40 dark:border-white/15 dark:bg-[#0f2033] dark:text-white"
                >
                  {t('propertiesPage.prevPage')}
                </button>
                <span className="text-sm font-medium text-slate dark:text-white/75">
                  {t('propertiesPage.pageIndicator', { page })}
                </span>
                <button
                  type="button"
                  disabled={properties.length < PAGE_SIZE}
                  onClick={() => setPage(p => p + 1)}
                  className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink disabled:opacity-40 dark:border-white/15 dark:bg-[#0f2033] dark:text-white"
                >
                  {t('propertiesPage.nextPage')}
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {authModalOpen && <AuthModal onClose={() => setAuthModalOpen(false)} />}
    </>
  )
}
