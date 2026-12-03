import { Link } from 'react-router-dom'

const DEFAULT_HERO_BG =
  'radial-gradient(circle at 82% 18%,rgba(240,201,135,.4),transparent 42%),linear-gradient(135deg,#0e2238,#2a6399 70%,#5b8cbc)'

interface HeroSectionProps {
  id?: string
  kicker: string
  title: string
  description: string
  ctaLabel: string
  ctaTo: string
  background?: string
}

export default function HeroSection({
  id = 'inicio',
  kicker,
  title,
  description,
  ctaLabel,
  ctaTo,
  background = DEFAULT_HERO_BG,
}: HeroSectionProps) {
  return (
    <section
      id={id}
      className="flex min-h-[760px] flex-col justify-center px-[6vw] pb-24 pt-40 text-white"
      style={{ background }}
    >
      <div className="flex max-w-3xl flex-col gap-7">
        <div className="text-sm tracking-[.2em] text-gold uppercase">{kicker}</div>
        <h1 className="font-display text-5xl leading-[1.02] font-medium md:text-7xl">{title}</h1>
        <p className="max-w-xl text-lg leading-relaxed opacity-90">{description}</p>
        <Link
          to={ctaTo}
          className="self-start rounded-full bg-gold px-8 py-4 font-semibold text-navy-800 shadow-xl"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  )
}
