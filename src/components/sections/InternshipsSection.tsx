import { Calendar, MapPin } from 'lucide-react'
import { useRef } from 'react'
import { useGsapScroll } from '../../hooks/useGsapScroll'
import type { InternshipItem } from '../../types/portfolio'
import { SectionHeader } from '../layout/SectionHeader'
import { SectionShell } from '../layout/SectionShell'
import { FolioBadge } from '../ui/FolioBadge'
import { HairlineRule } from '../ui/HairlineRule'

interface InternshipsSectionProps {
  readonly items: readonly InternshipItem[]
}

export function InternshipsSection({ items }: InternshipsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  useGsapScroll(sectionRef)

  return (
    <SectionShell id="internships" headingId="internships-heading">
      <div ref={sectionRef}>
        <SectionHeader
          id="internships-heading"
          index="04"
          kicker="Early Career & Training"
          title="Internships & Industrial Training"
          summary="Structured internship and industrial training engagements completed prior to full-time professional practice."
        />

        <ol className="relative m-0 grid list-none grid-cols-1 gap-5 p-0 lg:grid-cols-3 lg:gap-6">
          {items.map((item) => (
            <li key={item.id} data-gsap="fade-up" className="min-w-0">
              <article className="editorial-card flex h-full flex-col justify-between border border-[var(--color-rule-strong)] bg-charcoal-900/50 p-5 transition-colors sm:p-6">
                <div>
                  {/* Index & Classification Header */}
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-crimson-400">
                      TRAINING // {item.index}
                    </span>
                    <FolioBadge
                      label={item.kind}
                      className={
                        item.kind === 'Internship'
                          ? 'border-crimson-500/55 bg-crimson-950/55 text-ivory-100'
                          : ''
                      }
                    />
                  </div>

                  {/* Organization & Role */}
                  <h3 className="font-serif text-xl font-semibold leading-tight text-ivory-100 sm:text-2xl">
                    {item.organization}
                  </h3>

                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-crimson-400">
                    {item.role}
                  </p>

                  <HairlineRule tone="subtle" className="my-4" />

                  {/* Verified Metadata */}
                  <dl className="m-0 space-y-2.5 text-sm">
                    <div className="flex items-start gap-2.5">
                      <MapPin
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ivory-500"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="sr-only">Location</dt>
                        <dd className="ml-0 text-ivory-300">{item.location}</dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Calendar
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ivory-500"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="sr-only">Duration</dt>
                        <dd className="ml-0 font-mono text-xs text-ivory-100">
                          {item.duration}
                          {item.period ? (
                            <span className="text-ivory-500">
                              {' '}
                              · {item.period}
                            </span>
                          ) : null}
                        </dd>
                      </div>
                    </div>

                    {item.domain ? (
                      <div className="pt-1">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-500">
                          Domain
                        </dt>
                        <dd className="mt-0.5 ml-0 text-sm text-ivory-300">
                          {item.domain}
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </SectionShell>
  )
}
