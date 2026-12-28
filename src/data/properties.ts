export type Category = 'Moradia' | 'Terreno' | 'Apartamento' | 'Ruina'

export interface Property {
  id: number | string
  category: Category
  title?: string
  district: string
  council: string
  parish: string
  typology: string
  area: number
  price: number
  bedrooms?: number
  bathrooms?: number
  floor?: number
  elevator?: boolean
  parking?: boolean
  energyClass?: string
  description?: string
  features?: string[]
  images?: string[]
}

// Dados de exemplo. Na fase 2 vêm da API (GET /properties).
export const properties: Property[] = [
  { id: 0, category: 'Moradia', district: 'Porto', council: 'Maia', parish: 'Nogueira', typology: 'T4', area: 240, price: 420000 },
  { id: 1, category: 'Apartamento', district: 'Porto', council: 'Porto', parish: 'Paranhos', typology: 'T2', area: 95, price: 235000, bedrooms: 2, bathrooms: 1, floor: 2, elevator: true, parking: true, energyClass: 'B', features: ['Lugar de garagem', 'Roupeiros embutidos', 'Vidros duplos'] },
  { id: 2, category: 'Terreno', district: 'Braga', council: 'Braga', parish: 'Maximinos', typology: '', area: 800, price: 90000 },
  { id: 3, category: 'Ruina', district: 'Braga', council: 'Guimarães', parish: 'Azurém', typology: '', area: 180, price: 65000 },
  { id: 4, category: 'Moradia', district: 'Lisboa', council: 'Sintra', parish: 'Colares', typology: 'T3', area: 200, price: 560000 },
  { id: 5, category: 'Apartamento', district: 'Lisboa', council: 'Cascais', parish: 'Alcabideche', typology: 'T3', area: 120, price: 390000, bedrooms: 3, bathrooms: 2, floor: 1, elevator: true, parking: false, energyClass: 'A', features: ['Varanda', 'Vidros duplos'] },
  { id: 6, category: 'Terreno', district: 'Viseu', council: 'Viseu', parish: 'Repeses', typology: '', area: 1500, price: 55000 },
  { id: 7, category: 'Apartamento', district: 'Porto', council: 'Maia', parish: 'Nogueira', typology: 'T1', area: 60, price: 150000, bedrooms: 1, bathrooms: 1, floor: 1, elevator: false, parking: true, energyClass: 'C', features: ['Lugar de garagem', 'Vidros duplos'] },
]

export const categoryGradient: Record<Category, string> = {
  Moradia: 'linear-gradient(160deg,#5b8cbc,#b9d1e8)',
  Terreno: 'linear-gradient(160deg,#b5712a,#ecc79b)',
  Apartamento: 'linear-gradient(160deg,#6a8299,#c9d6e2)',
  Ruina: 'linear-gradient(160deg,#35516e,#8fa7bf)',
}
