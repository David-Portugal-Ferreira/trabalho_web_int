import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const pt = {
  nav: { about: 'O que fazemos', products: 'Produtos', contacts: 'Contactos', properties: 'Imóveis', login: 'Entrar / Registar', profile: 'O meu perfil', saved: 'Imóveis guardados', settings: 'Definições da conta', logout: 'Terminar sessão' },
  hero: { kicker: 'Compra · Venda · Arrendamento', title: 'Encontre a casa onde a vida acontece.', text: 'Acompanhamos cada passo, da primeira visita à escritura, com imóveis selecionados e total transparência.', cta: 'Ver imóveis' },
  services: { title: 'Um serviço completo, do início ao fim.', s1: 'Compra e venda', s1t: 'Avaliação rigorosa e negociação em seu nome.', s2: 'Arrendamento', s2t: 'Gestão completa para proprietários e inquilinos.', s3: 'Consultoria', s3t: 'Apoio jurídico e financeiro em todo o processo.' },
  cats: { title: 'O que procura?', Moradia: 'Moradias', Terreno: 'Terrenos', Apartamento: 'Apartamentos', Ruina: 'Ruína / Reconstrução', explore: 'Explorar' },
  footer: { about: 'Mediação imobiliária com a calma e o respeito de quem sabe que uma casa é o início de uma vida.', rights: 'Todos os direitos reservados.' },
  theme: { toDark: 'Mudar para modo escuro', toLight: 'Mudar para modo claro' },
}
const en = {
  nav: { about: 'What we do', products: 'Products', contacts: 'Contact', properties: 'Properties', login: 'Log in / Sign up', profile: 'My profile', saved: 'Saved properties', settings: 'Account settings', logout: 'Log out' },
  hero: { kicker: 'Buy · Sell · Rent', title: 'Find the home where life happens.', text: 'We guide every step, from the first visit to the deed, with curated properties and full transparency.', cta: 'Browse properties' },
  services: { title: 'A complete service, start to finish.', s1: 'Buying and selling', s1t: 'Careful valuation and negotiation on your behalf.', s2: 'Renting', s2t: 'Full management for owners and tenants.', s3: 'Consulting', s3t: 'Legal and financial support throughout the process.' },
  cats: { title: 'What are you looking for?', Moradia: 'Houses', Terreno: 'Land', Apartamento: 'Apartments', Ruina: 'Ruins / Rebuild', explore: 'Explore' },
  footer: { about: 'Real estate with the calm and care of people who know a home is the start of a life.', rights: 'All rights reserved.' },
  theme: { toDark: 'Switch to dark mode', toLight: 'Switch to light mode' },
}

i18n.use(initReactI18next).init({
  resources: { pt: { translation: pt }, en: { translation: en } },
  lng: localStorage.getItem('cn_lang') || 'pt',
  fallbackLng: 'pt',
  interpolation: { escapeValue: false },
})
i18n.on('languageChanged', (l) => { localStorage.setItem('cn_lang', l); document.documentElement.lang = l })

export default i18n
