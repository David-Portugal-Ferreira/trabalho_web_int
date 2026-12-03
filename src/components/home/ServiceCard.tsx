export interface ServiceItem {
  id: string
  title: string
  description: string
}

interface ServiceCardProps {
  title: string
  description: string
}

export default function ServiceCard({ title, description }: ServiceCardProps) {
  return (
    <div className="flex flex-col gap-3 border-t-2 border-brand pt-6">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="leading-relaxed text-slate">{description}</p>
    </div>
  )
}
