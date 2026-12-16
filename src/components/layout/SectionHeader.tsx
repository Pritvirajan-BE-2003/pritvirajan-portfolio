import { HairlineRule } from '../ui/HairlineRule'

interface SectionHeaderProps {
  readonly id: string
  readonly index: string
  readonly kicker: string
  readonly title: string
  readonly summary?: string
}

export function SectionHeader({
  id,
  index,
  kicker,
  title,
  summary,
}: SectionHeaderProps) {
  return (
    <header className="mb-8 sm:mb-10 lg:mb-12">
      <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ivory-300">
        <span className="text-crimson-400">{index}</span>
        <span aria-hidden="true" className="text-ivory-500">
          /
        </span>
        <span>{kicker}</span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end md:gap-8">
        <h2
          id={id}
          className="md:col-span-7 font-serif font-semibold text-[length:var(--text-section-title)] leading-[1.06] tracking-[-0.02em] text-ivory-100"
        >
          {title}
        </h2>
        {summary ? (
          <p className="md:col-span-5 max-w-[46ch] text-sm leading-relaxed text-ivory-300 sm:text-base">
            {summary}
          </p>
        ) : null}
      </div>

      <HairlineRule tone="strong" className="mt-5 sm:mt-6" />
    </header>
  )
}
