import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import {
  CRYSTAL_DNA_NODES,
  DNA_SEQUENCES,
  type CrystalDNANodeSpec,
  type DNASequenceId,
} from '../../data/crystalDNAData'
import type { DNAScrollState } from '../../hooks/useCrystalDNAAnimation'
import type { SceneTier } from '../../hooks/useSceneTier'
import { useTouch3DGestures } from '../../hooks/useTouch3DGestures'
import { CrystalDNAEnvironment } from './CrystalDNAEnvironment'
import { CrystalDNALighting } from './CrystalDNALighting'
import { CrystalDNARungs } from './CrystalDNARungs'
import { CrystalDNAStrand } from './CrystalDNAStrand'
import { createCrystalDNAMaterials } from './crystalDNAMaterials'

interface CrystalDNAExperienceProps {
  readonly tier: Exclude<SceneTier, 'static'>
  readonly isVisible: boolean
  readonly scrollStateRef: RefObject<DNAScrollState>
  readonly activeNode: CrystalDNANodeSpec | null
  readonly pinnedNode: CrystalDNANodeSpec | null
  readonly activeCategoryId: DNASequenceId | null
  readonly onHoverNode: (node: CrystalDNANodeSpec | null) => void
  readonly onSelectNode: (node: CrystalDNANodeSpec) => void
  readonly onContextLost?: () => void
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v))
}

function smoothWindow(p: number, start: number, end: number): number {
  const t = clamp01((p - start) / (end - start))
  return t * t * (3 - 2 * t)
}

interface DNASceneContentProps {
  readonly tier: Exclude<SceneTier, 'static'>
  readonly isVisible: boolean
  readonly scrollStateRef: RefObject<DNAScrollState>
  readonly activeNode: CrystalDNANodeSpec | null
  readonly pinnedNode: CrystalDNANodeSpec | null
  readonly activeCategoryId: DNASequenceId | null
  readonly onHoverNode: (node: CrystalDNANodeSpec | null) => void
  readonly onSelectNode: (node: CrystalDNANodeSpec) => void
}

