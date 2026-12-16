import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useRef, type RefObject } from 'react'
import type { NavItem } from '../../types/portfolio'
import { HairlineRule } from '../ui/HairlineRule'

interface MobileNavDrawerProps {
  readonly isOpen: boolean
  readonly onClose: () => void
  readonly items: readonly NavItem[]
  readonly brandName: string
  readonly headline: string
  readonly returnFocusRef: RefObject<HTMLButtonElement | null>
}

export function MobileNavDrawer({
  isOpen,
  onClose,
  items,
  brandName,
  headline,
  returnFocusRef,
}: MobileNavDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !drawerRef.current) return

      const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    const triggerButton = returnFocusRef.current
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      triggerButton?.focus()
    }
  }, [isOpen, onClose, returnFocusRef])

  if (!isOpen) return null

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-50 flex md:hidden"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-xs"
      />

      {/* Drawer Panel */}
      <div
        ref={drawerRef}
        className="relative z-10 ml-auto flex h-full w-full max-w-sm flex-col border-l border-[var(--color-rule-strong)] bg-charcoal-950 px-5 py-4 shadow-2xl"
      >
        <div className="flex min-h-[44px] items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-serif text-base font-semibold tracking-[0.06em] text-ivory-100">
              {brandName}
            </p>
            <p className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-ivory-500">
              Index
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--color-rule-strong)] bg-charcoal-900 text-ivory-100 active:bg-charcoal-800"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <HairlineRule tone="strong" className="my-4" />

        <nav aria-label="Mobile sections" className="flex-1 overflow-y-auto">
          <ul className="m-0 list-none divide-y divide-[var(--color-rule)] p-0">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={onClose}
                  className="flex min-h-[52px] items-center justify-between gap-4 py-3 text-ivory-100 no-underline active:bg-charcoal-900"
                >
                  <span className="flex min-w-0 items-baseline gap-3">
                    <span className="font-mono text-xs text-crimson-400">
                      {item.index}
                    </span>
                    <span className="truncate font-serif text-2xl font-medium tracking-[-0.01em]">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-ivory-500"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <HairlineRule tone="subtle" className="my-4" />

        <div className="pb-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-500">
            {headline}
          </p>
        </div>
      </div>
    </div>
  )
}
