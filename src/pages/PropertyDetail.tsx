import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { categoryGradient, properties } from '../data/properties'
import FavoriteButton from '../components/FavoriteButton'

export default function PropertyDetail() {
  const { t, i18n } = useTranslation()
  const { id } = useParams()
  const [selectedPhoto, setSelectedPhoto] = useState(0)
  const property = properties.find(item => String(item.id) === id)

  useEffect(() => setSelectedPhoto(0), [id])

  if (!property) {
    return (
      <section className="min-h-[60vh] px-[6vw] pb-24 pt-40">
        <h1 className="font-display text-4xl font-medium">{t('properties.notFound')}</h1>
        <Link to="/imoveis" className="mt-6 inline-block font-semibold text-brand dark:text-gold">{t('properties.back')} →</Link>
      </section>
    )
  }

  const locale = i18n.language === 'en' ? 'en-US' : 'pt-PT'
  const price = new Intl.NumberFormat(locale, {
    style: 'currency', currency: 'EUR', maximumFractionDigits: 0,
  }).format(property.price)
  const title = property.title || `${t(`cats.${property.category}`)}${property.typology ? ` ${property.typology}` : ''}`
  const fallbackPhotos = [
    categoryGradient[property.category],
    'linear-gradient(145deg, #93abc3 0%, #d7e1eb 48%, #6683a3 100%)',
    'linear-gradient(145deg, #c99a59 0%, #ead3aa 48%, #9f682e 100%)',
    'linear-gradient(145deg, #38526d 0%, #90a6bb 50%, #20374f 100%)',
  ]
  const galleryPhotos = [...(property.images ?? []), ...fallbackPhotos].slice(0, 4)
  const photoStyle = (photo: string) => photo.startsWith('linear-gradient(')
    ? { background: photo }
    : { backgroundImage: `url("${photo}")`, backgroundPosition: 'center', backgroundSize: 'cover' }
  const characteristics = [
    { label: t('properties.type'), value: property.typology || t(`cats.${property.category}`) },
    { label: t('properties.area'), value: `${property.area} m²` },
    ...(property.bedrooms !== undefined ? [{ label: t('properties.bedrooms'), value: String(property.bedrooms) }] : []),
    ...(property.bathrooms !== undefined ? [{ label: t('properties.bathrooms'), value: String(property.bathrooms) }] : []),
    ...(property.floor !== undefined ? [{ label: t('properties.floor'), value: String(property.floor) }] : []),
    ...(property.elevator !== undefined ? [{ label: t('properties.elevator'), value: t(property.elevator ? 'properties.yes' : 'properties.no') }] : []),
    ...(property.parking !== undefined ? [{ label: t('properties.parking'), value: t(property.parking ? 'properties.yes' : 'properties.no') }] : []),
    ...(property.energyClass ? [{ label: t('properties.energyClass'), value: property.energyClass }] : []),
  ]

  return (
    <article className="px-[6vw] pb-24 pt-32">
      <Link to="/imoveis" className="mb-6 inline-block font-semibold text-brand hover:text-copper dark:text-gold">
        ← {t('properties.back')}
      </Link>
      <div className="mx-auto grid max-w-[1480px] gap-x-10 gap-y-12 lg:grid-cols-2">
        <section aria-label={t('properties.propertyGallery')} className="space-y-3">
          <div
            role="img"
            aria-label={`${t('properties.propertyImage')}: ${title}`}
            className="relative flex aspect-[4/3] min-h-72 items-end overflow-hidden rounded-lg bg-cover bg-center p-8 text-white md:min-h-[440px]"
            style={photoStyle(galleryPhotos[selectedPhoto])}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-white/10" />
            <div className="relative">
              <p className="text-sm font-semibold uppercase text-white/85">{t(`cats.${property.category}`)}</p>
              <p className="mt-2 font-display text-3xl font-medium md:text-4xl">{title}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {galleryPhotos.slice(1).map((photo, index) => (
              <button
                key={`${photo}-${index}`}
                type="button"
                aria-label={`${t('properties.photo')} ${index + 2}`}
                aria-pressed={selectedPhoto === index + 1}
                onClick={() => setSelectedPhoto(index + 1)}
                className={`aspect-[4/3] overflow-hidden rounded-lg border-2 bg-cover bg-center transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:focus-visible:outline-gold ${selectedPhoto === index + 1 ? 'border-brand dark:border-gold' : 'border-transparent hover:border-brand/50 dark:hover:border-gold/50'}`}
                style={photoStyle(photo)}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="property-title" className="flex flex-col gap-7">
          <header>
            <p className="mb-2 text-sm font-semibold uppercase text-copper">{t(`cats.${property.category}`)}</p>
            <div className="flex items-start justify-between gap-4">
              <h1 id="property-title" className="font-display text-4xl font-medium">{title}</h1>
              <FavoriteButton propertyId={property.id} />
            </div>
            <p className="mt-3 text-lg text-slate">{property.parish}, {property.council}, {property.district}</p>
            <p className="mt-5 font-display text-3xl font-semibold text-navy-800 dark:text-gold">{price}</p>
          </header>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase text-slate">{t('properties.characteristics')}</h2>
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
              {characteristics.map(item => (
                <div key={item.label} className="min-h-20 rounded-lg border border-line bg-white p-4 dark:border-white/10 dark:bg-[#12243a]">
                  <dt className="text-sm text-slate">{item.label}</dt>
                  <dd className="mt-1 text-lg font-semibold">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="property-description" className="max-w-3xl">
          <h2 id="property-description" className="font-display text-2xl font-semibold">{t('properties.description')}</h2>
          <p className="mt-4 whitespace-pre-line leading-7 text-slate">
            {property.description || t('properties.noDescription')}
          </p>
        </section>

        <section aria-labelledby="property-features">
          <h2 id="property-features" className="font-display text-2xl font-semibold">{t('properties.features')}</h2>
          {property.features?.length ? (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {property.features.map(feature => (
                <li key={feature} className="rounded-lg border border-line bg-white px-4 py-3 dark:border-white/10 dark:bg-[#12243a]">{feature}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-slate">{t('properties.noFeatures')}</p>
          )}
        </section>
      </div>
    </article>
  )
}