import { MeshReflectorMaterial } from '@react-three/drei'
import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import type { SceneTier } from '../../hooks/useSceneTier'
import type { CrystalDNAMaterialSystem } from './crystalDNAMaterials'

interface CrystalDNAEnvironmentProps {
  readonly tier: Exclude<SceneTier, 'static'>
  readonly materials: CrystalDNAMaterialSystem
}

export function CrystalDNAEnvironment({
  tier,
}: CrystalDNAEnvironmentProps) {
  const isDesktop = tier === 'desktop'

  // Subtle architectural datum grid on the obsidian floor
  const gridResources = useMemo(() => {
    const grid = new THREE.GridHelper(18, 18, '#3a1419', '#1a1a22')
    const mat = grid.material
    if (Array.isArray(mat)) {
      mat.forEach((m) => {
        m.transparent = true
        m.opacity = 0.28
      })
    } else {
      mat.transparent = true
      mat.opacity = 0.28
    }
    return grid
  }, [])

  useEffect(() => {
    return () => {
      gridResources.geometry.dispose()
      if (Array.isArray(gridResources.material)) {
        gridResources.material.forEach((m) => m.dispose())
      } else {
        gridResources.material.dispose()
      }
    }
  }, [gridResources])

  return (
    <>
      <color attach="background" args={['#09090b']} />
      <fog attach="fog" args={['#09090b', 8.5, 18.0]} />

      <primitive object={gridResources} position={[0, -3.14, 0]} />

      <mesh
        position={[0, -3.16, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow={isDesktop}
      >
        <planeGeometry args={[28, 28]} />
        {isDesktop ? (
          <MeshReflectorMaterial
            blur={[260, 80]}
            resolution={512}
            mixBlur={0.92}
            mixStrength={22}
            roughness={0.58}
            depthScale={0.85}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#0a0a0d"
            metalness={0.74}
            mirror={0.38}
          />
        ) : (
          <meshStandardMaterial
            color="#0a0a0d"
            roughness={0.36}
            metalness={0.8}
          />
        )}
      </mesh>
    </>
  )
}
