interface SectionHeadingProps {
  number: string
  eyebrow: string
  title: string
  description?: string
  compact?: boolean
}

export function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  compact = false,
}: SectionHeadingProps) {
  return (
    <div className={compact ? 'section-heading compact' : 'section-heading'}>
      <div>
        <div className="section-label"><span>{number}</span> {eyebrow}</div>
        <h2>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  )
}
