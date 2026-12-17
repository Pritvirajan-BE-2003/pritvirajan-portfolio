import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useSceneTier } from '../../hooks/useSceneTier'
import { EditorialContainer } from '../layout/EditorialContainer'
import { EditorialGrid } from '../layout/EditorialGrid'
import { StaticArchitecturalPlate } from '../three/StaticArchitecturalPlate'
import { ErrorBoundary } from '../ui/ErrorBoundary'
import { HairlineRule } from '../ui/HairlineRule'

const LazyHeroCanvas = lazy(() => import('../three/HeroCanvas'))

interface HeroSectionProps {
  readonly name: string
  readonly editionLabel: string
}

export function HeroSection({ name, editionLabel }: HeroSectionProps) {
  const sceneTier = useSceneTier()
  const stageRef = useRef<HTMLDivElement>(null)
  const [isStageVisible, setIsStageVisible] = useState(true)
  const [contextLost, setContextLost] = useState(false)

  useEffect(() => {
    const element = stageRef.current
    if (!element || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          setIsStageVisible(entry.isIntersecting)
        }
      },
      { threshold: 0.05 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const shouldRender3D = sceneTier !== 'static' && !contextLost

  return (
    <section
      id="hero"
      aria-labelledby="hero-masthead-heading"
      className="relative scroll-mt-16 overflow-x-clip md:scroll-mt-20"
    >
      {/* Subtle atmospheric charcoal-crimson depth behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 72% 42%, rgba(158, 27, 40, 0.12) 0%, rgba(11, 11, 13, 0) 70%)',
        }}
      />

      <EditorialContainer framed className="relative z-10">
        <div className="py-10 xs:py-12 sm:py-14 md:py-16 lg:py-20 xl:py-24">
          {/* Broadsheet Dateline */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-500 xs:text-[11px]">
            <span>{editionLabel}</span>
            <span className="inline-flex items-center gap-2 text-ivory-300">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 bg-crimson-500"
              />
              <span>00 / FRONT PAGE</span>
            </span>
          </div>

          <HairlineRule tone="crimson" className="mb-8 sm:mb-10 lg:mb-12" />

          {/* Mobile: Vertical composition | Tablet (md): Balanced 2-col | Desktop (lg+): Asymmetric 7/5 split */}
          <EditorialGrid variant="asymmetric" className="items-stretch">
            {/* Editorial Typography & CTAs Column */}
            <div className="flex min-w-0 flex-col justify-between md:col-span-7">
              <div>
                <div className="mb-5 flex flex-col gap-1.5 border-l-2 border-crimson-500 pl-3.5 sm:mb-6 sm:pl-4">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-ivory-100 sm:text-sm">
                    SOFTWARE DEVELOPER
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-crimson-400 sm:text-xs">
                    REACT.JS | TYPESCRIPT
                  </p>
                </div>

                {/* Immediate LCP Main Heading */}
                <h1
                  id="hero-masthead-heading"
                  className="font-serif font-semibold text-[clamp(2.35rem,10.5vw,3.5rem)] leading-[0.94] tracking-[-0.025em] text-ivory-100 sm:text-[clamp(2.85rem,6.8vw,3.85rem)] md:text-[clamp(2.55rem,5.2vw,3.35rem)] lg:text-[clamp(3.35rem,5.2vw,5.5rem)]"
                >
                  {name}
                </h1>

                <p className="mt-5 max-w-[48ch] text-sm leading-relaxed text-ivory-300 sm:mt-6 sm:text-base lg:text-lg lg:leading-[1.65]">
                  Crafting resilient frontend architectures, high-contrast
                  editorial interfaces, and purposeful interactive web systems
                  with React, TypeScript, and WebGL.
                </p>
              </div>

              {/* Responsive Touch-Friendly CTAs (44px+ min-height) */}
              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href="#projects"
                  className="editorial-cta-primary inline-flex min-h-[48px] w-full items-center justify-between gap-3 border border-crimson-500 bg-crimson-600 px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-ivory-50 no-underline transition-colors active:bg-crimson-500 sm:w-auto sm:justify-center"
                >
                  <span>VIEW SELECTED WORK</span>
                  <ArrowDownRight
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#contact"
                  className="editorial-cta-secondary inline-flex min-h-[48px] w-full items-center justify-between gap-3 border border-[var(--color-rule-strong)] bg-charcoal-900 px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-ivory-100 no-underline transition-colors active:bg-charcoal-800 sm:w-auto sm:justify-center"
                >
                  <span>CONTACT ME</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-crimson-400"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Framed Architectural Monolith Stage (3D or Matching Static Plate) */}
            <div className="min-w-0 md:col-span-5">
              <div
                ref={stageRef}
                aria-label="Interactive 3D architectural monolith centerpiece"
                className="relative flex aspect-square min-h-[320px] w-full flex-col overflow-hidden border border-[var(--color-rule-strong)] bg-charcoal-900/70 xs:min-h-[350px] sm:aspect-[5/4] sm:min-h-[380px] md:aspect-auto md:h-full md:min-h-[380px] lg:min-h-[470px] xl:min-h-[530px]"
              >
                {/* Architectural Corner Registration Marks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 left-2.5 z-20 h-2.5 w-2.5 border-t border-l border-crimson-400/80"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 right-2.5 z-20 h-2.5 w-2.5 border-t border-r border-crimson-400/80"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 h-2.5 w-2.5 border-b border-l border-crimson-400/80"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 bottom-2.5 z-20 h-2.5 w-2.5 border-r border-b border-crimson-400/80"
                />

                {/* Top Plate Annotation */}
                <div className="pointer-events-none absolute top-3.5 right-5 left-5 z-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-500">
                  <span>FIG. 01 // MONOLITH</span>
                  <span>
                    {shouldRender3D ? `WEBGL // ${sceneTier}` : 'PLATE // STATIC'}
                  </span>
                </div>

                {/* 3D Canvas / Lazy Fallback */}
                <div className="relative h-full w-full flex-1">
                  {shouldRender3D ? (
                    <ErrorBoundary fallback={<StaticArchitecturalPlate />}>
                      <Suspense fallback={<StaticArchitecturalPlate />}>
                        <LazyHeroCanvas
                          tier={sceneTier}
                          isVisible={isStageVisible}
                          onContextLost={() => setContextLost(true)}
                        />
                      </Suspense>
                    </ErrorBoundary>
                  ) : (
                    <StaticArchitecturalPlate />
                  )}
                </div>

                {/* Bottom Plate Caption */}
                <div className="pointer-events-none relative z-20 flex items-center justify-between border-t border-[var(--color-rule)] bg-charcoal-950/80 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-500">
                  <span>OBSIDIAN LATTICE</span>
                  <span className="text-ivory-300">
                    {sceneTier === 'desktop'
                      ? 'POINTER PARALLAX'
                      : sceneTier === 'tablet'
                        ? 'ADAPTIVE VIEW'
                        : sceneTier === 'mobile'
                          ? 'LITE 3D'
                          : 'REDUCED MOTION'}
                  </span>
                </div>
              </div>
            </div>
          </EditorialGrid>
        </div>
      </EditorialContainer>
    </section>
  )
}
