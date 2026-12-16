import { Award } from 'lucide-react'
import { useRef } from 'react'
import { useGsapScroll } from '../../hooks/useGsapScroll'
import type { CertificationItem } from '../../types/portfolio'
import { EditorialGrid } from '../layout/EditorialGrid'
import { SectionHeader } from '../layout/SectionHeader'
import { SectionShell } from '../layout/SectionShell'
import { HairlineRule } from '../ui/HairlineRule'

interface CertificationsSectionProps {
  readonly items: readonly CertificationItem[]
}

export function CertificationsSection({ items }: CertificationsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  useGsapScroll(sectionRef)

  return (
    <SectionShell id="certifications" headingId="certifications-heading">
      <div ref={sectionRef}>
        <SectionHeader
          id="certifications-heading"
          index="08"
          kicker="Credentials"
          title="Certifications"
          summary="Verified training and domain certifications spanning web development, analytics, IoT, employability, and automotive ECU simulation."
        />

        <EditorialGrid variant="asymmetric" className="items-start">
          {/* Editorial Summary Rail */}
          <aside
            data-gsap="fade-up"
            className="min-w-0 border border-[var(--color-rule-strong)] bg-charcoal-900/45 p-5 sm:p-6 md:col-span-4"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-500">
              <span>CREDENTIAL ARCHIVE</span>
              <Award className="h-4 w-4 text-crimson-400" aria-hidden="true" />
            </div>

            <HairlineRule tone="strong" className="my-4" />

            <p className="font-serif text-4xl font-semibold leading-none text-ivory-100 sm:text-5xl">
              {String(items.length).padStart(2, '0')}
            </p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-300">
              Recorded Certifications
            </p>
          </aside>

          {/* Numbered Credential Grid */}
          <div className="min-w-0 md:col-span-8">
            <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
              {items.map((cert) => (
                <li
                  key={cert.id}
                  data-gsap="fade-up"
                  className="editorial-card flex min-w-0 flex-col justify-between border border-[var(--color-rule-strong)] bg-charcoal-900/50 p-5 transition-colors"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tracking-[0.16em] text-crimson-400">
                      {cert.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 bg-ivory-500/60"
                    />
                  </div>

                  <div>
                    <h3 className="font-serif text-xl font-semibold leading-snug text-ivory-100 sm:text-2xl">
                      {cert.title}
                    </h3>
                    {cert.issuer ? (
                      <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ivory-300">
                        {cert.issuer}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </EditorialGrid>
      </div>
    </SectionShell>
  )
}
