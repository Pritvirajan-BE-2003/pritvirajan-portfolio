import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import {
  useTouch3DGestures,
  type Touch3DGestureState,
} from '../../hooks/useTouch3DGestures'
import type { SceneTier } from '../../hooks/useSceneTier'
import { ArchitecturalMonolith } from './ArchitecturalMonolith'
import { SceneLighting } from './SceneLighting'

interface HeroCanvasProps {
  readonly tier: Exclude<SceneTier, 'static'>
  readonly isVisible: boolean
  readonly onContextLost?: () => void
}

const DPR_BY_TIER: Record<
  Exclude<SceneTier, 'static'>,
  number | [number, number]
> = {
  desktop: [1, 1.75],
  tablet: [1, 1.25],
  mobile: [1, 1.5],
}

/**
 * Keeps camera framing, FOV, aspect ratio, and pinch-zoom synchronized on
 * viewport resize and orientation changes while preserving desktop framing.
 */
function HeroSceneRig({
  tier,
}: {
  readonly tier: Exclude<SceneTier, 'static'>
}) {
  const get = useThree((state) => state.get)
  const gl = useThree((state) => state.gl)
  const size = useThree((state) => state.size)
  const baseZRef = useRef(5.05)

  const gestureRef: RefObject<Touch3DGestureState> = useTouch3DGestures(
    gl.domElement,
    {
      minZoom: 0.72,
      maxZoom: 1.45,
      minRotX: -0.65,
      maxRotX: 0.65,
    },
  )

  useEffect(() => {
    const cam = get().camera
    if (!(cam instanceof THREE.PerspectiveCamera)) return

    const safeHeight = Math.max(size.height, 1)
    const aspect = size.width / safeHeight

    if (tier === 'desktop') {
      baseZRef.current = 5.05
      cam.fov = 35
      cam.position.set(0, 0.12, 5.05 * gestureRef.current.zoomFactor)
      cam.aspect = aspect
      cam.lookAt(0, 0.06, 0)
      cam.updateProjectionMatrix()
      return
    }

    const fov = tier === 'mobile' ? 37 : 36
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(fov / 2))
    const targetVisibleHeight = 3.85
    const targetVisibleWidth = 3.45

    const distForHeight = targetVisibleHeight / (2 * tanHalfFov)
    const distForWidth =
      targetVisibleWidth / (2 * tanHalfFov * Math.max(aspect, 0.55))
    const targetZ = Math.max(distForHeight, distForWidth)
    baseZRef.current = targetZ

    cam.fov = fov
    cam.aspect = aspect
    cam.position.set(0, 0.14, targetZ * gestureRef.current.zoomFactor)
    cam.lookAt(0, 0.06, 0)
    cam.updateProjectionMatrix()
  }, [get, size.width, size.height, tier, gestureRef])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const damp = 1 - Math.exp(-8 * dt)
    const targetZ = baseZRef.current * gestureRef.current.zoomFactor
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetZ,
      damp,
    )
  })

  return (
    <>
      <SceneLighting tier={tier} />
      <ArchitecturalMonolith tier={tier} gestureRef={gestureRef} />
    </>
  )
}

export function HeroCanvas({
  tier,
  isVisible,
  onContextLost,
}: HeroCanvasProps) {
  const isDesktop = tier === 'desktop'
  const isMobile = tier === 'mobile'

  return (
    <Canvas
      className="h-full w-full touch-pan-y"
      dpr={DPR_BY_TIER[tier]}
      shadows={isDesktop}
      frameloop={isVisible ? 'always' : 'never'}
      camera={{
        position: [0, 0.12, 5.05],
        fov: isMobile ? 37 : 35,
        near: 0.1,
        far: 40,
      }}
      gl={{
        antialias: true,
        alpha: true,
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
      <HeroSceneRig tier={tier} />
    </Canvas>
  )
}

export default HeroCanvas
