import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import {
  DNA_HELIX_RADIUS,
  type CrystalDNANodeSpec,
  type DNASequenceId,
} from '../../data/crystalDNAData'
import type { SceneTier } from '../../hooks/useSceneTier'
import type { CrystalDNAMaterialSystem } from './crystalDNAMaterials'
import { CrystalDNARung, type RungSharedGeometries } from './CrystalDNARung'

interface CrystalDNARungsProps {
  readonly nodes: readonly CrystalDNANodeSpec[]
  readonly tier: Exclude<SceneTier, 'static'>
  readonly materials: CrystalDNAMaterialSystem
  readonly activeNodeId: string | null
  readonly activeCategoryId: DNASequenceId | null
  readonly onHoverNode: (node: CrystalDNANodeSpec | null) => void
  readonly onSelectNode: (node: CrystalDNANodeSpec) => void
}

export function CrystalDNARungs({
  nodes,
  tier,
  materials,
  activeNodeId,
  activeCategoryId,
  onHoverNode,
  onSelectNode,
}: CrystalDNARungsProps) {
  const sharedGeometries = useMemo<RungSharedGeometries>(() => {
    const bridgeLength = DNA_HELIX_RADIUS * 1.92
    const rawBridge = new THREE.CylinderGeometry(
      0.038,
      0.038,
      bridgeLength,
      6,
      1,
    )
    rawBridge.rotateZ(Math.PI / 2)
    const bridgeGeo = rawBridge.toNonIndexed()
    rawBridge.dispose()
    bridgeGeo.computeVertexNormals()

    const bridgeEdges = new THREE.EdgesGeometry(bridgeGeo, 20)

    const rawSocket = new THREE.CylinderGeometry(0.068, 0.082, 0.18, 6, 1)
    const socketGeo = rawSocket.toNonIndexed()
    rawSocket.dispose()
    socketGeo.computeVertexNormals()

    const rawCenter = new THREE.OctahedronGeometry(0.082, 0)
    rawCenter.scale(1.45, 0.85, 0.85)
    const centerNodeGeo = rawCenter.toNonIndexed()
    rawCenter.dispose()
    centerNodeGeo.computeVertexNormals()

    const pulseGeo = new THREE.OctahedronGeometry(0.072, 0)

    // Unified raycast collider slightly larger than the rung for stable hover
    const hitGeo = new THREE.BoxGeometry(bridgeLength + 0.24, 0.2, 0.24)
    const hitMaterial = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      colorWrite: false,
    })

    return {
      bridgeGeo,
      bridgeEdges,
      socketGeo,
      centerNodeGeo,
      pulseGeo,
      hitGeo,
      hitMaterial,
    }
  }, [])

  useEffect(() => {
    return () => {
      sharedGeometries.bridgeGeo.dispose()
      sharedGeometries.bridgeEdges.dispose()
      sharedGeometries.socketGeo.dispose()
      sharedGeometries.centerNodeGeo.dispose()
      sharedGeometries.pulseGeo.dispose()
      sharedGeometries.hitGeo.dispose()
      sharedGeometries.hitMaterial.dispose()
      document.body.style.cursor = 'auto'
    }
  }, [sharedGeometries])

  return (
    <group>
      {nodes.map((node) => {
        const isActive = activeNodeId === node.id
        const isDimmed =
          (activeNodeId !== null && activeNodeId !== node.id) ||
          (activeNodeId === null &&
            activeCategoryId !== null &&
            node.categoryId !== activeCategoryId)

        return (
          <CrystalDNARung
            key={node.id}
            node={node}
            tier={tier}
            geometries={sharedGeometries}
            materials={materials}
            isActive={isActive}
            isDimmed={isDimmed}
            onHover={onHoverNode}
            onSelect={onSelectNode}
          />
        )
      })}
    </group>
  )
}
