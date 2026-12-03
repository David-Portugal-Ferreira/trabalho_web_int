import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { categoryGradient } from '../data/properties'
import { useProperty } from '../hooks/useProperties'
import {
  formatLocation,
  formatPrice,
  getPropertySpecs,
  getPropertyTitle,
} from '../utils/propertySpecs'
import AuthModal from '../components/AuthModal'

export default function PropertyDetail() {
  const { id } = useParams()
  const { t } = useTranslation()
  const [authModalOpen, setAuthModalOpen] = useState(false)

  const { property, loading, error, isAuthError, isNotFound, refetch } = useProperty(id)

  if (loading) {
    return (
      <section className="flex flex-col gap-8 px-[6vw] pb-24 pt-36">
        <div className="h-64 animate-pulse rounded-3xl bg-white/70 dark:bg-[#0f2033]/70" />
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="h-80 animate-pulse rounded-3xl bg-white/70 lg:col-span-2 dark:bg-[#0f2033]/70" />
          <div className="h-64 animate-pulse rounded-3xl bg-white/70 dark:bg-[#0f2033]/70" />
        </div>
      </section>
    )
  }

  if (isAuthError) {
    return (
      <>
        <section className="flex min-h-[70vh] flex-col items-center justify-center gap-5 px-[6vw] pb-24 pt-36 text-center">
          <h1 className="font-display text-4xl font-medium text-ink dark:text-white md:text-5xl">
            {t('propertiesPage.authRequiredTitle')}
          </h1>
          <p className="max-w-md text-slate dark:text-white/75">
            {t('propertiesPage.authRequiredText')}
          </p>
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="mt-2 rounded-full bg-gold px-8 py-3.5 font-semibold text-navy-800"
          >
            {t('propertiesPage.loginAction')}
          </button>
        </section>
        {authModalOpen && <AuthModal onClose={() => setAuthModalOpen(false)} />}
      </>
    )
  }

  if (error && !isNotFound) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center gap-5 px-[6vw] pb-24 pt-36 text-center">
        <h1 className="font-display text-4xl font-medium text-ink dark:text-white md:text-5xl">
          {t('propertyDetail.errorTitle')}
        </h1>
        <p className="max-w-md text-slate dark:text-white/75">{error}</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={refetch}
            className="rounded-full bg-gold px-8 py-3.5 font-semibold text-navy-800"
          >
            {t('propertyDetail.retry')}
          </button>
          <Link
            to="/imoveis"
            className="rounded-full border border-line px-8 py-3.5 font-semibold text-ink dark:border-white/15 dark:text-white"
          >
            {t('propertyDetail.back')}
          </Link>
        </div>
      </section>
    )
  }

  if (!property) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center gap-5 px-[6vw] pb-24 pt-36 text-center">
        <h1 className="font-display text-4xl font-medium text-ink dark:text-white md:text-5xl">
          {t('propertyDetail.notFoundTitle')}
        </h1>
        <p className="max-w-md text-slate dark:text-white/75">
          {t('propertyDetail.notFoundText')}
        </p>
        <Link
          to="/imoveis"
          className="mt-2 rounded-full bg-gold px-8 py-3.5 font-semibold text-navy-800"
        >
          {t('propertyDetail.back')}
        </Link>
      </section>
    )
  }

  const title = getPropertyTitle(property, t)
  const specs = getPropertySpecs(property, 'detail', t)
  const locationText = formatLocation(property)

  return (
    <article className="pb-24 pt-28">
      <div
        className="relative px-[6vw] py-16 text-white md:py-24"
        style={{ background: categoryGradient[property.category] }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-black/15" />

        <div className="relative flex flex-col gap-6">
          <Link
            to={`/imoveis?cat=${property.category}`}
            className="self-start rounded-full border border-white/30 bg-black/20 px-4 py-2 text-sm font-semibold backdrop-blur-sm transition hover:bg-black/35"
          >
            ← {t('propertyDetail.back')}
          </Link>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex max-w-3xl flex-col gap-3">
              <span className="self-start rounded-full bg-white/20 px-4 py-1 text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
                {t(`cats.${property.category}`)}
              </span>
              <h1 className="font-display text-4xl font-medium leading-[1.08] md:text-6xl">
                {title}
              </h1>
              {locationText && <p className="text-lg opacity-90">{locationText}</p>}
            </div>

            <div className="rounded-2xl bg-navy-900/75 px-7 py-5 backdrop-blur-md">
              <div className="font-display text-4xl font-medium text-gold md:text-5xl">
                {formatPrice(property.price)}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-10 px-[6vw] pt-14 lg:grid-cols-3">
        <div className="flex flex-col gap-10 lg:col-span-2">
          {property.description && (
            <section className="flex flex-col gap-4 rounded-3xl border border-line bg-white p-8 dark:border-white/10 dark:bg-[#0f2033]">
              <h2 className="font-display text-3xl font-medium text-ink dark:text-white">
                {t('propertyDetail.aboutTitle')}
              </h2>
              <p className="text-base leading-relaxed text-slate dark:text-white/80">
                {property.description}
              </p>
            </section>
          )}

          {specs.length > 0 && (
            <section className="flex flex-col gap-6 rounded-3xl border border-line bg-white p-8 dark:border-white/10 dark:bg-[#0f2033]">
              <h2 className="font-display text-3xl font-medium text-ink dark:text-white">
                {t('propertyDetail.specsTitle')}
              </h2>
              <dl className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                {specs.map(spec => (
                  <div
                    key={spec.key}
                    className="flex flex-col gap-1 border-t-2 border-brand pt-4 dark:border-gold"
                  >
                    <dt className="text-xs font-semibold tracking-wider text-slate uppercase dark:text-white/60">
                      {spec.label}
                    </dt>
                    <dd className="font-display text-2xl font-medium text-ink dark:text-white">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {property.features && property.features.length > 0 && (
            <section className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-8 dark:border-white/10 dark:bg-[#0f2033]">
              <h2 className="font-display text-3xl font-medium text-ink dark:text-white">
                {t('propertyDetail.featuresTitle')}
              </h2>
              <div className="flex flex-wrap gap-3">
                {property.features.map(feature => (
                  <span
                    key={feature}
                    className="rounded-full border border-line bg-cream px-4 py-2 text-sm font-medium text-ink dark:border-white/15 dark:bg-[#0b1826] dark:text-white"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="flex flex-col gap-6">
          {locationText && (
            <div className="flex flex-col gap-3 rounded-3xl border border-line bg-white p-7 dark:border-white/10 dark:bg-[#0f2033]">
              <div className="text-xs font-semibold tracking-wider text-slate uppercase dark:text-white/60">
                {t('propertyDetail.locationLabel')}
              </div>
              <div className="font-display text-2xl font-medium text-ink dark:text-white">
                {property.parish || property.council || property.district}
              </div>
              <div className="text-sm text-slate dark:text-white/75">
                {[property.council, property.district].filter(Boolean).join(', ')}
              </div>
            </div>
          )}

          <div className="flex flex-col gap-4 rounded-3xl bg-navy-800 p-8 text-white">
            <h2 className="font-display text-3xl font-medium leading-tight">
              {t('propertyDetail.contactTitle')}
            </h2>
            <p className="text-sm leading-relaxed opacity-90">
              {t('propertyDetail.contactText')}
            </p>
            <Link
              to="/#contactos"
              className="mt-2 self-start rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy-800 shadow-lg"
            >
              {t('propertyDetail.contactCta')}
            </Link>
          </div>
        </aside>
      </div>
    </article>
  )
}
