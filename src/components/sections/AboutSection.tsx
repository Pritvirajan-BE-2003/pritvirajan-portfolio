import { useRef } from 'react'
import { useGsapScroll } from '../../hooks/useGsapScroll'
import type { AboutHighlight } from '../../types/portfolio'
import { EditorialGrid } from '../layout/EditorialGrid'
import { SectionHeader } from '../layout/SectionHeader'
import { SectionShell } from '../layout/SectionShell'
import { HairlineRule } from '../ui/HairlineRule'

interface AboutSectionProps {
  readonly lead?: string
  readonly body: readonly string[]
  readonly highlights: readonly AboutHighlight[]
}

export function AboutSection({
  lead,
  body,
  highlights,
}: AboutSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  useGsapScroll(sectionRef)

  return (
    <SectionShell id="about" headingId="about-heading">
      <div ref={sectionRef}>
        <SectionHeader
          id="about-heading"
          index="01"
          kicker="About"
          title="From Electronics Engineering to Software Development"
        />

        <EditorialGrid variant="asymmetric" className="items-start">
          {/* Editorial Narrative Column */}
          <div className="min-w-0 md:col-span-7 lg:col-span-8">
            {lead ? (
              <p
                data-gsap="fade-up"
                className="border-l-2 border-crimson-500 pl-4 font-serif text-xl leading-[1.4] text-ivory-100 sm:pl-5 sm:text-2xl lg:text-[1.75rem]"
              >
                {lead}
              </p>
            ) : null}

            <div data-gsap="rule-draw" className="my-6 sm:my-7">
              <HairlineRule tone="subtle" />
            </div>

            <div className="space-y-4 sm:space-y-5">
              {body.map((paragraph, index) => (
                <p
                  key={index}
                  data-gsap="fade-up"
                  className="max-w-[64ch] text-sm leading-[1.75] text-ivory-300 sm:text-base lg:text-[1.0625rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Broadsheet Profile Dossier Rail */}
          <aside
            aria-label="Profile summary"
            data-gsap="fade-up"
            className="min-w-0 border border-[var(--color-rule-strong)] bg-charcoal-900/55 p-5 sm:p-6 md:col-span-5 lg:col-span-4"
          >
            <div className="mb-4 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-500">
              <span>DOSSIER // PROFILE</span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 bg-crimson-500"
              />
            </div>

            <HairlineRule tone="strong" className="mb-4" />

            <dl className="m-0 divide-y divide-[var(--color-rule)]">
              {highlights.map((item) => (
                <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-crimson-400">
                    {item.label}
                  </dt>
                  <dd className="mt-1 ml-0 text-sm leading-snug text-ivory-100">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </EditorialGrid>
      </div>
    </SectionShell>
  )
}
