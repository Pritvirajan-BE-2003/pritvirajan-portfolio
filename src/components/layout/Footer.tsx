import { ArrowUp } from 'lucide-react'
import type { NavItem } from '../../types/portfolio'
import { HairlineRule } from '../ui/HairlineRule'
import { EditorialContainer } from './EditorialContainer'

interface FooterProps {
  readonly brandName: string
  readonly headline: string
  readonly items: readonly NavItem[]
}

export function Footer({ brandName, headline, items }: FooterProps) {
  return (
    <footer className="border-t border-[var(--color-rule-strong)] bg-charcoal-950">
      <EditorialContainer framed>
        <div className="py-10 sm:py-12 lg:py-14">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            {/* Colophon Identity */}
            <div className="md:col-span-5">
              <p className="font-serif text-2xl font-semibold tracking-[0.04em] text-ivory-100">
                {brandName}
              </p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-500">
                {headline}
              </p>
            </div>

            {/* Section Index Links */}
            <nav
              aria-label="Footer navigation"
              className="md:col-span-5"
            >
              <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-1 p-0 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ivory-300 no-underline"
                    >
                      <span className="text-crimson-400">{item.index}</span>
                      <span>{item.shortLabel}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Back to Top */}
            <div className="flex md:col-span-2 md:justify-end">
              <a
                href="#hero"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--color-rule-strong)] bg-charcoal-900 px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-100 no-underline transition-colors active:bg-charcoal-800 hover:border-crimson-400"
              >
                <span>Top</span>
                <ArrowUp className="h-3.5 w-3.5 text-crimson-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          <HairlineRule tone="subtle" className="my-6 sm:my-8" />

          <div className="flex flex-col gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ivory-500 sm:flex-row sm:items-center sm:justify-between">
            <span>{brandName}</span>
            <span>Built with React, TypeScript, Tailwind CSS &amp; Three.js</span>
          </div>
        </div>
      </EditorialContainer>
    </footer>
  )
}
