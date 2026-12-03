interface SectionHeadingProps {
  children: React.ReactNode
  className?: string
}

export default function SectionHeading({ children, className = '' }: SectionHeadingProps) {
  return (
    <h2 className={`font-display text-5xl font-medium leading-[1.1] ${className}`.trim()}>
      {children}
    </h2>
  )
}
