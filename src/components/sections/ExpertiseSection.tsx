import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import {
  DNA_SEQUENCES,
  type CrystalDNANodeSpec,
  type DNASequenceId,
} from '../../data/crystalDNAData'
import type { TesseractTechNode } from '../../data/tesseractData'
import {
  DNA_PHASES,
  useCrystalDNAAnimation,
} from '../../hooks/useCrystalDNAAnimation'
import { useSceneTier } from '../../hooks/useSceneTier'
import type { ExpertiseCategory } from '../../types/portfolio'
import { CrystalDNAFallback } from '../dna/CrystalDNAFallback'
import { CrystalDNAInformationPanel } from '../dna/CrystalDNAInformationPanel'
import { TesseractFallback } from '../tesseract/TesseractFallback'
import { TesseractInformationPanel } from '../tesseract/TesseractInformationPanel'
import type { ExpertiseViewMode } from '../expertise/ExpertiseWebGLStage'
import { SectionHeader } from '../layout/SectionHeader'
import { SectionShell } from '../layout/SectionShell'
import { ErrorBoundary } from '../ui/ErrorBoundary'

const LazyExpertiseWebGLStage = lazy(
  () => import('../expertise/ExpertiseWebGLStage'),
)

interface ExpertiseSectionProps {
  readonly categories: readonly ExpertiseCategory[]
}

