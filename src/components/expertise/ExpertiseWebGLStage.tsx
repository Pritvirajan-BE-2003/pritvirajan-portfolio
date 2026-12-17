import { Canvas } from '@react-three/fiber'
import { useEffect, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import type {
  CrystalDNANodeSpec,
  DNASequenceId,
} from '../../data/crystalDNAData'
import type { TesseractTechNode } from '../../data/tesseractData'
import type { DNAScrollState } from '../../hooks/useCrystalDNAAnimation'
import type { SceneTier } from '../../hooks/useSceneTier'
import { DNASceneContent } from '../dna/CrystalDNAExperience'
import { TesseractSceneContent } from '../tesseract/TesseractExperience'

export type ExpertiseViewMode = 'helix' | 'tesseract'

interface ExpertiseWebGLStageProps {
  readonly viewMode: ExpertiseViewMode
  readonly tier: Exclude<SceneTier, 'static'>
  readonly isVisible: boolean
  // Helix props
  readonly scrollStateRef: RefObject<DNAScrollState>
  readonly activeHelixNode: CrystalDNANodeSpec | null
  readonly pinnedHelixNode: CrystalDNANodeSpec | null
  readonly activeCategoryId: DNASequenceId | null
  readonly onHoverHelixNode: (node: CrystalDNANodeSpec | null) => void
  readonly onSelectHelixNode: (node: CrystalDNANodeSpec) => void
  // Tesseract props
  readonly activeTesseractNode: TesseractTechNode | null
  readonly pinnedTesseractNode: TesseractTechNode | null
  readonly onHoverTesseractNode: (node: TesseractTechNode | null) => void
  readonly onSelectTesseractNode: (node: TesseractTechNode) => void
  // Context lifecycle callbacks
  readonly onContextLost?: () => void
  readonly onContextRestored?: () => void
}

const DPR_BY_TIER: Record<
  Exclude<SceneTier, 'static'>,
  number | [number, number]
> = {
  desktop: [1, 1.75],
  tablet: [1, 1.25],
  mobile: [1, 1.5],
}

export function ExpertiseWebGLStage({
  viewMode,
  tier,
  isVisible,
  scrollStateRef,
  activeHelixNode,
  pinnedHelixNode,
  activeCategoryId,
  onHoverHelixNode,
  onSelectHelixNode,
  activeTesseractNode,
  pinnedTesseractNode,
  onHoverTesseractNode,
  onSelectTesseractNode,
  onContextLost,
  onContextRestored,
}: ExpertiseWebGLStageProps) {
  const isDesktop = tier === 'desktop'
  const isMobile = tier === 'mobile'

  // Distinguishes intentional React unmount cleanup from actual browser WebGL context loss
  const isDisposingRef = useRef(false)
  const canvasElRef = useRef<HTMLCanvasElement | null>(null)
  const lostHandlerRef = useRef<((e: Event) => void) | null>(null)
  const restoredHandlerRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    isDisposingRef.current = false
    return () => {
      isDisposingRef.current = true
      const el = canvasElRef.current
      if (el) {
        if (lostHandlerRef.current) {
          el.removeEventListener('webglcontextlost', lostHandlerRef.current)
        }
        if (restoredHandlerRef.current) {
          el.removeEventListener(
            'webglcontextrestored',
            restoredHandlerRef.current,
          )
        }
      }
    }
  }, [])

  return (
    <Canvas
      className="h-full w-full touch-pan-y"
      dpr={DPR_BY_TIER[tier]}
      shadows={isDesktop}
      frameloop={isVisible ? 'always' : 'never'}
      camera={{
        position: [0, 0, isMobile ? 8.1 : 7.35],
        fov: isMobile ? 42 : 38,
        near: 0.1,
        far: 45,
      }}
      gl={{
        antialias: true,
        alpha: false,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
        powerPreference: isMobile ? 'low-power' : 'high-performance',
      }}
      onCreated={({ gl }) => {
        const el = gl.domElement
        canvasElRef.current = el

        const handleLost = (event: Event) => {
          event.preventDefault()
          // Ignore context loss fired by intentional React unmount/disposal
          if (isDisposingRef.current) return
          onContextLost?.()
        }

        const handleRestored = () => {
          if (isDisposingRef.current) return
          onContextRestored?.()
        }

        lostHandlerRef.current = handleLost
        restoredHandlerRef.current = handleRestored

        el.addEventListener('webglcontextlost', handleLost)
        el.addEventListener('webglcontextrestored', handleRestored)
      }}
    >
      {viewMode === 'tesseract' ? (
        <TesseractSceneContent
          tier={tier}
          isVisible={isVisible}
          activeNode={activeTesseractNode}
          pinnedNode={pinnedTesseractNode}
          onHoverNode={onHoverTesseractNode}
          onSelectNode={onSelectTesseractNode}
        />
      ) : (
        <DNASceneContent
          tier={tier}
          isVisible={isVisible}
          scrollStateRef={scrollStateRef}
          activeNode={activeHelixNode}
          pinnedNode={pinnedHelixNode}
          activeCategoryId={activeCategoryId}
          onHoverNode={onHoverHelixNode}
          onSelectNode={onSelectHelixNode}
        />
      )}
    </Canvas>
  )
}

export default ExpertiseWebGLStage
