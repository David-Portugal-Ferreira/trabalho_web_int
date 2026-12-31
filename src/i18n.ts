import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const pt = {
  nav: { about: 'O que fazemos', products: 'Produtos', contacts: 'Contactos', properties: 'Imóveis', login: 'Entrar / Registar', profile: 'O meu perfil', saved: 'Imóveis guardados', settings: 'Definições da conta', logout: 'Terminar sessão' },
  hero: { kicker: 'Compra · Venda · Arrendamento', title: 'Encontre a casa onde a vida acontece.', text: 'Acompanhamos cada passo, da primeira visita à escritura, com imóveis selecionados e total transparência.', cta: 'Ver imóveis' },
  services: { title: 'Um serviço completo, do início ao fim.', s1: 'Compra e venda', s1t: 'Avaliação rigorosa e negociação em seu nome.', s2: 'Arrendamento', s2t: 'Gestão completa para proprietários e inquilinos.', s3: 'Consultoria', s3t: 'Apoio jurídico e financeiro em todo o processo.' },
  cats: { title: 'O que procura?', Moradia: 'Moradias', Terreno: 'Terrenos', Apartamento: 'Apartamentos', Ruina: 'Ruína / Reconstrução', explore: 'Explorar' },
  properties: { title: 'Imóveis disponíveis', results: 'imóveis disponíveis', category: 'Categoria', all: 'Todas as categorias', view: 'Ver detalhe', noResults: 'Não foram encontrados imóveis nesta categoria.', notFound: 'Imóvel não encontrado', back: 'Voltar aos imóveis', area: 'Área', type: 'Tipologia', propertyImage: 'Imagem do imóvel', propertyGallery: 'Galeria de imagens do imóvel', photo: 'Fotografia', characteristics: 'Características', bedrooms: 'Quartos', bathrooms: 'Casas de banho', floor: 'Piso', energyClass: 'Classe energética', yes: 'Sim', no: 'Não', description: 'Descrição', noDescription: 'Descrição não disponível.', moreFilters: 'Mais detalhes', hideFilters: 'Fechar filtros', district: 'Distrito', allDistricts: 'Todos os distritos', council: 'Concelho', allCouncils: 'Todos os concelhos', parish: 'Freguesia', allParishes: 'Todas as freguesias', minPrice: 'Preço mínimo', maxPrice: 'Preço máximo', minArea: 'Área mínima (m²)', maxArea: 'Área máxima (m²)', clearFilters: 'Limpar filtros', closeFilters: 'Fechar', applyFilters: 'Ver imóveis', typologyFilter: 'Tipologia', elevator: 'Elevador', parking: 'Estacionamento', features: 'Características', noFeatures: 'Sem características disponíveis.', sort: 'Ordenar', recommended: 'Recomendados', priceLow: 'Preço: menor primeiro', priceHigh: 'Preço: maior primeiro', typologySort: 'Tipologia (A–Z)', areaHigh: 'Área: maior primeiro', cards: 'Cartões', list: 'Lista' },
  footer: { about: 'Mediação imobiliária com a calma e o respeito de quem sabe que uma casa é o início de uma vida.', rights: 'Todos os direitos reservados.' },
  theme: { toDark: 'Mudar para modo escuro', toLight: 'Mudar para modo claro' },
  favorites: { add: 'Guardar nos favoritos', remove: 'Remover dos favoritos', empty: 'Ainda não guardou nenhum imóvel.', loginRequired: 'Inicie sessão para ver os seus imóveis guardados.' },
  profile: { tabsLabel: 'Secções do perfil', favoritesTab: 'Os meus favoritos', accountTab: 'Dados da conta', accountTitle: 'Nome apresentado', displayName: 'Nome ou alcunha', displayNameHelp: 'Este nome aparece no seu perfil e no menu da conta. O nome da sua conta Google não será alterado.', saveName: 'Guardar nome', nameSaved: 'Nome atualizado.' },
}
const en = {
  nav: { about: 'What we do', products: 'Products', contacts: 'Contact', properties: 'Properties', login: 'Log in / Sign up', profile: 'My profile', saved: 'Saved properties', settings: 'Account settings', logout: 'Log out' },
  hero: { kicker: 'Buy · Sell · Rent', title: 'Find the home where life happens.', text: 'We guide every step, from the first visit to the deed, with curated properties and full transparency.', cta: 'Browse properties' },
  services: { title: 'A complete service, start to finish.', s1: 'Buying and selling', s1t: 'Careful valuation and negotiation on your behalf.', s2: 'Renting', s2t: 'Full management for owners and tenants.', s3: 'Consulting', s3t: 'Legal and financial support throughout the process.' },
  cats: { title: 'What are you looking for?', Moradia: 'Houses', Terreno: 'Land', Apartamento: 'Apartments', Ruina: 'Ruins / Rebuild', explore: 'Explore' },
  properties: { title: 'Available properties', results: 'properties available', category: 'Category', all: 'All categories', view: 'View details', noResults: 'No properties found in this category.', notFound: 'Property not found', back: 'Back to properties', area: 'Area', type: 'Type', propertyImage: 'Property image', propertyGallery: 'Property image gallery', photo: 'Photo', characteristics: 'Characteristics', bedrooms: 'Bedrooms', bathrooms: 'Bathrooms', floor: 'Floor', energyClass: 'Energy class', yes: 'Yes', no: 'No', description: 'Description', noDescription: 'No description available.', moreFilters: 'More details', hideFilters: 'Close filters', district: 'District', allDistricts: 'All districts', council: 'Municipality', allCouncils: 'All municipalities', parish: 'Parish', allParishes: 'All parishes', minPrice: 'Minimum price', maxPrice: 'Maximum price', minArea: 'Minimum area (m²)', maxArea: 'Maximum area (m²)', clearFilters: 'Clear filters', closeFilters: 'Close', applyFilters: 'Show properties', typologyFilter: 'Typology', elevator: 'Elevator', parking: 'Parking', features: 'Features', noFeatures: 'No features available.', sort: 'Sort', recommended: 'Recommended', priceLow: 'Price: low to high', priceHigh: 'Price: high to low', typologySort: 'Typology (A–Z)', areaHigh: 'Area: largest first', cards: 'Cards', list: 'List' },
  footer: { about: 'Real estate with the calm and care of people who know a home is the start of a life.', rights: 'All rights reserved.' },
  theme: { toDark: 'Switch to dark mode', toLight: 'Switch to light mode' },
  favorites: { add: 'Save to favorites', remove: 'Remove from favorites', empty: 'You have not saved any properties yet.', loginRequired: 'Log in to see your saved properties.' },
  profile: { tabsLabel: 'Profile sections', favoritesTab: 'My saved properties', accountTab: 'Account details', accountTitle: 'Display name', displayName: 'Name or nickname', displayNameHelp: 'This name appears on your profile and account menu. Your Google account name will not be changed.', saveName: 'Save name', nameSaved: 'Name updated.' },
}

i18n.use(initReactI18next).init({
  resources: { pt: { translation: pt }, en: { translation: en } },
  lng: localStorage.getItem('cn_lang') || 'pt',
  fallbackLng: 'pt',
  interpolation: { escapeValue: false },
})
i18n.on('languageChanged', (l) => { localStorage.setItem('cn_lang', l); document.documentElement.lang = l })

export default i18n
