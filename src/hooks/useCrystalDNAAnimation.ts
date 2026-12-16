import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef, useState, type RefObject } from 'react'
import type { DNASequenceId } from '../data/crystalDNAData'
import type { SceneTier } from './useSceneTier'

gsap.registerPlugin(ScrollTrigger)

export type DNAPhaseId =
  | 'awakening'
  | 'exploration'
  | 'frontend'
  | 'backend'
  | 'cloud'
  | 'tools'
  | 'complete'

export interface DNAScrollState {
  progress: number
}

export interface DNAPhaseMeta {
  readonly id: DNAPhaseId
  readonly index: string
  readonly label: string
  readonly progress: number
  readonly sequenceFilter: DNASequenceId | null
  readonly caption: string
}

export const DNA_PHASES: readonly DNAPhaseMeta[] = [
  {
    id: 'awakening',
    index: '01',
    label: 'Awakening',
    progress: 0.04,
    sequenceFilter: null,
    caption: 'Diagonal obsidian-and-graphite architectural double helix.',
  },
  {
    id: 'exploration',
    index: '02',
    label: 'Exploration',
    progress: 0.20,
    sequenceFilter: null,
    caption: 'Orbital perspective across intertwined obsidian strands.',
  },
  {
    id: 'frontend',
    index: '03',
    label: 'Frontend',
    progress: 0.35,
    sequenceFilter: 'frontend',
    caption: 'Sequence 01: Frontend Development rungs.',
  },
  {
    id: 'backend',
    index: '04',
    label: 'Backend',
    progress: 0.49,
    sequenceFilter: 'backend-database',
    caption: 'Sequence 02: Backend & Database rungs.',
  },
  {
    id: 'cloud',
    index: '05',
    label: 'Cloud',
    progress: 0.63,
    sequenceFilter: 'cloud-integrations',
    caption: 'Sequence 03: Cloud & Integrations rungs.',
  },
  {
    id: 'tools',
    index: '06',
    label: 'Tools',
    progress: 0.77,
    sequenceFilter: 'tools-additional',
    caption: 'Sequence 04: Tools & Additional Knowledge.',
  },
  {
    id: 'complete',
    index: '07',
    label: 'Identity',
    progress: 0.94,
    sequenceFilter: null,
    caption: 'Complete 27-node living technical architecture.',
  },
] as const

export function resolveDNAPhase(p: number): DNAPhaseId {
  if (p < 0.14) return 'awakening'
  if (p < 0.28) return 'exploration'
  if (p < 0.42) return 'frontend'
  if (p < 0.56) return 'backend'
  if (p < 0.70) return 'cloud'
  if (p < 0.84) return 'tools'
  return 'complete'
}

interface UseCrystalDNAAnimationOptions {
  readonly triggerRef: RefObject<HTMLElement | null>
  readonly pinTargetRef: RefObject<HTMLElement | null>
  readonly tier: SceneTier
}

export function useCrystalDNAAnimation({
  triggerRef,
  pinTargetRef,
  tier,
}: UseCrystalDNAAnimationOptions) {
  const scrollStateRef = useRef<DNAScrollState>({
    progress: tier === 'static' ? 1 : 0,
  })
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null)

  const [activePhase, setActivePhase] = useState<DNAPhaseId>(
    tier === 'static' ? 'complete' : 'awakening',
  )
  const [scrollProgressPct, setScrollProgressPct] = useState<number>(
    tier === 'static' ? 100 : 0,
  )

  useEffect(() => {
    const triggerEl = triggerRef.current
    const pinEl = pinTargetRef.current
    if (!triggerEl) return

    if (tier === 'static') {
      scrollStateRef.current.progress = 1
      return
    }

    const mm = gsap.matchMedia()
    let lastPhase: DNAPhaseId = 'awakening'
    let lastBucket = -1

    const syncFromProgress = (p: number) => {
      const clamped = Math.max(0, Math.min(1, p))
      scrollStateRef.current.progress = clamped

      const nextPhase = resolveDNAPhase(clamped)
      if (nextPhase !== lastPhase) {
        lastPhase = nextPhase
        setActivePhase(nextPhase)
      }

      const bucket = Math.round(clamped * 100)
      if (bucket !== lastBucket) {
        lastBucket = bucket
        setScrollProgressPct(bucket)
      }
    }

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const isDesktop = tier === 'desktop'

      const st = ScrollTrigger.create({
        trigger: triggerEl,
        pin: isDesktop && pinEl ? pinEl : false,
        anticipatePin: isDesktop ? 1 : 0,
        start: isDesktop ? 'top top+=98' : 'top 80%',
        end: isDesktop ? '+=2800' : 'top+=420 top+=160',
        scrub: 0.85,
        invalidateOnRefresh: true,
        onUpdate: (self) => syncFromProgress(self.progress),
        onRefresh: (self) => syncFromProgress(self.progress),
      })

      scrollTriggerRef.current = st
      ScrollTrigger.refresh()
    })

    return () => {
      scrollTriggerRef.current = null
      mm.revert()
    }
  }, [triggerRef, pinTargetRef, tier])

  const jumpToProgress = (normalizedProgress: number) => {
    const clamped = Math.max(0, Math.min(1, normalizedProgress))
    const st = scrollTriggerRef.current
    if (st) {
      const targetScroll = st.start + (st.end - st.start) * clamped
      window.scrollTo({ top: targetScroll, behavior: 'smooth' })
      return
    }

    scrollStateRef.current.progress = clamped
    setActivePhase(resolveDNAPhase(clamped))
    setScrollProgressPct(Math.round(clamped * 100))
  }

  return {
    scrollStateRef,
    activePhase,
    scrollProgressPct,
    jumpToProgress,
  }
}
