import * as THREE from 'three'
import type { SceneTier } from '../../hooks/useSceneTier'

export interface TesseractMaterialSystem {
  readonly outerFrameMat: THREE.MeshStandardMaterial
  readonly corridorRibMat: THREE.MeshStandardMaterial
  readonly strutMat: THREE.MeshStandardMaterial
  readonly vertexMat: THREE.MeshStandardMaterial
  readonly nodeIdleMat: THREE.MeshStandardMaterial
  readonly nodeActiveMat: THREE.MeshStandardMaterial
  readonly nodeDimmedMat: THREE.MeshStandardMaterial
  readonly outerEdgeMat: THREE.LineBasicMaterial
  readonly crimsonEdgeMat: THREE.LineBasicMaterial
  readonly ivoryEdgeMat: THREE.LineBasicMaterial
  readonly pathwayIdleMat: THREE.LineBasicMaterial
  readonly pathwayActiveMat: THREE.LineBasicMaterial
  readonly pulseMat: THREE.MeshBasicMaterial
  readonly hitMat: THREE.MeshBasicMaterial
  readonly dispose: () => void
}

export function createTesseractMaterials(
  tier: Exclude<SceneTier, 'static'>,
): TesseractMaterialSystem {
  const isMobile = tier === 'mobile'

  const outerFrameMat = new THREE.MeshStandardMaterial({
    color: '#101015',
    metalness: 0.88,
    roughness: 0.28,
    flatShading: true,
  })

  const corridorRibMat = new THREE.MeshStandardMaterial({
    color: '#17181f',
    metalness: 0.84,
    roughness: 0.32,
    flatShading: true,
  })

  const strutMat = new THREE.MeshStandardMaterial({
    color: '#282a34',
    emissive: '#140507',
    emissiveIntensity: isMobile ? 0.3 : 0.22,
    metalness: 0.9,
    roughness: 0.22,
    flatShading: true,
  })

  const vertexMat = new THREE.MeshStandardMaterial({
    color: '#343642',
    emissive: '#22080b',
    emissiveIntensity: isMobile ? 0.36 : 0.28,
    metalness: 0.92,
    roughness: 0.18,
    flatShading: true,
  })

  const nodeIdleMat = new THREE.MeshStandardMaterial({
    color: '#1d1e26',
    emissive: '#26090c',
    emissiveIntensity: 0.3,
    metalness: 0.86,
    roughness: 0.22,
    flatShading: true,
  })

  const nodeActiveMat = new THREE.MeshStandardMaterial({
    color: '#9e1b28',
    emissive: '#cf3a49',
    emissiveIntensity: 0.72,
    metalness: 0.72,
    roughness: 0.16,
    flatShading: true,
  })

  const nodeDimmedMat = new THREE.MeshStandardMaterial({
    color: '#121218',
    emissive: '#08080a',
    emissiveIntensity: 0.1,
    metalness: 0.65,
    roughness: 0.42,
    transparent: true,
    opacity: 0.46,
    flatShading: true,
  })

  const outerEdgeMat = new THREE.LineBasicMaterial({
    color: '#f3efe6',
    transparent: true,
    opacity: isMobile ? 0.24 : 0.16,
  })

  const crimsonEdgeMat = new THREE.LineBasicMaterial({
    color: '#cf3a49',
    transparent: true,
    opacity: 0.56,
  })

  const ivoryEdgeMat = new THREE.LineBasicMaterial({
    color: '#f3efe6',
    transparent: true,
    opacity: 0.92,
  })

  const pathwayIdleMat = new THREE.LineBasicMaterial({
    color: '#cf3a49',
    transparent: true,
    opacity: isMobile ? 0.32 : 0.22,
  })

  const pathwayActiveMat = new THREE.LineBasicMaterial({
    color: '#cf3a49',
    transparent: true,
    opacity: 0.9,
  })

  const pulseMat = new THREE.MeshBasicMaterial({
    color: '#e24c5c',
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
  })

  const hitMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
    colorWrite: false,
  })

  return {
    outerFrameMat,
    corridorRibMat,
    strutMat,
    vertexMat,
    nodeIdleMat,
    nodeActiveMat,
    nodeDimmedMat,
    outerEdgeMat,
    crimsonEdgeMat,
    ivoryEdgeMat,
    pathwayIdleMat,
    pathwayActiveMat,
    pulseMat,
    hitMat,
    dispose: () => {
      outerFrameMat.dispose()
      corridorRibMat.dispose()
      strutMat.dispose()
      vertexMat.dispose()
      nodeIdleMat.dispose()
      nodeActiveMat.dispose()
      nodeDimmedMat.dispose()
      outerEdgeMat.dispose()
      crimsonEdgeMat.dispose()
      ivoryEdgeMat.dispose()
      pathwayIdleMat.dispose()
      pathwayActiveMat.dispose()
      pulseMat.dispose()
      hitMat.dispose()
    },
  }
}
