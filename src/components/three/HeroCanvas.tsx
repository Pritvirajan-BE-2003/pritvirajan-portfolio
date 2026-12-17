import { Canvas, useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import * as THREE from 'three'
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
 * Keeps camera framing, FOV, and aspect ratio synchronized on viewport
 * resize and orientation changes while preserving desktop framing verbatim.
 */
function ResponsiveCameraRig({
  tier,
}: {
  readonly tier: Exclude<SceneTier, 'static'>
}) {
  const get = useThree((state) => state.get)
  const size = useThree((state) => state.size)

  useEffect(() => {
    const cam = get().camera
    if (!(cam instanceof THREE.PerspectiveCamera)) return

    const safeHeight = Math.max(size.height, 1)
    const aspect = size.width / safeHeight

    if (tier === 'desktop') {
      cam.fov = 35
      cam.position.set(0, 0.12, 5.05)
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

    cam.fov = fov
    cam.aspect = aspect
    cam.position.set(0, 0.14, targetZ)
    cam.lookAt(0, 0.06, 0)
    cam.updateProjectionMatrix()
  }, [get, size.width, size.height, tier])

  return null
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
      <ResponsiveCameraRig tier={tier} />
      <SceneLighting tier={tier} />
      <ArchitecturalMonolith tier={tier} />
    </Canvas>
  )
}

export default HeroCanvas
