import { useMemo } from 'react'
import { properties as mockProperties } from '../data/properties'
import type { Category, Property } from '../types/properties'

interface UsePropertiesOptions {
  category?: Category | null
}

/**
 * Hook preparado para a integração com a API (PropertyService).
 * Atualmente devolve os dados locais de exemplo.
 */
export function useProperties({ category }: UsePropertiesOptions = {}) {
  const items = useMemo(() => {
    if (!category) return mockProperties
    return mockProperties.filter(p => p.category === category)
  }, [category])

  return {
    properties: items,
    loading: false,
    error: null as string | null,
  }
}

/**
 * Obtém um imóvel por ID.
 * Preparado para chamar a API na fase seguinte.
 */
export function useProperty(id: number | null) {
  const property = useMemo<Property | undefined>(() => {
    if (id === null || Number.isNaN(id)) return undefined
    return mockProperties.find(p => p.id === id)
  }, [id])

  return {
    property,
    loading: false,
    error: null as string | null,
  }
}
