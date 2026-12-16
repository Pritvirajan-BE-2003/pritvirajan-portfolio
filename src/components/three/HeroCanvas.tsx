import { Canvas } from '@react-three/fiber'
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
  mobile: 1,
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
        position: [0, 0.12, isMobile ? 5.5 : 5.05],
        fov: isMobile ? 38 : 35,
        near: 0.1,
        far: 40,
      }}
      gl={{
        antialias: !isMobile,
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
      <SceneLighting tier={tier} />
      <ArchitecturalMonolith tier={tier} />
    </Canvas>
  )
}

export default HeroCanvas
