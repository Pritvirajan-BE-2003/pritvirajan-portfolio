import { useRef } from 'react'
import { useGsapScroll } from '../../hooks/useGsapScroll'
import type { ExperienceItem } from '../../types/portfolio'
import { EditorialGrid } from '../layout/EditorialGrid'
import { SectionHeader } from '../layout/SectionHeader'
import { SectionShell } from '../layout/SectionShell'
import { FolioBadge } from '../ui/FolioBadge'
import { HairlineRule } from '../ui/HairlineRule'

interface ExperienceSectionProps {
  readonly items: readonly ExperienceItem[]
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  useGsapScroll(sectionRef)

  return (
    <SectionShell id="experience" headingId="experience-heading">
      <div ref={sectionRef}>
        <SectionHeader
          id="experience-heading"
          index="03"
          kicker="Professional Experience"
          title="Namadhu Aran Media"
          summary="Contributing to frontend engineering, publishing workflows, edge deployment, and platform operations for a Tamil digital publishing platform."
        />

        <div className="space-y-10">
          {items.map((item) => (
            <article
              key={item.id}
              data-gsap="fade-up"
              className="border border-[var(--color-rule-strong)] bg-charcoal-900/45 p-5 sm:p-7 lg:p-9"
            >
              <EditorialGrid variant="asymmetric" className="items-start">
                {/* Role & Tenure Column */}
                <div className="min-w-0 md:col-span-5 lg:col-span-4">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <FolioBadge label="Experience // Verified" />
                  </div>

                  <h3 className="font-serif text-2xl font-semibold leading-tight text-ivory-100 sm:text-3xl">
                    {item.organization}
                  </h3>

                  {item.role ? (
                    <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-crimson-400">
                      {item.role}
                    </p>
                  ) : null}

                  {item.period ? (
                    <p className="mt-2 font-mono text-xs text-ivory-300">
                      {item.period}
                    </p>
                  ) : null}

                  <HairlineRule tone="subtle" className="my-5" />

                  {item.stack.length > 0 ? (
                    <div>
                      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-500">
                        Platform &amp; Technologies
                      </p>
                      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                        {item.stack.map((tech) => (
                          <li
                            key={tech}
                            className="inline-flex min-h-[32px] items-center border border-[var(--color-rule)] bg-charcoal-950/80 px-2.5 py-1 font-mono text-[11px] text-ivory-300"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>

                {/* Contributions & Responsibilities Column */}
                <div className="min-w-0 border-t border-[var(--color-rule)] pt-6 md:col-span-7 md:border-t-0 md:border-l md:pt-0 md:pl-8 lg:col-span-8 lg:pl-10">
                  {item.summary ? (
                    <p className="mb-6 max-w-[64ch] text-sm leading-relaxed text-ivory-100 sm:text-base">
                      {item.summary}
                    </p>
                  ) : null}

                  <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-500">
                    Key Contributions &amp; Responsibilities
                  </p>

                  <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-3.5">
                    {item.highlights.map((point, index) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 border-b border-[var(--color-rule)] pb-3 text-sm leading-relaxed text-ivory-300 last:border-b-0 sm:last:border-b"
                      >
                        <span className="mt-0.5 shrink-0 font-mono text-[11px] text-crimson-400">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </EditorialGrid>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  )
}
