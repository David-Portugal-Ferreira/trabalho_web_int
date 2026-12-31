import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { categoryGradient, properties } from '../data/properties'
import { useFavorites } from '../contexts/FavoritesContext'
import { useSession } from '../contexts/SessionContext'
import FavoriteButton from '../components/FavoriteButton'

export default function Profile() {
  const { t, i18n } = useTranslation()
  const { user } = useSession()
  const { propertyIds } = useFavorites()
  const savedProperties = properties.filter(property => propertyIds.includes(String(property.id)))
  const locale = i18n.language === 'en' ? 'en-US' : 'pt-PT'

  return (
    <section className="min-h-[70vh] px-[6vw] pb-24 pt-36">
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-10 border-b border-line pb-6 dark:border-white/10">
          <h1 className="font-display text-4xl font-medium">{t('nav.profile')}</h1>
          {user && <p className="mt-2 text-slate">{user.name || user.email}</p>}
        </header>
        <section id="guardados" aria-labelledby="saved-properties-title">
          <h2 id="saved-properties-title" className="mb-6 font-display text-2xl font-semibold">{t('nav.saved')}</h2>
          {!user ? (
            <p className="text-slate">{t('favorites.loginRequired')}</p>
          ) : savedProperties.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {savedProperties.map(property => (
                <article key={property.id} className="group relative overflow-hidden rounded-lg border border-line bg-white dark:border-white/10 dark:bg-[#12243a]">
                  <FavoriteButton propertyId={property.id} className="absolute right-3 top-3 z-10" />
                  <Link to={`/imoveis/${property.id}`} className="block">
                    <div className="aspect-[4/3]" style={{ background: categoryGradient[property.category] }} />
                    <div className="p-5">
                      <p className="text-sm font-semibold text-copper">{t(`cats.${property.category}`)}</p>
                      <h3 className="mt-1 text-xl font-semibold">{property.parish}</h3>
                      <p className="mt-1 text-slate">{property.council}, {property.district}</p>
                      <p className="mt-4 font-display text-xl font-semibold text-navy-800 dark:text-gold">
                        {new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(property.price)}
                      </p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-slate">{t('favorites.empty')}</p>
          )}
        </section>
      </div>
    </section>
  )
}