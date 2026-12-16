import { ArrowUpRight, FlaskConical, Plus } from 'lucide-react'
import { useRef } from 'react'
import { useGsapScroll } from '../../hooks/useGsapScroll'
import type { ExperimentItem } from '../../types/portfolio'
import { EditorialGrid } from '../layout/EditorialGrid'
import { SectionHeader } from '../layout/SectionHeader'
import { SectionShell } from '../layout/SectionShell'
import { FolioBadge } from '../ui/FolioBadge'
import { HairlineRule } from '../ui/HairlineRule'

interface ExperimentsSectionProps {
  readonly experiments: readonly ExperimentItem[]
}

export function ExperimentsSection({ experiments }: ExperimentsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  useGsapScroll(sectionRef)

  const reservedSlotCount = Math.max(0, 3 - experiments.length)

  return (
    <SectionShell id="experiments" headingId="experiments-heading">
      <div ref={sectionRef}>
        <SectionHeader
          id="experiments-heading"
          index="06"
          kicker="Laboratory"
          title="Experiments and Mini Applications"
          summary="An extensible specimen gallery documenting personal and academic prototypes as they are verified."
        />

        <EditorialGrid variant="three-column" className="items-stretch">
          {experiments.map((experiment) => (
            <article
              key={experiment.id}
              data-gsap="fade-up"
              className="editorial-card flex min-w-0 flex-col justify-between border border-[var(--color-rule-strong)] bg-charcoal-900/55 p-5 transition-colors sm:p-6"
            >
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-crimson-400">
                    <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>EXP. {experiment.index}</span>
                  </span>
                  {experiment.scopeLabel ? (
                    <FolioBadge label={experiment.scopeLabel} />
                  ) : null}
                </div>

                <h3 className="font-serif text-2xl font-semibold leading-tight text-ivory-100">
                  {experiment.title}
                </h3>

                {experiment.summary ? (
                  <p className="mt-3 text-sm leading-relaxed text-ivory-300">
                    {experiment.summary}
                  </p>
                ) : null}
              </div>

              <div className="mt-6">
                <HairlineRule tone="subtle" className="mb-4" />

                {experiment.stack.length > 0 ? (
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {experiment.stack.map((tech) => (
                      <li
                        key={tech}
                        className="inline-flex min-h-[30px] items-center border border-[var(--color-rule)] bg-charcoal-950/80 px-2.5 py-1 font-mono text-[11px] text-ivory-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ivory-500">
                    Original stack unverified · Details omitted
                  </p>
                )}

                {experiment.links.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {experiment.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-ivory-100 no-underline"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-crimson-400" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}

          {/* Extensible Archival Gallery Slots (Tablet & Desktop visual balance) */}
          {Array.from({ length: reservedSlotCount }, (_, idx) => {
            const slotNumber = String(experiments.length + idx + 1).padStart(
              2,
              '0',
            )
            return (
              <div
                key={`reserved-slot-${slotNumber}`}
                aria-hidden="true"
                data-gsap="fade-up"
                className="hidden min-h-[240px] flex-col justify-between border border-dashed border-[var(--color-rule)] bg-charcoal-950/40 p-5 sm:flex sm:p-6"
              >
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-ivory-500">
                  <span>EXP. {slotNumber}</span>
                  <Plus className="h-3.5 w-3.5 text-ivory-500" />
                </div>

                <div className="my-6 border-l border-[var(--color-rule)] pl-3">
                  <p className="font-serif text-lg text-ivory-500">
                    Archival Specimen Slot
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ivory-500/80">
                    Reserved for future verified builds
                  </p>
                </div>

                <HairlineRule tone="subtle" />
              </div>
            )
          })}
        </EditorialGrid>
      </div>
    </SectionShell>
  )
}
