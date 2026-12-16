import type { ReactNode } from 'react'
import type { SectionId } from '../../types/portfolio'
import { HairlineRule } from '../ui/HairlineRule'
import { EditorialContainer } from './EditorialContainer'

interface SectionShellProps {
  readonly id: SectionId
  readonly headingId?: string
  readonly children: ReactNode
  readonly showTopRule?: boolean
  readonly className?: string
}

export function SectionShell({
  id,
  headingId,
  children,
  showTopRule = true,
  className = '',
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-16 md:scroll-mt-20 ${className}`.trim()}
    >
      <EditorialContainer framed>
        {showTopRule ? <HairlineRule tone="subtle" /> : null}
        <div className="py-14 sm:py-16 md:py-20 lg:py-24">{children}</div>
      </EditorialContainer>
    </section>
  )
}
