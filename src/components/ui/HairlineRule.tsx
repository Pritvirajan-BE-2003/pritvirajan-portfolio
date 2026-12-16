interface HairlineRuleProps {
  readonly orientation?: 'horizontal' | 'vertical'
  readonly tone?: 'subtle' | 'strong' | 'crimson'
  readonly className?: string
}

const TONE_CLASSES: Record<NonNullable<HairlineRuleProps['tone']>, string> = {
  subtle: 'bg-[var(--color-rule)]',
  strong: 'bg-[var(--color-rule-strong)]',
  crimson: 'bg-crimson-500',
}

export function HairlineRule({
  orientation = 'horizontal',
  tone = 'subtle',
  className = '',
}: HairlineRuleProps) {
  const dimensionClass =
    orientation === 'horizontal' ? 'h-px w-full' : 'w-px h-full'

  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={`${dimensionClass} ${TONE_CLASSES[tone]} shrink-0 ${className}`.trim()}
    />
  )
}
