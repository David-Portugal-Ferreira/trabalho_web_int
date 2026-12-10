export type Category = 'Moradia' | 'Terreno' | 'Apartamento' | 'Ruina'

export interface Property {
  id: string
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


export const categoryGradient: Record<Category, string> = {
  Moradia: 'linear-gradient(160deg,#5b8cbc,#b9d1e8)',
  Terreno: 'linear-gradient(160deg,#b5712a,#ecc79b)',
  Apartamento: 'linear-gradient(160deg,#6a8299,#c9d6e2)',
  Ruina: 'linear-gradient(160deg,#35516e,#8fa7bf)',
}
