import { GraduationCap } from 'lucide-react'
import { useRef } from 'react'
import { useGsapScroll } from '../../hooks/useGsapScroll'
import type { EducationItem } from '../../types/portfolio'
import { EditorialGrid } from '../layout/EditorialGrid'
import { SectionHeader } from '../layout/SectionHeader'
import { SectionShell } from '../layout/SectionShell'
import { HairlineRule } from '../ui/HairlineRule'

interface EducationSectionProps {
  readonly items: readonly EducationItem[]
}

export function EducationSection({ items }: EducationSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  useGsapScroll(sectionRef)

  return (
    <SectionShell id="education" headingId="education-heading">
      <div ref={sectionRef}>
        <SectionHeader
          id="education-heading"
          index="07"
          kicker="Academic Background"
          title="Education"
        />

        <div className="space-y-6">
          {items.map((item) => (
            <article
              key={item.id}
              data-gsap="fade-up"
              className="border border-[var(--color-rule-strong)] bg-charcoal-900/50 p-5 sm:p-7 lg:p-9"
            >
              <EditorialGrid variant="asymmetric" className="items-start">
                <div className="min-w-0 md:col-span-7">
                  <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-crimson-400">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>Undergraduate Degree</span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold leading-tight text-ivory-100 sm:text-3xl">
                    {[item.degree, item.field].filter(Boolean).join(' ')}
                  </h3>

                  {item.institution ? (
                    <p className="mt-3 text-sm text-ivory-300 sm:text-base">
                      {item.institution}
                    </p>
                  ) : null}
                </div>

                <div className="min-w-0 border-t border-[var(--color-rule)] pt-5 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                  <dl className="m-0 divide-y divide-[var(--color-rule)]">
                    {item.university ? (
                      <div className="pb-3">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-500">
                          University
                        </dt>
                        <dd className="mt-1 ml-0 text-sm text-ivory-100 sm:text-base">
                          {item.university}
                        </dd>
                      </div>
                    ) : null}

                    {item.cgpa ? (
                      <div className="pt-3">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-500">
                          Academic Performance
                        </dt>
                        <dd className="mt-1 ml-0 font-mono text-base font-medium text-ivory-100">
                          CGPA {item.cgpa}
                        </dd>
                      </div>
                    ) : null}

                    {item.period ? (
                      <div className="pt-3">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-500">
                          Period
                        </dt>
                        <dd className="mt-1 ml-0 font-mono text-sm text-ivory-300">
                          {item.period}
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                </div>
              </EditorialGrid>

              <HairlineRule tone="subtle" className="mt-6 hidden md:block" />
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  )
}
