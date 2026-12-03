export type Category = 'Moradia' | 'Terreno' | 'Apartamento' | 'Ruina'

export interface Property {
  id: string | number
  category: Category
  title?: string
  district: string
  council: string
  parish: string
  typology: string
  area: number
  price: number
  description?: string
  features?: string[]

  // Campos específicos de Moradia
  bedrooms?: number
  bathrooms?: number
  floors?: number
  landArea?: number
  garage?: boolean
  energyClass?: string

  // Campos específicos de Apartamento
  floor?: number
  elevator?: boolean
  parking?: boolean

  // Campos específicos de Terreno
  landType?: string
  buildable?: boolean
  frontage?: number
  infrastructure?: boolean

  // Campos específicos de Ruína
  projectApproved?: boolean
  access?: string
}
