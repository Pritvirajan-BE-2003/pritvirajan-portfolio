import type { SceneTier } from '../../hooks/useSceneTier'

interface SceneLightingProps {
  readonly tier: Exclude<SceneTier, 'static'>
}

export function SceneLighting({ tier }: SceneLightingProps) {
  const isDesktop = tier === 'desktop'
  const isMobile = tier === 'mobile'

  return (
    <>
      <ambientLight intensity={isMobile ? 0.38 : 0.34} color="#d9d4c7" />

      {/* Warm ivory architectural key light */}
      <directionalLight
        position={[3.8, 4.5, 4.2]}
        intensity={isMobile ? 2.45 : 2.6}
        color="#f3efe6"
        castShadow={isDesktop}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={16}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3.5}
        shadow-camera-bottom={-3.5}
        shadow-bias={-0.0005}
      />

      {/* Deep crimson rim light carving dark obsidian edges */}
      <pointLight
        position={[-3.2, -1.6, 2.6]}
        intensity={isMobile ? 12.5 : 14}
        distance={11}
        decay={2}
        color="#cf3a49"
      />

      {/* Cool slate counter-fill for layered facet separation */}
      <directionalLight
        position={[-3.5, 2.2, -3.2]}
        intensity={isMobile ? 1.05 : 1.15}
        color="#6b7488"
      />
    </>
  )
}
