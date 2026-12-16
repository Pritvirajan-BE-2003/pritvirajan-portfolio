import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import {
  CRYSTAL_DNA_NODES,
  DNA_HELIX_RADIUS,
} from '../../data/crystalDNAData'
import type { SceneTier } from '../../hooks/useSceneTier'
import type { CrystalDNAMaterialSystem } from './crystalDNAMaterials'

interface CrystalDNAStrandProps {
  readonly tier: Exclude<SceneTier, 'static'>
  readonly materials: CrystalDNAMaterialSystem
}

function buildHelixCurve(phaseOffset: number): THREE.CatmullRomCurve3 {
  const first = CRYSTAL_DNA_NODES[0]
  const last = CRYSTAL_DNA_NODES[CRYSTAL_DNA_NODES.length - 1]
  const points: THREE.Vector3[] = []

  // Extend slightly past top and bottom rungs for continuous sculptural termination
  const steps = 68
  const startY = first.helixY + 0.26
  const endY = last.helixY - 0.26
  const startAngle = first.helixAngle - 0.22 + phaseOffset
  const endAngle = last.helixAngle + 0.22 + phaseOffset

  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const y = startY + (endY - startY) * t
    const angle = startAngle + (endAngle - startAngle) * t
    points.push(
      new THREE.Vector3(
        Math.cos(angle) * DNA_HELIX_RADIUS,
        y,
        Math.sin(angle) * DNA_HELIX_RADIUS,
      ),
    )
  }

  return new THREE.CatmullRomCurve3(points)
}

export function CrystalDNAStrand({ tier, materials }: CrystalDNAStrandProps) {
  const isDesktop = tier === 'desktop'
  const isMobile = tier === 'mobile'

  const geometries = useMemo(() => {
    const curveA = buildHelixCurve(0)
    const curveB = buildHelixCurve(Math.PI)

    const tubularSegments = isMobile ? 72 : 112
    // 6 radial segments creates crisp angular crystalline facets along both spirals
    const radialSegments = 6

    const rawA = new THREE.TubeGeometry(
      curveA,
      tubularSegments,
      0.095,
      radialSegments,
      false,
    )
    const rawB = new THREE.TubeGeometry(
      curveB,
      tubularSegments,
      0.095,
      radialSegments,
      false,
    )

    const coreRawA = new THREE.TubeGeometry(
      curveA,
      tubularSegments,
      0.052,
      radialSegments,
      false,
    )
    const coreRawB = new THREE.TubeGeometry(
      curveB,
      tubularSegments,
      0.052,
      radialSegments,
      false,
    )

    const strandGeoA = rawA.toNonIndexed()
    const strandGeoB = rawB.toNonIndexed()
    const coreGeoA = coreRawA.toNonIndexed()
    const coreGeoB = coreRawB.toNonIndexed()

    rawA.dispose()
    rawB.dispose()
    coreRawA.dispose()
    coreRawB.dispose()

    strandGeoA.computeVertexNormals()
    strandGeoB.computeVertexNormals()
    coreGeoA.computeVertexNormals()
    coreGeoB.computeVertexNormals()

    const edgesA = new THREE.EdgesGeometry(strandGeoA, 24)
    const edgesB = new THREE.EdgesGeometry(strandGeoB, 24)

    return {
      strandGeoA,
      strandGeoB,
      coreGeoA,
      coreGeoB,
      edgesA,
      edgesB,
    }
  }, [isMobile])

  useEffect(() => {
    return () => {
      geometries.strandGeoA.dispose()
      geometries.strandGeoB.dispose()
      geometries.coreGeoA.dispose()
      geometries.coreGeoB.dispose()
      geometries.edgesA.dispose()
      geometries.edgesB.dispose()
    }
  }, [geometries])

  return (
    <group>
      {/* Primary Helical Strand A */}
      <mesh
        geometry={geometries.strandGeoA}
        material={materials.strandRubyMaterial}
        castShadow={isDesktop}
        receiveShadow={isDesktop}
      />
      <mesh
        geometry={geometries.coreGeoA}
        material={materials.strandCoreMaterial}
      />
      <lineSegments
        geometry={geometries.edgesA}
        material={materials.edgeMaterial}
      />

      {/* Counter-Twined Helical Strand B */}
      <mesh
        geometry={geometries.strandGeoB}
        material={materials.strandRubyMaterial}
        castShadow={isDesktop}
        receiveShadow={isDesktop}
      />
      <mesh
        geometry={geometries.coreGeoB}
        material={materials.strandCoreMaterial}
      />
      <lineSegments
        geometry={geometries.edgesB}
        material={materials.edgeMaterial}
      />
    </group>
  )
}
