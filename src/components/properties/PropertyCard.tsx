import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { categoryGradient } from '../../data/properties'
import type { Property } from '../../types/properties'
import { formatPrice, getPropertySpecs, getPropertyTitle } from '../../utils/propertySpecs'

interface PropertyCardProps {
  property: Property
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const { t } = useTranslation()
  const specs = getPropertySpecs(property, 'card', t)
  const title = getPropertyTitle(property, t)

  return (
    <Link
      to={`/imoveis/${property.id}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl dark:border-white/10 dark:bg-[#0f2033]"
    >
      <div className="relative flex h-48 flex-col justify-between overflow-hidden p-6 text-white">
        <div
          className="absolute inset-0 transition duration-700 group-hover:scale-105"
          style={{ background: categoryGradient[property.category] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

        <div className="relative flex items-center justify-between gap-2">
          <span className="rounded-full bg-white/20 px-3.5 py-1 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm">
            {t(`cats.${property.category}`)}
          </span>
        </div>

        <div className="relative font-display text-3xl font-medium">
          {formatPrice(property.price)}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-6 p-6">
        <div className="flex flex-col gap-1.5">
          <h2 className="font-display text-2xl font-medium leading-snug text-ink dark:text-white">
            {title}
          </h2>
          <p className="text-sm text-slate dark:text-white/70">
            {property.parish}, {property.council} · {property.district}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-4 text-sm dark:border-white/10">
          {specs.map(spec => (
            <div key={spec.key} className="flex flex-col">
              <dt className="text-xs text-slate dark:text-white/60">{spec.label}</dt>
              <dd className="font-semibold text-ink dark:text-white">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex items-center justify-between border-t border-line pt-4 text-sm font-semibold text-brand dark:border-white/10 dark:text-gold">
          <span>{t('propertiesPage.viewDetails')}</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </div>
      </div>
    </Link>
  )
}
