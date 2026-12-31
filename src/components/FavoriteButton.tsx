import { useTranslation } from 'react-i18next'
import { useSession } from '../contexts/SessionContext'
import { useFavorites } from '../contexts/FavoritesContext'

export default function FavoriteButton({ propertyId, className = '' }: { propertyId: string | number; className?: string }) {
  const { t } = useTranslation()
  const { isAuthenticated } = useSession()
  const { isFavorite, toggleFavorite } = useFavorites()

  if (!isAuthenticated) return null

  const saved = isFavorite(propertyId)
  const label = saved ? t('favorites.remove') : t('favorites.add')

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={saved}
      title={label}
      onClick={() => toggleFavorite(propertyId)}
      className={`grid size-11 shrink-0 place-items-center rounded-full border border-white/80 bg-white/95 text-copper shadow-md transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-white/20 dark:bg-[#12243a] dark:text-gold dark:focus-visible:outline-gold ${className}`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
      </svg>
    </button>
  )
}