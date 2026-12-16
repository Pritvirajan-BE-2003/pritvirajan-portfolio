import { Menu } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import type { NavItem } from '../../types/portfolio'
import { EditorialContainer } from './EditorialContainer'
import { MobileNavDrawer } from './MobileNavDrawer'

interface MastheadProps {
  readonly brandName: string
  readonly headline: string
  readonly editionLabel: string
  readonly items: readonly NavItem[]
}

export function Masthead({
  brandName,
  headline,
  editionLabel,
  items,
}: MastheadProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const handleClose = useCallback(() => {
    setIsDrawerOpen(false)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--color-rule)] bg-charcoal-950/92 backdrop-blur-md">
        <EditorialContainer framed>
          {/* Desktop Editorial Dateline Strip (1024px+) */}
          <div className="hidden items-center justify-between border-b border-[var(--color-rule)] py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-500 lg:flex">
            <span>{editionLabel}</span>
            <span className="text-ivory-300">{headline}</span>
          </div>

          {/* Primary Navigation Bar */}
          <div className="flex min-h-[56px] items-center justify-between gap-4 py-1.5">
            <a
              href="#hero"
              className="inline-flex min-h-[44px] min-w-0 shrink-0 items-center gap-2.5 text-ivory-100 no-underline"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 bg-crimson-500"
              />
              <span className="font-serif text-lg font-semibold tracking-[0.06em] sm:text-xl md:hidden lg:inline">
                {brandName}
              </span>
              <span className="hidden font-serif text-base font-semibold tracking-[0.05em] md:inline lg:hidden">
                {brandName.split(' ')[0]}
              </span>
            </a>

            {/* Tablet (768px–1023px) & Desktop (1024px+) Inline Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-0.5 md:flex lg:gap-1.5"
            >
              {items.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 px-1.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-ivory-300 no-underline lg:px-2 lg:text-[11px] lg:tracking-[0.1em]"
                >
                  <span className="hidden text-crimson-400 xl:inline">
                    {item.index}
                  </span>
                  <span>{item.shortLabel}</span>
                </a>
              ))}
            </nav>

            {/* Mobile & Small-Tablet Menu Trigger (< 768px) */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-expanded={isDrawerOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-2 border border-[var(--color-rule-strong)] bg-charcoal-900 px-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-100 active:bg-charcoal-800 md:hidden"
            >
              <span className="hidden xs:inline">Menu</span>
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </EditorialContainer>
      </header>

      <MobileNavDrawer
        isOpen={isDrawerOpen}
        onClose={handleClose}
        items={items}
        brandName={brandName}
        headline={headline}
        returnFocusRef={menuButtonRef}
      />
    </>
  )
}
