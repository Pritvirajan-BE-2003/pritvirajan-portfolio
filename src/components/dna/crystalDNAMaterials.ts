import * as THREE from 'three'
import type { SceneTier } from '../../hooks/useSceneTier'

export interface CrystalDNAMaterialSystem {
  readonly strandRubyMaterial: THREE.MeshStandardMaterial
  readonly strandCoreMaterial: THREE.MeshStandardMaterial
  readonly silverMaterial: THREE.MeshStandardMaterial
  readonly rungRubyMaterial: THREE.MeshStandardMaterial
  readonly rungActiveMaterial: THREE.MeshStandardMaterial
  readonly rungDimmedMaterial: THREE.MeshStandardMaterial
  readonly edgeMaterial: THREE.LineBasicMaterial
  readonly activeEdgeMaterial: THREE.LineBasicMaterial
  readonly pulseMaterial: THREE.MeshBasicMaterial
  readonly dustMaterial: THREE.MeshStandardMaterial
  readonly dispose: () => void
}

export function createCrystalDNAMaterials(
  tier: Exclude<SceneTier, 'static'>,
): CrystalDNAMaterialSystem {
  const isMobile = tier === 'mobile'

  // Deep obsidian brushed-metal helical strand
  const strandRubyMaterial = new THREE.MeshStandardMaterial({
    color: '#14141a',
    emissive: '#120608',
    emissiveIntensity: 0.25,
    metalness: 0.88,
    roughness: 0.26,
    flatShading: true,
  })

  // Recessed graphite core spine inside the strands
  const strandCoreMaterial = new THREE.MeshStandardMaterial({
    color: '#0b0b0e',
    emissive: '#2b0a0e',
    emissiveIntensity: 0.3,
    metalness: 0.72,
    roughness: 0.34,
    flatShading: true,
  })

  // Brushed dark titanium / graphite sockets
  const silverMaterial = new THREE.MeshStandardMaterial({
    color: '#343640',
    emissive: '#111216',
    emissiveIntensity: 0.15,
    metalness: 0.9,
    roughness: 0.24,
    flatShading: true,
  })

  // Architectural charcoal-graphite rung body
  const rungRubyMaterial = new THREE.MeshStandardMaterial({
    color: '#1b1c23',
    emissive: '#1e080b',
    emissiveIntensity: 0.24,
    metalness: 0.84,
    roughness: 0.24,
    flatShading: true,
  })

  // Active rung: dark metallic crimson-anodized highlight
  const rungActiveMaterial = new THREE.MeshStandardMaterial({
    color: '#8f1826',
    emissive: '#b22232',
    emissiveIntensity: 0.65,
    metalness: 0.72,
    roughness: 0.18,
    flatShading: true,
  })

  // Dimmed rung when filtering another sequence
  const rungDimmedMaterial = new THREE.MeshStandardMaterial({
    color: '#111116',
    emissive: '#08080a',
    emissiveIntensity: 0.1,
    metalness: 0.6,
    roughness: 0.45,
    transparent: true,
    opacity: 0.42,
    flatShading: true,
  })

  // Controlled crimson architectural edge outlines
  const edgeMaterial = new THREE.LineBasicMaterial({
    color: '#cf3a49',
    transparent: true,
    opacity: isMobile ? 0.42 : 0.56,
  })

  // Restrained ivory highlight on selected/hovered rung edges
  const activeEdgeMaterial = new THREE.LineBasicMaterial({
    color: '#f3efe6',
    transparent: true,
    opacity: 0.92,
  })

  // Travelling crimson energy pulse along active connection
  const pulseMaterial = new THREE.MeshBasicMaterial({
    color: '#cf3a49',
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
  })

  // Kept for interface compatibility; unused in particle-free Obsidian Lattice environment
  const dustMaterial = new THREE.MeshStandardMaterial({
    color: '#1c1c24',
    metalness: 0.8,
    roughness: 0.3,
  })

  return {
    strandRubyMaterial,
    strandCoreMaterial,
    silverMaterial,
    rungRubyMaterial,
    rungActiveMaterial,
    rungDimmedMaterial,
    edgeMaterial,
    activeEdgeMaterial,
    pulseMaterial,
    dustMaterial,
    dispose: () => {
      strandRubyMaterial.dispose()
      strandCoreMaterial.dispose()
      silverMaterial.dispose()
      rungRubyMaterial.dispose()
      rungActiveMaterial.dispose()
      rungDimmedMaterial.dispose()
      edgeMaterial.dispose()
      activeEdgeMaterial.dispose()
      pulseMaterial.dispose()
      dustMaterial.dispose()
    },
  }
}
