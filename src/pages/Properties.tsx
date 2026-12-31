import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { categoryGradient, properties, type Category } from '../data/properties'
import FavoriteButton from '../components/FavoriteButton'

const categories: Category[] = ['Moradia', 'Terreno', 'Apartamento', 'Ruina']
const districts = [...new Set(properties.map(property => property.district))].sort()
type ViewMode = 'cards' | 'list'
const parseNumericInput = (value: string) => Number(value.replace(/\D/g, ''))
const formatNumericInput = (value: string) => value.replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

export default function Properties() {
  const { t, i18n } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const [advancedFiltersOpen, setAdvancedFiltersOpen] = useState(false)
  const [district, setDistrict] = useState('')
  const [council, setCouncil] = useState('')
  const [parish, setParish] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [minArea, setMinArea] = useState('')
  const [maxArea, setMaxArea] = useState('')
  const [selectedTypologies, setSelectedTypologies] = useState<string[]>([])
  const [elevatorOnly, setElevatorOnly] = useState(false)
  const [parkingOnly, setParkingOnly] = useState(false)
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
  const [sortBy, setSortBy] = useState('recommended')
  const [sortMenuOpen, setSortMenuOpen] = useState(false)
  const [viewMode, setViewMode] = useState<ViewMode>('cards')
  const sortMenuRef = useRef<HTMLDivElement>(null)
  const sortTriggerRef = useRef<HTMLButtonElement>(null)
  const filtersTriggerRef = useRef<HTMLButtonElement>(null)
  const filtersCloseRef = useRef<HTMLButtonElement>(null)
  const locale = i18n.language === 'en' ? 'en-US' : 'pt-PT'
  const typologies = ['T0', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6']
  const councils = [...new Set(properties
    .filter(property => !district || property.district === district)
    .map(property => property.council))].sort((a, b) => a.localeCompare(b, locale))
  const parishes = [...new Set(properties
    .filter(property => (!district || property.district === district) && (!council || property.council === council))
    .map(property => property.parish))].sort((a, b) => a.localeCompare(b, locale))
  const availableFeatures = [...new Set(properties.flatMap(property => property.features ?? []))]
    .sort((a, b) => a.localeCompare(b, locale))
  const selectedCategories = new Set(
    searchParams.getAll('cat').filter((category): category is Category =>
      categories.includes(category as Category),
    ),
  )
  const visibleProperties = properties
    .filter(property => !selectedCategories.size || selectedCategories.has(property.category))
    .filter(property => !district || property.district === district)
    .filter(property => !council || property.council === council)
    .filter(property => !parish || property.parish === parish)
    .filter(property => !minPrice || property.price >= parseNumericInput(minPrice))
    .filter(property => !maxPrice || property.price <= parseNumericInput(maxPrice))
    .filter(property => !minArea || property.area >= parseNumericInput(minArea))
    .filter(property => !maxArea || property.area <= parseNumericInput(maxArea))
    .filter(property => !selectedTypologies.length || selectedTypologies.includes(property.typology))
    .filter(property => !elevatorOnly || property.elevator === true)
    .filter(property => !parkingOnly || property.parking === true)
    .filter(property => selectedFeatures.every(feature => property.features?.includes(feature)))
    .sort((a, b) => {
      if (sortBy === 'priceAsc') return a.price - b.price
      if (sortBy === 'priceDesc') return b.price - a.price
      if (sortBy === 'areaDesc') return b.area - a.area
      if (sortBy === 'typology') {
        if (!a.typology) return b.typology ? 1 : 0
        if (!b.typology) return -1
        return a.typology.localeCompare(b.typology, locale)
      }
      return String(a.id).localeCompare(String(b.id), locale, { numeric: true })
    })
  const formatPrice = (price: number) => new Intl.NumberFormat(locale, {
    style: 'currency', currency: 'EUR', maximumFractionDigits: 0,
  }).format(price)
  const inputStyle = 'min-h-12 w-full rounded-lg border border-line bg-white px-3 text-base text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-white/15 dark:bg-[#12243a] dark:text-white dark:focus:border-gold dark:focus:ring-gold/20'
  const sortOptions = [
    { value: 'recommended', label: t('properties.recommended') },
    { value: 'priceAsc', label: t('properties.priceLow') },
    { value: 'priceDesc', label: t('properties.priceHigh') },
    { value: 'typology', label: t('properties.typologySort') },
    { value: 'areaDesc', label: t('properties.areaHigh') },
  ]
  const clearFilters = () => {
    setDistrict('')
    setCouncil('')
    setParish('')
    setMinPrice('')
    setMaxPrice('')
    setMinArea('')
    setMaxArea('')
    setSelectedTypologies([])
    setElevatorOnly(false)
    setParkingOnly(false)
    setSelectedFeatures([])
    setSearchParams({})
  }
  const closeAdvancedFilters = () => {
    setAdvancedFiltersOpen(false)
    filtersTriggerRef.current?.focus()
  }

  useEffect(() => {
    if (!sortMenuOpen) return

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!sortMenuRef.current?.contains(event.target as Node)) setSortMenuOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [sortMenuOpen])

  useEffect(() => {
    if (!advancedFiltersOpen) return

    filtersCloseRef.current?.focus()
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeAdvancedFilters()
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [advancedFiltersOpen])

  return (
    <section className="min-h-[70vh] px-[6vw] pb-24 pt-36">
      <div className="mb-10 flex flex-col items-center gap-7 text-center">
        <div>
          <h1 className="font-display text-5xl font-medium">{t('properties.title')}</h1>
          <p className="mt-3 text-slate">{visibleProperties.length} {t('properties.results')}</p>
        </div>
        <div role="group" aria-label={t('properties.category')} className="flex flex-wrap gap-2">
          {categories.map(category => {
            const isSelected = selectedCategories.has(category)
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  const nextCategories = new Set(selectedCategories)
                  if (isSelected) nextCategories.delete(category)
                  else nextCategories.add(category)

                  const nextSearchParams = new URLSearchParams(searchParams)
                  nextSearchParams.delete('cat')
                  nextCategories.forEach(value => nextSearchParams.append('cat', value))
                  setSearchParams(nextSearchParams)
                }}
                className={`min-h-11 rounded-lg border px-4 text-sm font-semibold transition-colors ${isSelected
                  ? 'border-navy-800 bg-navy-800 text-white dark:border-gold dark:bg-gold dark:text-navy-900'
                  : 'border-line bg-white text-ink hover:border-brand dark:border-white/15 dark:bg-[#12243a] dark:text-white dark:hover:border-gold'
                  }`}
              >
                {t(`cats.${category}`)}
              </button>
            )
          })}
        </div>
        {!advancedFiltersOpen && (
          <div className="flex w-full flex-wrap items-end justify-center gap-3">
            <label className="flex w-full max-w-[220px] flex-col gap-2 text-left text-sm font-semibold">
              {t('properties.district')}
              <select value={district} onChange={event => {
                setDistrict(event.target.value)
                setCouncil('')
                setParish('')
              }} className={inputStyle}>
                <option value="">{t('properties.allDistricts')}</option>
                {districts.map(value => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
            <label className="flex w-full max-w-[190px] flex-col gap-2 text-left text-sm font-semibold">
              {t('properties.minPrice')}
              <span className="relative block">
                <input type="text" inputMode="numeric" value={minPrice} onChange={event => setMinPrice(event.target.value.replace(/\D/g, ''))} onBlur={event => setMinPrice(formatNumericInput(event.target.value))} className={`${inputStyle} pr-12 tabular-nums`} />
                <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-base font-semibold text-slate">€</span>
              </span>
            </label>
            <label className="flex w-full max-w-[190px] flex-col gap-2 text-left text-sm font-semibold">
              {t('properties.maxPrice')}
              <span className="relative block">
                <input type="text" inputMode="numeric" value={maxPrice} onChange={event => setMaxPrice(event.target.value.replace(/\D/g, ''))} onBlur={event => setMaxPrice(formatNumericInput(event.target.value))} className={`${inputStyle} pr-12 tabular-nums`} />
                <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-base font-semibold text-slate">€</span>
              </span>
            </label>
            <button
              ref={filtersTriggerRef}
              type="button"
              aria-expanded={false}
              aria-controls="advanced-property-filters"
              onClick={() => setAdvancedFiltersOpen(true)}
              className="min-h-12 rounded-lg border border-line bg-white px-4 font-semibold hover:border-brand dark:border-white/15 dark:bg-[#12243a] dark:hover:border-gold"
            >
              {t('properties.moreFilters')}
            </button>
          </div>
        )}
      </div>

      <div className={`mx-auto grid max-w-[1480px] gap-8 ${advancedFiltersOpen ? 'lg:grid-cols-[19rem_minmax(0,1fr)]' : ''}`}>
        {advancedFiltersOpen && (
          <aside
            id="advanced-property-filters"
            aria-labelledby="advanced-property-filters-title"
            className="flex flex-col self-start rounded-lg border border-line bg-white text-left dark:border-white/10 dark:bg-[#12243a] lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4 dark:border-white/10">
              <h2 id="advanced-property-filters-title" className="font-display text-2xl font-semibold">{t('properties.moreFilters')}</h2>
              <button ref={filtersCloseRef} type="button" onClick={closeAdvancedFilters} className="min-h-11 rounded-lg border border-line px-3 text-sm font-semibold hover:border-brand dark:border-white/15 dark:hover:border-gold">
                {t('properties.closeFilters')}
              </button>
            </div>
            <div className="space-y-7 p-5">
              <label className="flex flex-col gap-2 text-sm font-semibold">
                {t('properties.district')}
                <select value={district} onChange={event => {
                  setDistrict(event.target.value)
                  setCouncil('')
                  setParish('')
                }} className={inputStyle}>
                  <option value="">{t('properties.allDistricts')}</option>
                  {districts.map(value => <option key={value} value={value}>{value}</option>)}
                </select>
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold">
                {t('properties.council')}
                <select value={council} onChange={event => {
                  setCouncil(event.target.value)
                  setParish('')
                }} className={inputStyle}>
                  <option value="">{t('properties.allCouncils')}</option>
                  {councils.map(value => <option key={value} value={value}>{value}</option>)}
                </select>
              </label>
              <label className="flex flex-col gap-2 text-sm font-semibold">
                {t('properties.parish')}
                <select value={parish} onChange={event => setParish(event.target.value)} className={inputStyle}>
                  <option value="">{t('properties.allParishes')}</option>
                  {parishes.map(value => <option key={value} value={value}>{value}</option>)}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-2 text-sm font-semibold">
                  {t('properties.minPrice')}
                  <span className="relative block">
                    <input type="text" inputMode="numeric" value={minPrice} onChange={event => setMinPrice(event.target.value.replace(/\D/g, ''))} onBlur={event => setMinPrice(formatNumericInput(event.target.value))} className={`${inputStyle} pr-10 tabular-nums`} />
                    <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-base font-semibold text-slate">€</span>
                  </span>
                </label>
                <label className="flex flex-col gap-2 text-sm font-semibold">
                  {t('properties.maxPrice')}
                  <span className="relative block">
                    <input type="text" inputMode="numeric" value={maxPrice} onChange={event => setMaxPrice(event.target.value.replace(/\D/g, ''))} onBlur={event => setMaxPrice(formatNumericInput(event.target.value))} className={`${inputStyle} pr-10 tabular-nums`} />
                    <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-base font-semibold text-slate">€</span>
                  </span>
                </label>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-2 text-sm font-semibold">
                  {t('properties.minArea')}
                  <input type="text" inputMode="numeric" value={minArea} onChange={event => setMinArea(event.target.value.replace(/\D/g, ''))} onBlur={event => setMinArea(formatNumericInput(event.target.value))} className={`${inputStyle} tabular-nums`} />
                </label>
                <label className="flex flex-col gap-2 text-sm font-semibold">
                  {t('properties.maxArea')}
                  <input type="text" inputMode="numeric" value={maxArea} onChange={event => setMaxArea(event.target.value.replace(/\D/g, ''))} onBlur={event => setMaxArea(formatNumericInput(event.target.value))} className={`${inputStyle} tabular-nums`} />
                </label>
              </div>
              <fieldset>
                <legend className="mb-3 text-sm font-semibold">{t('properties.typologyFilter')}</legend>
                <div className="grid grid-cols-3 gap-2">
                  {typologies.map(typology => (
                    <label key={typology} className="flex min-h-12 items-center gap-3 rounded-lg border border-line px-3 text-base transition-colors hover:border-brand dark:border-white/15 dark:hover:border-gold">
                      <input
                        type="checkbox"
                        checked={selectedTypologies.includes(typology)}
                        onChange={event => setSelectedTypologies(current => event.target.checked
                          ? [...current, typology]
                          : current.filter(value => value !== typology))}
                        className="size-5 shrink-0 rounded-md accent-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:accent-gold dark:focus-visible:outline-gold"
                      />
                      {typology}
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="mb-3 text-sm font-semibold">{t('properties.features')}</legend>
                <div className="space-y-3">
                  <label className="flex min-h-12 items-center gap-3 text-base">
                    <input type="checkbox" checked={elevatorOnly} onChange={event => setElevatorOnly(event.target.checked)} className="size-5 shrink-0 rounded-md accent-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:accent-gold dark:focus-visible:outline-gold" />
                    {t('properties.elevator')}
                  </label>
                  <label className="flex min-h-12 items-center gap-3 text-base">
                    <input type="checkbox" checked={parkingOnly} onChange={event => setParkingOnly(event.target.checked)} className="size-5 shrink-0 rounded-md accent-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:accent-gold dark:focus-visible:outline-gold" />
                    {t('properties.parking')}
                  </label>
                  {availableFeatures.length ? availableFeatures.map((feature, index) => (
                    <label key={feature} htmlFor={`property-feature-${index}`} className="flex min-h-12 items-center gap-3 text-base">
                      <input
                        id={`property-feature-${index}`}
                        type="checkbox"
                        checked={selectedFeatures.includes(feature)}
                        onChange={event => setSelectedFeatures(current => event.target.checked
                          ? [...current, feature]
                          : current.filter(value => value !== feature))}
                        className="size-5 shrink-0 rounded-md accent-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:accent-gold dark:focus-visible:outline-gold"
                      />
                      {feature}
                    </label>
                  )) : <p className="text-sm text-slate">{t('properties.noFeatures')}</p>}
                </div>
              </fieldset>
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-line p-5 dark:border-white/10">
              <button type="button" onClick={clearFilters} className="min-h-11 px-2 text-sm font-semibold text-brand hover:text-copper dark:text-gold">
                {t('properties.clearFilters')}
              </button>
              <button type="button" onClick={closeAdvancedFilters} className="min-h-11 rounded-lg bg-navy-800 px-5 text-sm font-semibold text-white dark:bg-gold dark:text-navy-900">
                {t('properties.applyFilters')}
              </button>
            </div>
          </aside>
        )}

        <div className="min-w-0">
          <div className={`mx-auto mb-6 flex w-full flex-wrap items-center justify-end gap-3 ${viewMode === 'cards' ? 'max-w-[1112px]' : 'max-w-5xl'}`}>
            <div
              ref={sortMenuRef}
              className="relative"
              onKeyDown={event => {
                if (event.key === 'Escape') {
                  setSortMenuOpen(false)
                  sortTriggerRef.current?.focus()
                }
              }}
            >
              <button
                ref={sortTriggerRef}
                type="button"
                aria-haspopup="menu"
                aria-expanded={sortMenuOpen}
                onClick={() => setSortMenuOpen(open => !open)}
                className="flex min-h-11 items-center gap-2 rounded-lg border border-line bg-white px-3 text-base shadow-sm transition hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-white/15 dark:bg-[#12243a] dark:hover:border-gold dark:focus-visible:outline-gold"
              >
                <span className="font-semibold">{t('properties.sort')}</span>
                <span>{sortOptions.find(option => option.value === sortBy)?.label}</span>
                <span aria-hidden="true" className={`text-brand transition-transform dark:text-gold ${sortMenuOpen ? 'rotate-180' : ''}`}>⌄</span>
              </button>
              {sortMenuOpen && (
                <div role="menu" className="absolute right-0 z-30 mt-2 w-72 rounded-lg border border-line bg-white p-2 text-left shadow-xl dark:border-white/15 dark:bg-[#12243a]">
                  {sortOptions.map(option => (
                    <button
                      key={option.value}
                      type="button"
                      role="menuitemradio"
                      aria-checked={sortBy === option.value}
                      onClick={() => {
                        setSortBy(option.value)
                        setSortMenuOpen(false)
                        sortTriggerRef.current?.focus()
                      }}
                      className={`flex min-h-11 w-full items-center justify-between rounded-md px-3 text-base transition-colors ${sortBy === option.value
                        ? 'bg-cream font-semibold text-navy-800 dark:bg-white/10 dark:text-gold'
                        : 'text-ink hover:bg-cream dark:text-white dark:hover:bg-white/10'
                        }`}
                    >
                      <span>{option.label}</span>
                      {sortBy === option.value && <span aria-hidden="true">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div role="group" aria-label={t('properties.view')} className="flex rounded-lg border border-line bg-white p-1 dark:border-white/15 dark:bg-[#12243a]">
              {(['cards', 'list'] as const).map(mode => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={viewMode === mode}
                  onClick={() => setViewMode(mode)}
                  className={`min-h-10 rounded-md px-3 text-base font-semibold ${viewMode === mode ? 'bg-navy-800 text-white dark:bg-gold dark:text-navy-900' : 'text-slate hover:text-ink dark:hover:text-white'}`}
                >
                  {t(`properties.${mode}`)}
                </button>
              ))}
            </div>
          </div>
          {visibleProperties.length ? (
            <div className={viewMode === 'cards' ? 'mx-auto flex w-full max-w-[1112px] flex-wrap justify-center gap-6' : 'mx-auto flex max-w-5xl flex-col gap-3'}>
          {visibleProperties.map(property => (
            <article
              key={property.id}
              className={`relative w-full ${viewMode === 'cards' ? 'max-w-[260px]' : ''}`}
            >
              <FavoriteButton propertyId={property.id} className="absolute right-3 top-3 z-10" />
              <Link
              to={`/imoveis/${property.id}`}
              className={viewMode === 'cards'
                ? 'group flex w-full max-w-[260px] flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#12243a]'
                : 'group flex overflow-hidden rounded-lg border border-line bg-white transition hover:shadow-lg dark:border-white/10 dark:bg-[#12243a]'}
            >
              <div className={`relative flex items-end overflow-hidden p-6 text-white ${viewMode === 'cards' ? 'aspect-[4/3]' : 'min-h-32 w-32 shrink-0 sm:w-48'}`}>
                <div className="absolute inset-0 transition duration-500 group-hover:scale-105" style={{ background: categoryGradient[property.category] }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="relative font-display text-2xl font-medium">{t(`cats.${property.category}`)}</span>
              </div>
              <div className={viewMode === 'cards'
                ? 'flex min-w-0 flex-1 flex-col gap-3 p-5'
                : 'flex min-w-0 flex-1 flex-col justify-center gap-3 p-5 sm:flex-row sm:items-center sm:justify-between'}>
                <div>
                  <h2 className="text-xl font-semibold">{property.parish}</h2>
                  <p className="mt-1 text-slate">{property.council}, {property.district}</p>
                  <dl className="mt-4 border-t border-line pt-3 dark:border-white/10">
                    <div className="flex min-h-7 items-center justify-between gap-3">
                      <div className="flex items-baseline gap-2">
                        <dt className="text-sm text-slate">{t('properties.area')}</dt>
                        <dd className="font-semibold text-ink dark:text-white">{property.area} m²</dd>
                      </div>
                      {(property.category === 'Moradia' || property.category === 'Apartamento') && property.typology && (
                        <div className="flex items-center gap-2">
                          <dt className="sr-only">{t('properties.typologyFilter')}</dt>
                          <dd className="rounded-full bg-cream px-2.5 py-1 text-sm font-semibold text-brand dark:bg-white/10 dark:text-gold">{property.typology}</dd>
                        </div>
                      )}
                    </div>
                  </dl>
                </div>
                <div className={viewMode === 'cards'
                  ? 'mt-auto flex flex-col items-start gap-2 border-t border-line pt-4 dark:border-white/10'
                  : 'flex items-end justify-between gap-3 border-t border-line pt-4 dark:border-white/10 sm:flex-col sm:items-end sm:border-0 sm:pt-0'}>
                  <span className="whitespace-nowrap font-display text-2xl font-semibold tabular-nums">{formatPrice(property.price)}</span>
                  <span className="text-sm font-semibold text-brand dark:text-gold">{t('properties.view')} →</span>
                </div>
              </div>
              </Link>
            </article>
          ))}
            </div>
          ) : (
            <p className="border-t border-line py-8 text-slate">{t('properties.noResults')}</p>
          )}
        </div>
      </div>
    </section>
  )
}