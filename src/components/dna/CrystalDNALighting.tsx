import { Environment, Lightformer } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type * as THREE from 'three'
import type { SceneTier } from '../../hooks/useSceneTier'

interface CrystalDNALightingProps {
  readonly tier: Exclude<SceneTier, 'static'>
}

export function CrystalDNALighting({ tier }: CrystalDNALightingProps) {
  const coreLightRef = useRef<THREE.PointLight>(null)

  const isDesktop = tier === 'desktop'
  const isMobile = tier === 'mobile'

  useFrame((state) => {
    if (!coreLightRef.current) return
    const t = state.clock.elapsedTime
    coreLightRef.current.intensity = 4.2 + Math.sin(t * 1.4) * 0.8
    coreLightRef.current.position.y = Math.sin(t * 0.45) * 1.2
  })

  return (
    <>
      <ambientLight intensity={isMobile ? 0.36 : 0.24} color="#18181f" />

      {/* Restrained ivory / cool graphite hemisphere fill */}
      <hemisphereLight
        args={['#e8e4da', '#0e0e13', isMobile ? 0.72 : 0.42]}
      />

      {/* Restrained ivory architectural key light */}
      <directionalLight
        position={[3.8, 4.8, 4.8]}
        intensity={isMobile ? 1.85 : 2.35}
        color="#f3efe6"
        castShadow={isDesktop}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={18}
        shadow-camera-left={-4.5}
        shadow-camera-right={4.5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-4.5}
        shadow-bias={-0.0005}
      />

      {/* Cool brushed-metal rim light */}
      <directionalLight
        position={[-4.6, 2.4, -3.2]}
        intensity={isMobile ? 1.4 : 2.0}
        color="#c8cdd8"
      />

      {/* Controlled crimson edge counter-rim */}
      <directionalLight
        position={[3.6, -2.0, -3.6]}
        intensity={isMobile ? 0.95 : 1.35}
        color="#cf3a49"
      />

      {/* Subtle travelling crimson core accent */}
      <pointLight
        ref={coreLightRef}
        position={[0, 0, 0.45]}
        intensity={4.2}
        distance={8.5}
        decay={2}
        color="#cf3a49"
      />

      {!isMobile ? (
        <Environment resolution={128} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.8}
            color="#f3efe6"
            scale={[5, 1.2, 1]}
            position={[4, 3.2, 3]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#cf3a49"
            scale={[4.5, 1.0, 1]}
            position={[-4, 2.2, 2.2]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.6}
            color="#9e1b28"
            scale={6}
            position={[0, 4.5, -4]}
            target={[0, 0, 0]}
          />
        </Environment>
      ) : null}
    </>
  )
}
