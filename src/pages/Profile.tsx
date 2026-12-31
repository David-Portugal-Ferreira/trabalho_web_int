import { useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { categoryGradient, properties } from '../data/properties'
import { useFavorites } from '../contexts/FavoritesContext'
import { useSession } from '../contexts/SessionContext'
import FavoriteButton from '../components/FavoriteButton'

export default function Profile() {
  const { t, i18n } = useTranslation()
  const { user, displayName, updateDisplayName } = useSession()
  const { propertyIds } = useFavorites()
  const location = useLocation()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'favorites' | 'account'>(location.hash === '#definicoes' ? 'account' : 'favorites')
  const [nameInput, setNameInput] = useState(displayName)
  const [nameSaved, setNameSaved] = useState(false)
  const savedProperties = properties.filter(property => propertyIds.includes(String(property.id)))
  const locale = i18n.language === 'en' ? 'en-US' : 'pt-PT'
  const formattedPrice = (price: number) => new Intl.NumberFormat(locale, {
    style: 'currency', currency: 'EUR', maximumFractionDigits: 0,
  }).format(price)

  useEffect(() => {
    setActiveTab(location.hash === '#definicoes' ? 'account' : 'favorites')
  }, [location.hash])

  useEffect(() => setNameInput(displayName), [displayName])

  const selectTab = (tab: 'favorites' | 'account') => {
    setActiveTab(tab)
    navigate(`/perfil#${tab === 'favorites' ? 'guardados' : 'definicoes'}`)
  }

  const saveName = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!nameInput.trim()) return
    updateDisplayName(nameInput)
    setNameSaved(true)
  }

  return (
    <section className="min-h-[70vh] px-[6vw] pb-24 pt-36">
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-10 border-b border-line pb-6 dark:border-white/10">
          <h1 className="font-display text-4xl font-medium">{t('nav.profile')}</h1>
          {user && <p className="mt-2 text-slate">{displayName || user.email}</p>}
        </header>
        <div role="tablist" aria-label={t('profile.tabsLabel')} className="mb-8 flex gap-2 border-b border-line dark:border-white/10">
          <button
            id="tab-guardados"
            type="button"
            role="tab"
            aria-selected={activeTab === 'favorites'}
            aria-controls="guardados"
            onClick={() => selectTab('favorites')}
            className={`min-h-12 border-b-2 px-4 font-semibold transition-colors ${activeTab === 'favorites' ? 'border-brand text-brand dark:border-gold dark:text-gold' : 'border-transparent text-slate hover:text-ink dark:hover:text-white'}`}
          >
            {t('profile.favoritesTab')}
          </button>
          <button
            id="tab-definicoes"
            type="button"
            role="tab"
            aria-selected={activeTab === 'account'}
            aria-controls="definicoes"
            onClick={() => selectTab('account')}
            className={`min-h-12 border-b-2 px-4 font-semibold transition-colors ${activeTab === 'account' ? 'border-brand text-brand dark:border-gold dark:text-gold' : 'border-transparent text-slate hover:text-ink dark:hover:text-white'}`}
          >
            {t('profile.accountTab')}
          </button>
        </div>

        {activeTab === 'favorites' ? (
          <section id="guardados" role="tabpanel" aria-labelledby="tab-guardados">
            <h2 className="mb-6 font-display text-2xl font-semibold">{t('profile.favoritesTab')}</h2>
            {!user ? (
              <p className="text-slate">{t('favorites.loginRequired')}</p>
            ) : savedProperties.length ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {savedProperties.map(property => (
                  <article key={property.id} className="group relative flex flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#12243a]">
                    <FavoriteButton propertyId={property.id} className="absolute right-3 top-3 z-10" />
                    <Link to={`/imoveis/${property.id}`} className="flex h-full flex-col">
                      <div className="relative aspect-[4/3]" style={{ background: categoryGradient[property.category] }}>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <span className="absolute bottom-5 left-5 font-display text-2xl font-medium text-white">{t(`cats.${property.category}`)}</span>
                      </div>
                      <div className="flex flex-1 flex-col gap-3 p-5">
                        <div>
                          <h3 className="text-xl font-semibold">{property.parish}</h3>
                          <p className="mt-1 text-slate">{property.council}, {property.district}</p>
                        </div>
                        <dl className="mt-auto border-t border-line pt-3 dark:border-white/10">
                          <div className="flex min-h-7 items-center justify-between gap-3">
                            <div className="flex items-baseline gap-2">
                              <dt className="text-sm text-slate">{t('properties.area')}</dt>
                              <dd className="font-semibold">{property.area} m²</dd>
                            </div>
                            {(property.category === 'Moradia' || property.category === 'Apartamento') && property.typology && (
                              <div className="flex items-center">
                                <dt className="sr-only">{t('properties.typologyFilter')}</dt>
                                <dd className="rounded-full bg-cream px-2.5 py-1 text-sm font-semibold text-brand dark:bg-white/10 dark:text-gold">{property.typology}</dd>
                              </div>
                            )}
                          </div>
                        </dl>
                        <p className="font-display text-2xl font-semibold text-navy-800 dark:text-gold">{formattedPrice(property.price)}</p>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-slate">{t('favorites.empty')}</p>
            )}
          </section>
        ) : (
          <section id="definicoes" role="tabpanel" aria-labelledby="tab-definicoes" className="max-w-2xl">
            <h2 className="mb-2 font-display text-2xl font-semibold">{t('profile.accountTitle')}</h2>
            <p className="mb-6 text-slate">{t('profile.displayNameHelp')}</p>
            {!user ? (
              <p className="text-slate">{t('favorites.loginRequired')}</p>
            ) : (
              <form onSubmit={saveName} className="space-y-5">
                <label className="flex flex-col gap-2 text-sm font-semibold">
                  {t('profile.displayName')}
                  <input
                    type="text"
                    value={nameInput}
                    onChange={event => {
                      setNameInput(event.target.value)
                      setNameSaved(false)
                    }}
                    maxLength={60}
                    required
                    className="min-h-12 rounded-lg border border-line bg-white px-3 text-base font-normal text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-white/15 dark:bg-[#12243a] dark:text-white dark:focus:border-gold dark:focus:ring-gold/20"
                  />
                </label>
                <button type="submit" className="min-h-11 rounded-lg bg-navy-800 px-5 font-semibold text-white transition hover:bg-brand dark:bg-gold dark:text-navy-900 dark:hover:bg-gold/90">
                  {t('profile.saveName')}
                </button>
                {nameSaved && <p role="status" className="text-sm font-semibold text-brand dark:text-gold">{t('profile.nameSaved')}</p>}
              </form>
            )}
          </section>
        )}
      </div>
    </section>
  )
}