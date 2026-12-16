import {
  ArrowUpRight,
  Briefcase,
  GitBranch,
  Globe,
  Mail,
  Phone,
} from 'lucide-react'
import { useRef } from 'react'
import { useGsapScroll } from '../../hooks/useGsapScroll'
import type { ContactChannel } from '../../types/portfolio'
import { EditorialGrid } from '../layout/EditorialGrid'
import { SectionHeader } from '../layout/SectionHeader'
import { SectionShell } from '../layout/SectionShell'
import { HairlineRule } from '../ui/HairlineRule'

interface ContactSectionProps {
  readonly name: string
  readonly headline: string
  readonly contacts: readonly ContactChannel[]
}

function renderChannelIcon(kind: ContactChannel['kind']) {
  const iconClass = 'h-4 w-4 shrink-0 text-crimson-400'
  switch (kind) {
    case 'email':
      return <Mail className={iconClass} aria-hidden="true" />
    case 'phone':
      return <Phone className={iconClass} aria-hidden="true" />
    case 'linkedin':
      return <Briefcase className={iconClass} aria-hidden="true" />
    case 'github':
      return <GitBranch className={iconClass} aria-hidden="true" />
    case 'other':
      return <Globe className={iconClass} aria-hidden="true" />
  }
}

export function ContactSection({
  name,
  headline,
  contacts,
}: ContactSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  useGsapScroll(sectionRef)

  return (
    <SectionShell id="contact" headingId="contact-heading">
      <div ref={sectionRef}>
        <SectionHeader
          id="contact-heading"
          index="09"
          kicker="Correspondence"
          title="Contact"
          summary="Open to software development opportunities in React.js, TypeScript, and modern frontend engineering."
        />

        <EditorialGrid variant="asymmetric" className="items-start">
          <div
            data-gsap="fade-up"
            className="min-w-0 md:col-span-5 lg:col-span-6"
          >
            <p className="font-serif text-2xl font-medium leading-[1.35] text-ivory-100 sm:text-3xl">
              {name}
            </p>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-crimson-400">
              {headline}
            </p>

            <HairlineRule tone="subtle" className="my-6" />

            <p className="max-w-[52ch] text-sm leading-relaxed text-ivory-300 sm:text-base">
              Available for frontend and full-stack React/TypeScript roles,
              product engineering collaborations, and technical discussions.
            </p>
          </div>

          <div
            data-gsap="fade-up"
            className="min-w-0 border border-[var(--color-rule-strong)] bg-charcoal-900/55 p-5 sm:p-6 md:col-span-7 lg:col-span-6"
          >
            <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-500">
              <span>DIRECT CHANNELS</span>
              <Mail className="h-4 w-4 text-crimson-400" aria-hidden="true" />
            </div>

            <HairlineRule tone="strong" className="mb-2" />

            <ul className="m-0 list-none divide-y divide-[var(--color-rule)] p-0">
              {contacts.map((channel) => {
                const isExternal =
                  channel.kind === 'linkedin' ||
                  channel.kind === 'github' ||
                  channel.kind === 'other'

                return (
                  <li key={channel.id}>
                    <a
                      href={channel.href}
                      aria-label={channel.ariaLabel ?? `${channel.label}: ${channel.value}`}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="editorial-link flex min-h-[58px] items-center justify-between gap-3 py-3 text-ivory-100 no-underline active:bg-charcoal-850/60"
                    >
                      <span className="flex min-w-0 items-center gap-3.5">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--color-rule)] bg-charcoal-950">
                          {renderChannelIcon(channel.kind)}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-500">
                            {channel.label}
                          </span>
                          <span className="block break-all text-sm font-medium text-ivory-100 sm:text-base">
                            {channel.value}
                          </span>
                        </span>
                      </span>

                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-crimson-400"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </EditorialGrid>
      </div>
    </SectionShell>
  )
}
