import { Link } from 'react-router-dom'

export interface CategoryCardItem {
  id: string
  to: string
  title: string
  countLabel: string
  exploreLabel: string
  background: string
}

type CategoryCardProps = Omit<CategoryCardItem, 'id'>

export default function CategoryCard({
  to,
  title,
  countLabel,
  exploreLabel,
  background,
}: CategoryCardProps) {
  return (
    <Link
      to={to}
      className="group relative flex min-h-[400px] flex-col justify-end overflow-hidden rounded-3xl transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
    >
      <div
        className="absolute inset-0 transition duration-700 group-hover:scale-105"
        style={{ background }}
      />
      <div className="relative flex flex-col gap-1.5 bg-gradient-to-t from-black/60 to-transparent p-7 text-white">
        <h3 className="font-display text-3xl font-medium">{title}</h3>
        <div className="text-sm opacity-90">{countLabel}</div>
        <span className="mt-2 font-semibold">{exploreLabel} →</span>
      </div>
    </Link>
  )
}
