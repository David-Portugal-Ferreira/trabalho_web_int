import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { categoryGradient, type Category } from '../types/properties'
import { useCategoryCounts } from '../hooks/useProperties'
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

const CATEGORIES = Object.keys(categoryGradient) as Category[]

export default function Home() {
  const { t } = useTranslation()
  const counts = useCategoryCounts(CATEGORIES)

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
    const exploreLabel = t('cats.explore')

    return CATEGORIES.map(category => ({
      id: category,
      to: `/imoveis?cat=${category}`,
      title: t(`cats.${category}`),
      countLabel: `${counts[category] ?? 0} imóveis`,
      exploreLabel,
      background: categoryGradient[category],
    }))
  }, [counts, t])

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
