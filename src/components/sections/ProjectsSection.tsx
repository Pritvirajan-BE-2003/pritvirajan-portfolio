import { Cpu } from 'lucide-react'
import { useRef } from 'react'
import { useGsapScroll } from '../../hooks/useGsapScroll'
import type { ProjectItem } from '../../types/portfolio'
import { EditorialGrid } from '../layout/EditorialGrid'
import { SectionHeader } from '../layout/SectionHeader'
import { SectionShell } from '../layout/SectionShell'
import { FolioBadge } from '../ui/FolioBadge'
import { HairlineRule } from '../ui/HairlineRule'

interface ProjectsSectionProps {
  readonly projects: readonly ProjectItem[]
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  useGsapScroll(sectionRef)

  return (
    <SectionShell id="projects" headingId="projects-heading">
      <div ref={sectionRef}>
        <SectionHeader
          id="projects-heading"
          index="05"
          kicker="Selected Work"
          title="Selected Projects"
          summary="Documented engineering work presented accurately with scope, architecture, and implementation status."
        />

        <div className="space-y-8">
          {projects.map((project) => (
            <article
              key={project.id}
              data-gsap="fade-up"
              className="editorial-card border border-[var(--color-rule-strong)] bg-charcoal-900/50 p-5 transition-colors sm:p-7 lg:p-9"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs tracking-[0.16em] text-crimson-400">
                    PROJECT {project.index}
                  </span>
                  {project.categoryLabel ? (
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ivory-500">
                      {project.categoryLabel}
                    </span>
                  ) : null}
                </div>

                <FolioBadge status={project.status} />
              </div>

              <EditorialGrid variant="asymmetric" className="items-start">
                <div className="min-w-0 md:col-span-6 lg:col-span-5">
                  <div className="mb-3 inline-flex items-center gap-2 text-crimson-400">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-500">
                      System Overview
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold leading-[1.12] tracking-[-0.015em] text-ivory-100 sm:text-3xl lg:text-[2rem]">
                    {project.title}
                  </h3>

                  {project.summary ? (
                    <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-ivory-300 sm:text-base">
                      {project.summary}
                    </p>
                  ) : null}

                  <HairlineRule tone="subtle" className="my-5" />

                  {project.stack.length > 0 ? (
                    <div>
                      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-500">
                        Core Subsystems &amp; Concepts
                      </p>
                      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                        {project.stack.map((item) => (
                          <li
                            key={item}
                            className="inline-flex min-h-[32px] items-center border border-[var(--color-rule)] bg-charcoal-950/80 px-2.5 py-1 font-mono text-[11px] text-ivory-100"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>

                <div className="min-w-0 border-t border-[var(--color-rule)] pt-6 md:col-span-6 md:border-t-0 md:border-l md:pt-0 md:pl-8 lg:col-span-7 lg:pl-10">
                  <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-500">
                    Implemented Features &amp; Scope
                  </p>

                  <ul className="m-0 list-none divide-y divide-[var(--color-rule)] p-0">
                    {project.highlights.map((feature, index) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 py-3 first:pt-0 last:pb-0 text-sm leading-relaxed text-ivory-300 sm:text-[0.95rem]"
                      >
                        <span className="mt-0.5 shrink-0 font-mono text-[11px] text-crimson-400">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{feature}</span>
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
