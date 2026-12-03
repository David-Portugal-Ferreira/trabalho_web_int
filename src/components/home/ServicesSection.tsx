import SectionHeading from './SectionHeading'
import ServiceCard, { type ServiceItem } from './ServiceCard'

interface ServicesSectionProps {
  id?: string
  title: string
  items: ServiceItem[]
}

export default function ServicesSection({ id = 'oque', title, items }: ServicesSectionProps) {
  return (
    <section id={id} className="flex flex-col gap-14 px-[6vw] py-28">
      <SectionHeading className="max-w-2xl">{title}</SectionHeading>
      <div className="grid gap-8 [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
        {items.map(item => (
          <ServiceCard key={item.id} title={item.title} description={item.description} />
        ))}
      </div>
    </section>
  )
}
