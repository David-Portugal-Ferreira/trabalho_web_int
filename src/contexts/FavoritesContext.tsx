import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { useSession } from './SessionContext'

interface FavoritesContextValue {
  propertyIds: string[]
  toggleFavorite: (propertyId: string | number) => void
  isFavorite: (propertyId: string | number) => boolean
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { user } = useSession()
  const storageKey = user ? `cn_favorites_${user.sub}` : null
  const [storedFavorites, setStoredFavorites] = useState<{ key: string | null; ids: string[] }>({ key: null, ids: [] })
  const propertyIds = storedFavorites.key === storageKey ? storedFavorites.ids : []

  useEffect(() => {
    if (!storageKey) {
      setStoredFavorites({ key: null, ids: [] })
      return
    }

    try {
      const savedIds: unknown = JSON.parse(localStorage.getItem(storageKey) || '[]')
      setStoredFavorites({
        key: storageKey,
        ids: Array.isArray(savedIds) ? savedIds.filter((id): id is string => typeof id === 'string') : [],
      })
    } catch {
      setStoredFavorites({ key: storageKey, ids: [] })
    }
  }, [storageKey])

  const toggleFavorite = useCallback((propertyId: string | number) => {
    if (!storageKey) return

    const storedIds: unknown = JSON.parse(localStorage.getItem(storageKey) || '[]')
    const currentIds = Array.isArray(storedIds)
      ? storedIds.filter((id): id is string => typeof id === 'string')
      : []
    const id = String(propertyId)
    const nextIds = currentIds.includes(id)
      ? currentIds.filter(currentId => currentId !== id)
      : [...currentIds, id]
    localStorage.setItem(storageKey, JSON.stringify(nextIds))
    setStoredFavorites({ key: storageKey, ids: nextIds })
  }, [storageKey])

  const isFavorite = useCallback((propertyId: string | number) => propertyIds.includes(String(propertyId)), [propertyIds])

  return (
    <FavoritesContext.Provider value={{ propertyIds, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext)
  if (!context) throw new Error('useFavorites must be used within a FavoritesProvider')
  return context
}