export function ExpertiseSection({ categories }: ExpertiseSectionProps) {
  const tier = useSceneTier()
  const triggerRef = useRef<HTMLDivElement>(null)
  const pinTargetRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)

  const dnaHoverTimerRef = useRef<number | null>(null)
  const tesseractHoverTimerRef = useRef<number | null>(null)

  const [isStageVisible, setIsStageVisible] = useState(true)
  const [contextLost, setContextLost] = useState(false)
  const [viewMode, setViewMode] = useState<ExpertiseViewMode>('helix')

  // Obsidian Helix state (27 nodes)
  const [hoveredNode, setHoveredNode] = useState<CrystalDNANodeSpec | null>(
    null,
  )
  const [selectedNode, setSelectedNode] = useState<CrystalDNANodeSpec | null>(
    null,
  )
  const [selectedCategoryId, setSelectedCategoryId] =
    useState<DNASequenceId | null>(null)

  // Dimensional Lattice / Tesseract state (9 Tools & Additional Knowledge nodes)
  const [hoveredTesseractNode, setHoveredTesseractNode] =
    useState<TesseractTechNode | null>(null)
  const [selectedTesseractNode, setSelectedTesseractNode] =
    useState<TesseractTechNode | null>(null)

  const { scrollStateRef, activePhase, scrollProgressPct, jumpToProgress } =
    useCrystalDNAAnimation({
      triggerRef,
      pinTargetRef,
      tier,
    })

  useEffect(() => {
    const el = viewportRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          setIsStageVisible(entry.isIntersecting)
        }
      },
      { threshold: 0.05 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    return () => {
      if (dnaHoverTimerRef.current !== null) {
        window.clearTimeout(dnaHoverTimerRef.current)
      }
      if (tesseractHoverTimerRef.current !== null) {
        window.clearTimeout(tesseractHoverTimerRef.current)
      }
    }
  }, [])

  // Zero-flicker debounced hover for Obsidian Helix
  const handleHoverNode = useCallback((node: CrystalDNANodeSpec | null) => {
    if (dnaHoverTimerRef.current !== null) {
      window.clearTimeout(dnaHoverTimerRef.current)
      dnaHoverTimerRef.current = null
    }
    if (node !== null) {
      setHoveredNode(node)
      return
    }
    dnaHoverTimerRef.current = window.setTimeout(() => {
      setHoveredNode(null)
      dnaHoverTimerRef.current = null
    }, 55)
  }, [])

  const handleSelectNode = useCallback((node: CrystalDNANodeSpec) => {
    setSelectedNode((prev) => (prev?.id === node.id ? null : node))
  }, [])

  // Zero-flicker debounced hover for Dimensional Lattice (Tesseract)
  const handleHoverTesseractNode = useCallback(
    (node: TesseractTechNode | null) => {
      if (tesseractHoverTimerRef.current !== null) {
        window.clearTimeout(tesseractHoverTimerRef.current)
        tesseractHoverTimerRef.current = null
      }
      if (node !== null) {
        setHoveredTesseractNode(node)
        return
      }
      tesseractHoverTimerRef.current = window.setTimeout(() => {
        setHoveredTesseractNode(null)
        tesseractHoverTimerRef.current = null
      }, 55)
    },
    [],
  )

  const handleSelectTesseractNode = useCallback((node: TesseractTechNode) => {
    setSelectedTesseractNode((prev) => (prev?.id === node.id ? null : node))
  }, [])

  const handleSelectCategory = useCallback((categoryId: DNASequenceId | null) => {
    if (categoryId === 'tools-additional') {
      setViewMode((prevMode) => {
        if (prevMode === 'tesseract') {
          setSelectedCategoryId(null)
          return 'helix'
        }
        setSelectedCategoryId('tools-additional')
        return 'tesseract'
      })
      setSelectedNode(null)
      return
    }

    setViewMode('helix')
    setSelectedCategoryId((prev) => (prev === categoryId ? null : categoryId))
    setSelectedNode(null)
  }, [])

  const handleSwitchMode = useCallback((mode: ExpertiseViewMode) => {
    setViewMode(mode)
    if (mode === 'tesseract') {
      setSelectedCategoryId('tools-additional')
      setHoveredNode(null)
    } else {
      setSelectedCategoryId((prev) =>
        prev === 'tools-additional' ? null : prev,
      )
      setHoveredTesseractNode(null)
    }
  }, [])

  const shouldRender3D = tier !== 'static'
  const currentPhaseMeta =
    DNA_PHASES.find((phase) => phase.id === activePhase) ?? DNA_PHASES[0]

  const activeNode = hoveredNode ?? selectedNode
  const activeTesseractNode = hoveredTesseractNode ?? selectedTesseractNode
  const effectiveCategoryId =
    selectedCategoryId ?? currentPhaseMeta.sequenceFilter

  const isTesseractMode = viewMode === 'tesseract'
  const categoryCount = categories.length

  return (
    <SectionShell id="expertise" headingId="expertise-heading">
      <SectionHeader
        id="expertise-heading"
        index="02"
        kicker="Obsidian Lattice"
        title="Technical Expertise"
        summary="Explore 27 verified technologies across the diagonal Obsidian Helix, or enter the four-dimensional Tesseract lattice for Tools & Additional Knowledge."
      />

      <div ref={triggerRef} className="relative">
        <div ref={pinTargetRef} className="flex flex-col gap-4 lg:gap-5">
          {/* Architecture Mode Switcher + Category Navigation + Scroll Indicator */}
          <div className="border border-[var(--color-rule-strong)] bg-charcoal-900/75 p-3 sm:px-4 sm:py-3">
            {/* Top Row: Dimensional Mode Switcher */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-rule)] pb-3">
              <div
                role="tablist"
                aria-label="3D Expertise Architecture Mode"
                className="flex flex-wrap items-center gap-1.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isTesseractMode}
                  onClick={() => handleSwitchMode('helix')}
                  className={`inline-flex min-h-[38px] items-center gap-2 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    !isTesseractMode
                      ? 'border-crimson-500 bg-crimson-600 text-ivory-50'
                      : 'border-[var(--color-rule)] bg-charcoal-950/80 text-ivory-300 hover:border-[var(--color-rule-strong)] hover:text-ivory-100'
                  }`}
                >
                  <span>01 · Obsidian Helix</span>
                  <span className="opacity-75">(27)</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={isTesseractMode}
                  onClick={() => handleSwitchMode('tesseract')}
                  className={`inline-flex min-h-[38px] items-center gap-2 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    isTesseractMode
                      ? 'border-crimson-500 bg-crimson-600 text-ivory-50'
                      : 'border-[var(--color-rule)] bg-charcoal-950/80 text-ivory-300 hover:border-[var(--color-rule-strong)] hover:text-ivory-100'
                  }`}
                >
                  <span>02 · Dimensional Lattice (Tesseract)</span>
                  <span className="opacity-75">(09)</span>
                </button>
              </div>

              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-500">
                {isTesseractMode
                  ? '4D Hypercube Projection · Tools & Knowledge'
                  : '27-Node Architectural Double Helix'}
              </span>
            </div>

            <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              {/* 4 Expertise Sequence Buttons */}
              <div
                role="group"
                aria-label="Filter expertise sequences"
                className="flex flex-wrap items-center gap-1.5"
              >
                <button
                  type="button"
                  aria-pressed={
                    !isTesseractMode && selectedCategoryId === null
                  }
                  onClick={() => handleSelectCategory(null)}
                  className={`inline-flex min-h-[40px] items-center border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                    !isTesseractMode && selectedCategoryId === null
                      ? 'border-crimson-500 bg-crimson-600 text-ivory-50'
                      : 'border-[var(--color-rule)] bg-charcoal-950/80 text-ivory-300 active:bg-charcoal-800 hover:border-[var(--color-rule-strong)] hover:text-ivory-100'
                  }`}
                >
                  All Sequences ({categoryCount})
                </button>

                {DNA_SEQUENCES.map((seq) => {
                  const isCatActive =
                    seq.id === 'tools-additional'
                      ? isTesseractMode
                      : !isTesseractMode && selectedCategoryId === seq.id
                  return (
                    <button
                      key={seq.id}
                      type="button"
                      aria-pressed={isCatActive}
                      onClick={() => handleSelectCategory(seq.id)}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                        isCatActive
                          ? 'border-crimson-500 bg-crimson-600 text-ivory-50'
                          : 'border-[var(--color-rule)] bg-charcoal-950/80 text-ivory-300 active:bg-charcoal-800 hover:border-[var(--color-rule-strong)] hover:text-ivory-100'
                      }`}
                    >
                      <span
                        className={
                          isCatActive ? 'text-ivory-100' : 'text-crimson-400'
                        }
                      >
                        {seq.index}
                      </span>
                      <span>{seq.title}</span>
                    </button>
                  )
                })}
              </div>

              {/* Scroll Phase Scrubber (Helix Mode) */}
              {!isTesseractMode ? (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    role="group"
                    aria-label="Obsidian Helix scroll phases"
                    className="hidden flex-wrap items-center gap-1 sm:flex"
                  >
                    {DNA_PHASES.map((phase) => {
                      const isPhaseActive = activePhase === phase.id
                      return (
                        <button
                          key={phase.id}
                          type="button"
                          aria-pressed={isPhaseActive}
                          onClick={() => {
                            setSelectedCategoryId(null)
                            jumpToProgress(phase.progress)
                          }}
                          className={`inline-flex min-h-[34px] items-center gap-1 border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] ${
                            isPhaseActive
                              ? 'border-crimson-500 bg-crimson-600 text-ivory-50'
                              : 'border-[var(--color-rule)] bg-charcoal-950/75 text-ivory-300 hover:text-ivory-100'
                          }`}
                        >
                          <span
                            className={
                              isPhaseActive
                                ? 'text-ivory-100'
                                : 'text-crimson-400'
                            }
                          >
                            {phase.index}
                          </span>
                          <span className="hidden 2xl:inline">
                            {phase.label}
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-500">
                    {scrollProgressPct}% // {currentPhaseMeta.label}
                  </span>
                </div>
              ) : (
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-crimson-400">
                  THE DIMENSIONAL LATTICE // 09 TARGETS
                </span>
              )}
            </div>

            {!isTesseractMode ? (
              <div
                aria-hidden="true"
                className="mt-2.5 h-px w-full bg-[var(--color-rule)]"
              >
                <div
                  className="h-full bg-crimson-500"
                  style={{ width: `${scrollProgressPct}%` }}
                />
              </div>
            ) : null}
          </div>

          {/* Main 3D Composition: Desktop (7/5 Split) | Tablet & Mobile (Sticky Top 3D + Vertical Info Panel) */}
          <div className="flex flex-col gap-5 lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-6">
            {/* 3D Viewport */}
            <div
              ref={viewportRef}
              className="sticky top-[62px] z-20 min-w-0 lg:static lg:col-span-7"
            >
              <div
                aria-label={
                  isTesseractMode
                    ? 'Interactive 3D Dimensional Lattice Tesseract'
                    : 'Interactive 3D Obsidian Helix'
                }
                className="relative flex h-[270px] xs:h-[300px] sm:h-[360px] md:h-[380px] lg:h-[560px] xl:h-[600px] w-full flex-col overflow-hidden border border-[var(--color-rule-strong)] bg-charcoal-950"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 left-2.5 z-20 h-2.5 w-2.5 border-t border-l border-crimson-400/85"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 right-2.5 z-20 h-2.5 w-2.5 border-t border-r border-crimson-400/85"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 h-2.5 w-2.5 border-b border-l border-crimson-400/85"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 bottom-2.5 z-20 h-2.5 w-2.5 border-r border-b border-crimson-400/85"
                />

                <div className="pointer-events-none absolute top-3 right-5 left-5 z-20 flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ivory-500 sm:text-[10px] sm:tracking-[0.14em]">
                  <span className="truncate">
                    {isTesseractMode
                      ? 'DIMENSIONAL LATTICE // 4D'
                      : `OBSIDIAN HELIX // ${currentPhaseMeta.index}`}
                  </span>
                  <span className="shrink-0 text-crimson-400">
                    {isTesseractMode
                      ? activeTesseractNode
                        ? `NODE ${activeTesseractNode.index} · ${activeTesseractNode.name}`
                        : shouldRender3D && !contextLost
                          ? `${tier.toUpperCase()} 4D-WEBGL`
                          : 'STATIC LATTICE'
                      : activeNode
                        ? `NODE ${activeNode.index} · ${activeNode.name}`
                        : shouldRender3D && !contextLost
                          ? `${tier.toUpperCase()} WEBGL`
                          : 'STATIC HELIX'}
                  </span>
                </div>

                <div className="relative min-h-0 w-full flex-1">
                  {shouldRender3D ? (
                    <ErrorBoundary
                      fallback={
                        isTesseractMode ? (
                          <TesseractFallback />
                        ) : (
                          <CrystalDNAFallback />
                        )
                      }
                    >
                      <Suspense
                        fallback={
                          isTesseractMode ? (
                            <TesseractFallback />
                          ) : (
                            <CrystalDNAFallback />
                          )
                        }
                      >
                        <LazyExpertiseWebGLStage
                          viewMode={viewMode}
                          tier={tier}
                          isVisible={isStageVisible}
                          scrollStateRef={scrollStateRef}
                          activeHelixNode={activeNode}
                          pinnedHelixNode={selectedNode}
                          activeCategoryId={effectiveCategoryId}
                          onHoverHelixNode={handleHoverNode}
                          onSelectHelixNode={handleSelectNode}
                          activeTesseractNode={activeTesseractNode}
                          pinnedTesseractNode={selectedTesseractNode}
                          onHoverTesseractNode={handleHoverTesseractNode}
                          onSelectTesseractNode={handleSelectTesseractNode}
                          onContextLost={() => setContextLost(true)}
                          onContextRestored={() => setContextLost(false)}
                        />
                      </Suspense>
                      {contextLost ? (
                        <div className="absolute inset-0 z-10">
                          {isTesseractMode ? (
                            <TesseractFallback />
                          ) : (
                            <CrystalDNAFallback />
                          )}
                        </div>
                      ) : null}
                    </ErrorBoundary>
                  ) : isTesseractMode ? (
                    <TesseractFallback />
                  ) : (
                    <CrystalDNAFallback />
                  )}
                </div>

                <div className="pointer-events-none relative z-20 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-rule)] bg-charcoal-950/90 px-3.5 py-2 font-mono text-[10px] leading-snug tracking-[0.05em] text-ivory-300 sm:px-4 sm:text-[11px]">
                  <span>
                    {isTesseractMode
                      ? 'A journey through technical knowledge — 4D hypercube projection & dimensional corridors.'
                      : currentPhaseMeta.caption}
                  </span>
                  <span className="shrink-0 uppercase text-crimson-400">
                    {tier === 'mobile'
                      ? 'Tap target'
                      : 'Hover / Click target'}
                  </span>
                </div>
              </div>
            </div>

            {/* HTML Technology Information & Index Panel */}
            <div className="min-w-0 lg:col-span-5">
              {isTesseractMode ? (
                <TesseractInformationPanel
                  activeNode={activeTesseractNode}
                  isPinnedNode={selectedTesseractNode !== null}
                  onHoverNode={handleHoverTesseractNode}
                  onSelectNode={handleSelectTesseractNode}
                  onClearNode={() => setSelectedTesseractNode(null)}
                />
              ) : (
                <CrystalDNAInformationPanel
                  activeNode={activeNode}
                  isPinnedNode={selectedNode !== null}
                  activeCategoryId={effectiveCategoryId}
                  onSelectNode={handleSelectNode}
                  onClearNode={() => setSelectedNode(null)}
                  onSelectCategory={handleSelectCategory}
                />
              )}
            </div>
          </div>

          <p className="font-mono text-[11px] leading-relaxed text-ivory-500">
            Sequence 04 (Tools &amp; Additional Knowledge) reflects working and
            foundational familiarity alongside core React.js and TypeScript
            production development.
          </p>
        </div>
      </div>
    </SectionShell>
  )
}
