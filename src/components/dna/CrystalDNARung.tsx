import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import {
  DNA_HELIX_RADIUS,
  type CrystalDNANodeSpec,
} from '../../data/crystalDNAData'
import type { SceneTier } from '../../hooks/useSceneTier'
import type { CrystalDNAMaterialSystem } from './crystalDNAMaterials'

export interface RungSharedGeometries {
  readonly bridgeGeo: THREE.BufferGeometry
  readonly bridgeEdges: THREE.EdgesGeometry
  readonly socketGeo: THREE.BufferGeometry
  readonly centerNodeGeo: THREE.BufferGeometry
  readonly pulseGeo: THREE.BufferGeometry
  readonly hitGeo: THREE.BufferGeometry
  readonly hitMaterial: THREE.MeshBasicMaterial
}

interface CrystalDNARungProps {
  readonly node: CrystalDNANodeSpec
  readonly tier: Exclude<SceneTier, 'static'>
  readonly geometries: RungSharedGeometries
  readonly materials: CrystalDNAMaterialSystem
  readonly isActive: boolean
  readonly isDimmed: boolean
  readonly onHover: (node: CrystalDNANodeSpec | null) => void
  readonly onSelect: (node: CrystalDNANodeSpec) => void
}

export function CrystalDNARung({
  node,
  tier,
  geometries,
  materials,
  isActive,
  isDimmed,
  onHover,
  onSelect,
}: CrystalDNARungProps) {
  const groupRef = useRef<THREE.Group>(null)
  const pulseRef = useRef<THREE.Mesh>(null)

  const isDesktop = tier === 'desktop'
  const spanOffset = DNA_HELIX_RADIUS - 0.14

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const damp = 1 - Math.exp(-8 * dt)

    if (groupRef.current) {
      const targetScaleY = isActive ? 1.28 : isDimmed ? 0.88 : 1.0
      const nextSY = THREE.MathUtils.lerp(
        groupRef.current.scale.y,
        targetScaleY,
        damp,
      )
      groupRef.current.scale.set(1, nextSY, nextSY)
    }

    // Travelling crimson energy pulse along active rung
    if (pulseRef.current) {
      pulseRef.current.visible = isActive
      if (isActive) {
        const travel =
          Math.sin(state.clock.elapsedTime * 3.4) * (spanOffset * 0.85)
        pulseRef.current.position.x = travel
      }
    }
  })

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    if (event.pointerType !== 'mouse') return
    event.stopPropagation()
    document.body.style.cursor = 'pointer'
    onHover(node)
  }

  const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
    if (event.pointerType !== 'mouse') return
    event.stopPropagation()
    document.body.style.cursor = 'auto'
    onHover(null)
  }

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    onSelect(node)
  }

  const bridgeMat = isActive
    ? materials.rungActiveMaterial
    : isDimmed
      ? materials.rungDimmedMaterial
      : materials.rungRubyMaterial

  const edgeMat = isActive ? materials.activeEdgeMaterial : materials.edgeMaterial

  return (
    <group
      ref={groupRef}
      position={[0, node.helixY, 0]}
      rotation={[0, -node.helixAngle, 0]}
    >
      {/* Single unified invisible collider for zero-flicker raycasting */}
      <mesh
        geometry={geometries.hitGeo}
        material={geometries.hitMaterial}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      />

      {/* Architectural Graphite Bridge */}
      <mesh
        geometry={geometries.bridgeGeo}
        material={bridgeMat}
        castShadow={isDesktop}
      />
      <lineSegments geometry={geometries.bridgeEdges} material={edgeMat} />

      {/* Central Node Prism */}
      <mesh geometry={geometries.centerNodeGeo} material={bridgeMat} />

      {/* Dark Metallic Strand Sockets */}
      <mesh
        position={[-spanOffset, 0, 0]}
        rotation={[0, 0, Math.PI / 2]}
        geometry={geometries.socketGeo}
        material={materials.silverMaterial}
      />
      <mesh
        position={[spanOffset, 0, 0]}
        rotation={[0, 0, Math.PI / 2]}
        geometry={geometries.socketGeo}
        material={materials.silverMaterial}
      />

      {/* Travelling Crimson Energy Pulse */}
      <mesh
        ref={pulseRef}
        geometry={geometries.pulseGeo}
        material={materials.pulseMaterial}
        visible={false}
      />
    </group>
  )
}
