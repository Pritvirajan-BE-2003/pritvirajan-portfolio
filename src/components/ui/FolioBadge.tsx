import type { ProjectStatus } from '../../types/portfolio'

interface FolioBadgeProps {
  readonly label?: string
  readonly status?: ProjectStatus
  readonly className?: string
}

const STATUS_LABELS: Record<ProjectStatus, string> = {
  completed: 'Completed',
  'in-progress': 'In Progress',
  planned: 'Planned',
  simulation: 'Simulation',
}

const STATUS_STYLES: Record<ProjectStatus, string> = {
  completed: 'border-ivory-300/30 bg-charcoal-850 text-ivory-100',
  'in-progress': 'border-crimson-500/60 bg-crimson-950/60 text-ivory-100',
  planned: 'border-[var(--color-rule)] bg-charcoal-900 text-ivory-300',
  simulation: 'border-crimson-500/45 bg-charcoal-900 text-ivory-100',
}

export function FolioBadge({ label, status, className = '' }: FolioBadgeProps) {
  const displayLabel = label ?? (status ? STATUS_LABELS[status] : '')
  const toneClass = status
    ? STATUS_STYLES[status]
    : 'border-[var(--color-rule)] bg-charcoal-900 text-ivory-300'

  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] leading-none ${toneClass} ${className}`.trim()}
    >
      {status === 'in-progress' ? (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-crimson-400"
        />
      ) : null}
      {displayLabel}
    </span>
  )
}
