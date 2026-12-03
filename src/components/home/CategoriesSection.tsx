import SectionHeading from './SectionHeading'
import CategoryCard, { type CategoryCardItem } from './CategoryCard'

interface CategoriesSectionProps {
  id?: string
  title: string
  items: CategoryCardItem[]
}

export default function CategoriesSection({
  id = 'produtos',
  title,
  items,
}: CategoriesSectionProps) {
  return (
    <section
      id={id}
      className="flex flex-col gap-14 bg-white px-[6vw] py-28 dark:bg-[#0f2033]"
    >
      <SectionHeading>{title}</SectionHeading>
      <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]">
        {items.map(({ id: itemId, ...cardProps }) => (
          <CategoryCard key={itemId} {...cardProps} />
        ))}
      </div>
    </section>
  )
}
