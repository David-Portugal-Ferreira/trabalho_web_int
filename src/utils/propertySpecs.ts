import type { TFunction } from 'i18next'
import type { Category, Property } from '../types/properties'

export interface SpecEntry {
  key: string
  label: string
  value: string
}

type SpecExtractor = {
  key: string
  labelKey: string
  format: (property: Property, t: TFunction) => string | undefined
}

const yesNo = (val: boolean | undefined, t: TFunction) =>
  val === undefined ? undefined : val ? t('propertyDetail.yes') : t('propertyDetail.no')

const SPEC_DEFINITIONS: Record<string, SpecExtractor> = {
  typology: {
    key: 'typology',
    labelKey: 'specs.typology',
    format: p => (p.typology ? p.typology : undefined),
  },
  area: {
    key: 'area',
    labelKey: 'specs.area',
    format: p => (typeof p.area === 'number' ? `${p.area} m²` : undefined),
  },
  landArea: {
    key: 'landArea',
    labelKey: 'specs.landArea',
    format: p => (p.landArea ? `${p.landArea} m²` : undefined),
  },
  bedrooms: {
    key: 'bedrooms',
    labelKey: 'specs.bedrooms',
    format: p => (p.bedrooms !== undefined ? String(p.bedrooms) : undefined),
  },
  bathrooms: {
    key: 'bathrooms',
    labelKey: 'specs.bathrooms',
    format: p => (p.bathrooms !== undefined ? String(p.bathrooms) : undefined),
  },
  floors: {
    key: 'floors',
    labelKey: 'specs.floors',
    format: p => (p.floors !== undefined ? String(p.floors) : undefined),
  },
  floor: {
    key: 'floor',
    labelKey: 'specs.floor',
    format: p => (p.floor !== undefined ? `${p.floor}º` : undefined),
  },
  garage: {
    key: 'garage',
    labelKey: 'specs.garage',
    format: (p, t) => yesNo(p.garage, t),
  },
  parking: {
    key: 'parking',
    labelKey: 'specs.parking',
    format: (p, t) => yesNo(p.parking, t),
  },
  elevator: {
    key: 'elevator',
    labelKey: 'specs.elevator',
    format: (p, t) => yesNo(p.elevator, t),
  },
  energyClass: {
    key: 'energyClass',
    labelKey: 'specs.energyClass',
    format: p => p.energyClass,
  },
  landType: {
    key: 'landType',
    labelKey: 'specs.landType',
    format: p => p.landType,
  },
  buildable: {
    key: 'buildable',
    labelKey: 'specs.buildable',
    format: (p, t) => yesNo(p.buildable, t),
  },
  frontage: {
    key: 'frontage',
    labelKey: 'specs.frontage',
    format: p => (p.frontage !== undefined ? `${p.frontage} m` : undefined),
  },
  infrastructure: {
    key: 'infrastructure',
    labelKey: 'specs.infrastructure',
    format: (p, t) => yesNo(p.infrastructure, t),
  },
  projectApproved: {
    key: 'projectApproved',
    labelKey: 'specs.projectApproved',
    format: (p, t) => yesNo(p.projectApproved, t),
  },
  access: {
    key: 'access',
    labelKey: 'specs.access',
    format: p => p.access,
  },
}

const CATEGORY_SPEC_KEYS: Record<Category, { card: string[]; detail: string[] }> = {
  Moradia: {
    card: ['typology', 'area', 'landArea', 'garage'],
    detail: ['typology', 'area', 'landArea', 'bedrooms', 'bathrooms', 'floors', 'garage', 'energyClass'],
  },
  Apartamento: {
    card: ['typology', 'area', 'floor', 'elevator'],
    detail: ['typology', 'area', 'bedrooms', 'bathrooms', 'floor', 'elevator', 'parking', 'energyClass'],
  },
  Terreno: {
    card: ['area', 'landType', 'buildable', 'frontage'],
    detail: ['area', 'landType', 'buildable', 'frontage', 'infrastructure'],
  },
  Ruina: {
    card: ['area', 'landArea', 'projectApproved'],
    detail: ['area', 'landArea', 'floors', 'projectApproved', 'access'],
  },
}

export function getPropertySpecs(
  property: Property,
  mode: 'card' | 'detail',
  t: TFunction,
): SpecEntry[] {
  const categoryConfig = CATEGORY_SPEC_KEYS[property.category]
  if (!categoryConfig) return []
  const keys = categoryConfig[mode]
  const entries: SpecEntry[] = []

  for (const key of keys) {
    const def = SPEC_DEFINITIONS[key]
    if (!def) continue
    const value = def.format(property, t)
    if (value !== undefined) {
      entries.push({ key: def.key, label: t(def.labelKey), value })
    }
  }

  return entries
}

const priceFormatter = new Intl.NumberFormat('pt-PT', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

export function formatPrice(price: number | undefined): string {
  if (typeof price !== 'number' || Number.isNaN(price)) return '—'
  return priceFormatter.format(price)
}

export function formatLocation(property: Property): string {
  const primary = [property.parish, property.council].filter(Boolean).join(', ')
  return [primary, property.district].filter(Boolean).join(' · ')
}

export function getPropertyTitle(property: Property, t: TFunction): string {
  if (property.title) return property.title
  const categoryLabel = t(`cats.${property.category}`)
  const suffix = property.parish || property.council || property.district
  if (property.typology && suffix) return `${categoryLabel} ${property.typology} · ${suffix}`
  if (suffix) return `${categoryLabel} · ${suffix}`
  return categoryLabel
}
