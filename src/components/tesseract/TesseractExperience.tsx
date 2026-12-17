import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { TesseractTechNode } from '../../data/tesseractData'
import type { SceneTier } from '../../hooks/useSceneTier'
import { useTouch3DGestures } from '../../hooks/useTouch3DGestures'
import { TesseractArchitecture } from './TesseractArchitecture'
import { createTesseractMaterials } from './tesseractMaterials'

interface TesseractExperienceProps {
  readonly tier: Exclude<SceneTier, 'static'>
  readonly isVisible: boolean
  readonly activeNode: TesseractTechNode | null
  readonly pinnedNode: TesseractTechNode | null
  readonly onHoverNode: (node: TesseractTechNode | null) => void
  readonly onSelectNode: (node: TesseractTechNode) => void
  readonly onContextLost?: () => void
}

interface TesseractSceneContentProps {
  readonly tier: Exclude<SceneTier, 'static'>
  readonly isVisible: boolean
  readonly activeNode: TesseractTechNode | null
  readonly pinnedNode: TesseractTechNode | null
  readonly onHoverNode: (node: TesseractTechNode | null) => void
  readonly onSelectNode: (node: TesseractTechNode) => void
}

export function TesseractSceneContent({
  tier,
  isVisible,
  activeNode,
  pinnedNode,
  onHoverNode,
  onSelectNode,
}: TesseractSceneContentProps) {
  const latticeRootRef = useRef<THREE.Group>(null)
  const coreLightRef = useRef<THREE.PointLight>(null)
  const desiredCamPosRef = useRef(new THREE.Vector3(0, 0.15, 6.9))
  const lookAtGoalRef = useRef(new THREE.Vector3(0, 0, -0.4))
  const currentLookAtRef = useRef(new THREE.Vector3(0, 0, -0.4))

  const materials = useMemo(() => createTesseractMaterials(tier), [tier])
  const { invalidate, gl, size } = useThree()

  const gestureRef = useTouch3DGestures(gl.domElement, {
    minZoom: 0.68,
    maxZoom: 1.38,
    minRotX: -0.75,
    maxRotX: 0.75,
  })

  const handleSelectTesseractNode = (node: TesseractTechNode) => {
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

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime
    const damp = 1 - Math.exp(-3.6 * dt)

    // Slow, restrained spatial rotation of the outer lattice + touch drag
    if (latticeRootRef.current) {
      const targetRotY =
        Math.sin(t * 0.14) * 0.16 +
        (isDesktop ? state.pointer.x * 0.1 : 0) +
        gestureRef.current.rotY
      const targetRotX =
        Math.cos(t * 0.11) * 0.08 -
        (isDesktop ? state.pointer.y * 0.06 : 0) +
        gestureRef.current.rotX

      latticeRootRef.current.rotation.y = THREE.MathUtils.lerp(
        latticeRootRef.current.rotation.y,
        targetRotY,
        damp,
      )
      latticeRootRef.current.rotation.x = THREE.MathUtils.lerp(
        latticeRootRef.current.rotation.x,
        targetRotX,
        damp,
      )
    }

    // Carefully timed internal crimson light breathing
    if (coreLightRef.current) {
      coreLightRef.current.intensity = pinnedNode
        ? 5.2 + Math.sin(t * 2.2) * 1.1
        : 3.6 + Math.sin(t * 1.1) * 0.65
    }

    // Camera framing:
    // - Pinned selection: deliberate cinematic focus toward the selected node
    // - Hover: subtle lookAt bias ONLY (no aggressive position shift -> zero raycast flicker)
    // - Idle: slow perspective drift into the dimensional corridor
    const desiredPos = desiredCamPosRef.current
    const lookAtGoal = lookAtGoalRef.current
    const baseZ = isMobile ? 7.8 : tier === 'tablet' ? 7.2 : 6.85

    if (pinnedNode) {
      const [ax, ay, az] = pinnedNode.anchor
      desiredPos.set(
        ax * 0.52 + (isDesktop ? state.pointer.x * 0.14 : 0),
        ay * 0.52 + (isDesktop ? state.pointer.y * 0.08 : 0),
        baseZ - 1.15 + az * 0.25,
      )
      lookAtGoal.set(ax * 0.55, ay * 0.55, az * 0.35 - 0.2)
    } else if (activeNode) {
      const [ax, ay] = activeNode.anchor
      desiredPos.set(
        Math.sin(t * 0.18) * 0.22 + (isDesktop ? state.pointer.x * 0.16 : 0),
        0.12 + Math.cos(t * 0.14) * 0.12,
        baseZ,
      )
      lookAtGoal.set(ax * 0.14, ay * 0.14, -0.45)
    } else {
      desiredPos.set(
        Math.sin(t * 0.18) * 0.28 + (isDesktop ? state.pointer.x * 0.2 : 0),
        0.12 +
          Math.cos(t * 0.14) * 0.14 +
          (isDesktop ? state.pointer.y * 0.1 : 0),
        baseZ + Math.sin(t * 0.22) * 0.18,
      )
      lookAtGoal.set(0, 0, -0.5)
    }

    desiredPos.z *= gestureRef.current.zoomFactor
    state.camera.position.lerp(desiredPos, damp)
    currentLookAtRef.current.lerp(lookAtGoal, damp)
    state.camera.lookAt(currentLookAtRef.current)
  })

  return (
    <>
      <color attach="background" args={['#08080a']} />
      <fog attach="fog" args={['#08080a', 6.5, 16.5]} />

      {/* Deliberate Obsidian Lattice Lighting */}
      <ambientLight intensity={isMobile ? 0.36 : 0.25} color="#16161c" />
      <hemisphereLight
        args={['#e8e4da', '#0b0b0f', isMobile ? 0.65 : 0.38]}
      />
      <directionalLight
        position={[4.2, 5.0, 5.2]}
        intensity={isMobile ? 2.1 : 2.25}
        color="#f3efe6"
      />
      <directionalLight
        position={[-4.5, 2.5, -3.5]}
        intensity={isMobile ? 1.65 : 1.85}
        color="#c4cad6"
      />
      <directionalLight
        position={[3.2, -2.5, -3.8]}
        intensity={isMobile ? 1.15 : 1.25}
        color="#cf3a49"
      />
      <pointLight
        ref={coreLightRef}
        position={[0, 0, 0.2]}
        intensity={3.6}
        distance={8}
        decay={2}
        color="#cf3a49"
      />

      <Environment resolution={isMobile ? 64 : 128} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#f3efe6"
          scale={[5, 1.2, 1]}
          position={[4, 3.2, 3]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.1}
          color="#cf3a49"
          scale={[4.5, 1.0, 1]}
          position={[-4, 2.0, 2.2]}
          target={[0, 0, 0]}
        />
      </Environment>

      <group ref={latticeRootRef}>
        <TesseractArchitecture
          tier={tier}
          materials={materials}
          activeNodeId={activeNode ? activeNode.id : null}
          pinnedNodeId={pinnedNode ? pinnedNode.id : null}
          onHoverNode={onHoverNode}
          onSelectNode={handleSelectTesseractNode}
        />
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

export function TesseractExperience({
  tier,
  isVisible,
  activeNode,
  pinnedNode,
  onHoverNode,
  onSelectNode,
  onContextLost,
}: TesseractExperienceProps) {
  const isMobile = tier === 'mobile'

  return (
    <Canvas
      className="h-full w-full touch-pan-y"
      dpr={DPR_BY_TIER[tier]}
      frameloop={isVisible ? 'always' : 'never'}
      camera={{
        position: [0, 0.15, isMobile ? 7.8 : 6.85],
        fov: isMobile ? 44 : 38,
        near: 0.1,
        far: 40,
      }}
      gl={{
        antialias: !isMobile,
        alpha: false,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.06,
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
      <TesseractSceneContent
        tier={tier}
        isVisible={isVisible}
        activeNode={activeNode}
        pinnedNode={pinnedNode}
        onHoverNode={onHoverNode}
        onSelectNode={onSelectNode}
      />
    </Canvas>
  )
}

export default TesseractExperience
