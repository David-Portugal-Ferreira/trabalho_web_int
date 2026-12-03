import { useCallback, useEffect, useState } from 'react'
import { useSession } from '../contexts/SessionContext'
import { ApiError } from '../services/apiClient'
import { PROPERTIES_ENTITY, PropertyService } from '../services/propertyService'
import type { Category, Property } from '../types/properties'

interface UsePropertiesOptions {
  category?: Category | null
  page?: number
  size?: number
  sort?: string
}

function parseError(err: unknown) {
  if (err instanceof ApiError) {
    return {
      message: err.message,
      isAuthError: err.status === 401 || err.status === 403,
      isNotFound: err.status === 404,
    }
  }
  return {
    message: err instanceof Error ? err.message : 'Erro ao comunicar com o servidor.',
    isAuthError: false,
    isNotFound: false,
  }
}

export function useProperties({
  category,
  page = 1,
  size = 20,
  sort,
}: UsePropertiesOptions = {}) {
  const { isAuthenticated } = useSession()
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isAuthError, setIsAuthError] = useState(false)
  const [reloadTick, setReloadTick] = useState(0)

  const refetch = useCallback(() => setReloadTick(t => t + 1), [])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    setIsAuthError(false)

    PropertyService.getPage<Property>(PROPERTIES_ENTITY, {
      page,
      size,
      sort: sort || undefined,
      filter: category ? { category } : undefined,
    })
      .then(res => {
        if (!cancelled) {
          setProperties(Array.isArray(res.data) ? res.data : [])
        }
      })
      .catch(err => {
        if (!cancelled) {
          const parsed = parseError(err)
          setProperties([])
          setError(parsed.message)
          setIsAuthError(parsed.isAuthError)
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [category, page, size, sort, isAuthenticated, reloadTick])

  return { properties, loading, error, isAuthError, refetch }
}

export function useProperty(id: string | undefined) {
  const { isAuthenticated } = useSession()
  const [property, setProperty] = useState<Property | undefined>(undefined)
  const [loading, setLoading] = useState(Boolean(id))
  const [error, setError] = useState<string | null>(null)
  const [isAuthError, setIsAuthError] = useState(false)
  const [isNotFound, setIsNotFound] = useState(false)
  const [reloadTick, setReloadTick] = useState(0)

  const refetch = useCallback(() => setReloadTick(t => t + 1), [])

  useEffect(() => {
    if (!id) {
      setProperty(undefined)
      setLoading(false)
      setIsNotFound(true)
      return
    }

    let cancelled = false
    setLoading(true)
    setError(null)
    setIsAuthError(false)
    setIsNotFound(false)

    PropertyService.getById<Property>(PROPERTIES_ENTITY, id)
      .then(data => {
        if (!cancelled) setProperty(data)
      })
      .catch(err => {
        if (!cancelled) {
          const parsed = parseError(err)
          setProperty(undefined)
          setError(parsed.message)
          setIsAuthError(parsed.isAuthError)
          setIsNotFound(parsed.isNotFound)
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [id, isAuthenticated, reloadTick])

  return { property, loading, error, isAuthError, isNotFound, refetch }
}

export function useCategoryCounts(categories: readonly Category[]) {
  const { isAuthenticated } = useSession()
  const [counts, setCounts] = useState<Partial<Record<Category, number>>>({})

  useEffect(() => {
    let cancelled = false

    Promise.all(
      categories.map(async cat => {
        const count = await PropertyService.getCount(PROPERTIES_ENTITY, { category: cat })
        return [cat, count] as const
      }),
    )
      .then(entries => {
        if (!cancelled) {
          setCounts(Object.fromEntries(entries) as Partial<Record<Category, number>>)
        }
      })
      .catch(() => {
        if (!cancelled) setCounts({})
      })

    return () => {
      cancelled = true
    }
  }, [categories, isAuthenticated])

  return counts
}