export function DNASceneContent({
  tier,
  isVisible,
  scrollStateRef,
  activeNode,
  pinnedNode,
  activeCategoryId,
  onHoverNode,
  onSelectNode,
}: DNASceneContentProps) {
  const touchOrbitRef = useRef<THREE.Group>(null)
  const helixGroupRef = useRef<THREE.Group>(null)
  const targetLookAtRef = useRef(new THREE.Vector3(0, 0, 0))
  const desiredCamPosRef = useRef(new THREE.Vector3(0, 0, 7.35))
  const lookAtGoalRef = useRef(new THREE.Vector3(0, 0, 0))

  const materials = useMemo(() => createCrystalDNAMaterials(tier), [tier])
  const { invalidate, gl, size } = useThree()

  const gestureRef = useTouch3DGestures(gl.domElement, {
    minZoom: 0.68,
    maxZoom: 1.42,
    minRotX: -0.7,
    maxRotX: 0.7,
  })

  const handleSelectRung = (node: CrystalDNANodeSpec) => {
    const g = gestureRef.current
    if (g.isDragging || performance.now() - g.lastDragEndTime < 180) return
    onSelectNode(node)
  }

  useEffect(() => {
    invalidate()
    return () => {
      materials.dispose()
    }
  }, [materials, invalidate])

  useEffect(() => {
    if (isVisible && size.width > 0 && size.height > 0) {
      gl.setSize(size.width, size.height, false)
      invalidate()
    }
  }, [tier, isVisible, gl, size.width, size.height, invalidate])

  const isDesktop = tier === 'desktop'
  const isMobile = tier === 'mobile'

  // Diagonal orientation: longitudinal axis from bottom-left to top-right (~38deg on desktop)
  const tiltZ = isDesktop ? -0.66 : tier === 'tablet' ? -0.56 : -0.42
  const sinTilt = Math.sin(tiltZ)
  const cosTilt = Math.cos(tiltZ)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime
    const damp = 1 - Math.exp(-4.6 * dt)

    // 1. Continuous DNA motion around its own tilted longitudinal axis
    let currentHelixRotY = 0
    if (helixGroupRef.current) {
      helixGroupRef.current.rotation.y += dt * 0.22
      helixGroupRef.current.position.y = Math.sin(t * 0.75) * 0.045
      currentHelixRotY = helixGroupRef.current.rotation.y
    }

    // Apply touch drag rotation smoothly in screen-aligned orbit wrapper
    if (touchOrbitRef.current) {
      const rotDamp = 1 - Math.exp(-8 * dt)
      touchOrbitRef.current.rotation.y = THREE.MathUtils.lerp(
        touchOrbitRef.current.rotation.y,
        gestureRef.current.rotY,
        rotDamp,
      )
      touchOrbitRef.current.rotation.x = THREE.MathUtils.lerp(
        touchOrbitRef.current.rotation.x,
        gestureRef.current.rotX,
        rotDamp,
      )
    }

    // 2. Camera framing: Pinned rung focus > Category focus > Scroll sequence
    // Note: Hovering does NOT move the camera, preventing any raycast-camera feedback flicker.
    const desiredPos = desiredCamPosRef.current
    const lookAtGoal = lookAtGoalRef.current

    if (pinnedNode) {
      const worldX = -pinnedNode.helixY * sinTilt
      const worldY = pinnedNode.helixY * cosTilt
      const worldAngle = pinnedNode.helixAngle - currentHelixRotY
      const camDist = isMobile ? 5.2 : 4.65
      const orbitOffset = Math.sin(worldAngle) * 0.75
      desiredPos.set(worldX + orbitOffset, worldY + 0.1, camDist)
      lookAtGoal.set(worldX, worldY, 0)
    } else if (activeCategoryId) {
      const seq = DNA_SEQUENCES.find((s) => s.id === activeCategoryId)
      const localY = seq ? seq.focusY : 0
      const focusX = -localY * sinTilt * 0.75
      const focusY = localY * cosTilt * 0.82
      const baseZ = seq ? seq.cameraZ + (isMobile ? 1.1 : 0.65) : 5.8
      desiredPos.set(
        focusX + (isDesktop ? state.pointer.x * 0.22 : 0),
        focusY + (isDesktop ? state.pointer.y * 0.12 : 0),
        baseZ,
      )
      lookAtGoal.set(focusX, focusY, 0)
    } else {
      const p = scrollStateRef.current.progress
      const wExplore = smoothWindow(p, 0.12, 0.26)
      const wFrontend = smoothWindow(p, 0.26, 0.40)
      const wBackend = smoothWindow(p, 0.40, 0.54)
      const wCloud = smoothWindow(p, 0.54, 0.68)
      const wTools = smoothWindow(p, 0.68, 0.82)
      const wComplete = smoothWindow(p, 0.82, 0.94)

      const fullZ = isMobile ? 8.1 : tier === 'tablet' ? 7.6 : 7.35
      const closeZ = isMobile ? 5.8 : 5.15

      const localFocusY =
        wExplore * 0.3 * (1 - wFrontend) +
        wFrontend * 1.65 * (1 - wBackend) +
        wBackend * 0.4 * (1 - wCloud) +
        wCloud * -0.65 * (1 - wTools) +
        wTools * -1.7 * (1 - wComplete)

      const targetY = localFocusY * cosTilt
      const targetX =
        -localFocusY * sinTilt +
        wExplore * 1.45 * (1 - wFrontend) +
        wFrontend * 0.45 * (1 - wBackend) +
        wBackend * -0.45 * (1 - wCloud) +
        wCloud * 0.45 * (1 - wTools) +
        wTools * -0.45 * (1 - wComplete)

      const targetZ =
        fullZ +
        wExplore * (closeZ - fullZ + 0.55) * (1 - wFrontend) +
        wFrontend * (closeZ - fullZ) * (1 - wComplete)

      const pointerX = isDesktop ? state.pointer.x * 0.26 : 0
      const pointerY = isDesktop ? state.pointer.y * 0.14 : 0

      desiredPos.set(targetX + pointerX, targetY + pointerY, targetZ)
      lookAtGoal.set(-localFocusY * sinTilt * 0.8, targetY * 0.88, 0)
    }

    desiredPos.z *= gestureRef.current.zoomFactor
    state.camera.position.lerp(desiredPos, damp)
    targetLookAtRef.current.lerp(lookAtGoal, damp)
    state.camera.lookAt(targetLookAtRef.current)
  })

  return (
    <>
      <CrystalDNAEnvironment tier={tier} materials={materials} />
      <CrystalDNALighting tier={tier} />

      <group ref={touchOrbitRef}>
        <group rotation={[0, 0, tiltZ]}>
          <group ref={helixGroupRef}>
            <CrystalDNAStrand tier={tier} materials={materials} />
            <CrystalDNARungs
              nodes={CRYSTAL_DNA_NODES}
              tier={tier}
              materials={materials}
              activeNodeId={activeNode ? activeNode.id : null}
              activeCategoryId={activeCategoryId}
              onHoverNode={onHoverNode}
              onSelectNode={handleSelectRung}
            />
          </group>
        </group>
      </group>
    </>
  )
}

const DPR_BY_TIER: Record<
  Exclude<SceneTier, 'static'>,
  number | [number, number]
> = {
  desktop: [1, 1.75],
  tablet: [1, 1.25],
  mobile: 1,
}

export function CrystalDNAExperience({
  tier,
  isVisible,
  scrollStateRef,
  activeNode,
  pinnedNode,
  activeCategoryId,
  onHoverNode,
  onSelectNode,
  onContextLost,
}: CrystalDNAExperienceProps) {
  const isDesktop = tier === 'desktop'
  const isMobile = tier === 'mobile'

  return (
    <Canvas
      className="h-full w-full touch-pan-y"
      dpr={DPR_BY_TIER[tier]}
      shadows={isDesktop}
      frameloop={isVisible ? 'always' : 'never'}
      camera={{
        position: [0, 0, isMobile ? 8.1 : 7.35],
        fov: isMobile ? 42 : 37,
        near: 0.1,
        far: 45,
      }}
      gl={{
        antialias: !isMobile,
        alpha: false,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
        powerPreference: isMobile ? 'low-power' : 'high-performance',
      }}
      onCreated={({ gl }) => {
        const handleLost = (event: Event) => {
          event.preventDefault()
          onContextLost?.()
        }
        gl.domElement.addEventListener('webglcontextlost', handleLost, {
          once: true,
        })
      }}
    >
      <DNASceneContent
        tier={tier}
        isVisible={isVisible}
        scrollStateRef={scrollStateRef}
        activeNode={activeNode}
        pinnedNode={pinnedNode}
        activeCategoryId={activeCategoryId}
        onHoverNode={onHoverNode}
        onSelectNode={onSelectNode}
      />
    </Canvas>
  )
}

export default CrystalDNAExperience
