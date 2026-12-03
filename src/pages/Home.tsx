import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { properties, categoryGradient, type Category } from '../data/properties'
import HeroSection from '../components/home/HeroSection'
import ServicesSection from '../components/home/ServicesSection'
import CategoriesSection from '../components/home/CategoriesSection'
import ContactSection from '../components/home/ContactSection'
import type { ContactFieldConfig } from '../components/home/FormField'

const SERVICE_KEYS = ['s1', 's2', 's3'] as const

const CONTACT_DETAILS = ['[MORADA DA LOJA]', '[TELEFONE]', '[EMAIL]', '[HORÁRIO]']

const CONTACT_FIELDS: ContactFieldConfig[] = [
  { name: 'name', label: 'Nome', type: 'text' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'message', label: 'Mensagem', type: 'textarea', rows: 4 },
]

export default function Home() {
  const { t } = useTranslation()

  const serviceItems = useMemo(
    () =>
      SERVICE_KEYS.map(key => ({
        id: key,
        title: t(`services.${key}`),
        description: t(`services.${key}t`),
      })),
    [t],
  )

  const categoryItems = useMemo(() => {
    const counts = properties.reduce<Partial<Record<Category, number>>>((acc, property) => {
      acc[property.category] = (acc[property.category] ?? 0) + 1
      return acc
    }, {})

    const exploreLabel = t('cats.explore')

    return (Object.keys(categoryGradient) as Category[]).map(category => ({
      id: category,
      to: `/imoveis?cat=${category}`,
      title: t(`cats.${category}`),
      countLabel: `${counts[category] ?? 0} imóveis`,
      exploreLabel,
      background: categoryGradient[category],
    }))
  }, [t])

  return (
    <>
      <HeroSection
        kicker={t('hero.kicker')}
        title={t('hero.title')}
        description={t('hero.text')}
        ctaLabel={t('hero.cta')}
        ctaTo="/imoveis"
      />
      <ServicesSection title={t('services.title')} items={serviceItems} />
      <CategoriesSection title={t('cats.title')} items={categoryItems} />
      <ContactSection
        title="Vamos falar sobre o seu próximo lar."
        details={CONTACT_DETAILS}
        fields={CONTACT_FIELDS}
        submitLabel="Enviar mensagem"
      />
    </>
  )
}
