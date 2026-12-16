import * as THREE from 'three'
import { CRYSTAL_DNA_NODES } from './crystalDNAData'

export interface TesseractTechNode {
  readonly id: string
  readonly index: string
  readonly name: string
  readonly category: string
  readonly subDomain: string
  readonly description: string
  readonly implementation: string
  readonly anchor: readonly [number, number, number]
}

const TOOL_METADATA: Record<
  string,
  {
    readonly id: string
    readonly subDomain: string
    readonly anchor: readonly [number, number, number]
  }
> = {
  Git: {
    id: 'git',
    subDomain: 'Version Control',
    anchor: [-1.45, 1.05, 0.55],
  },
  GitHub: {
    id: 'github',
    subDomain: 'Remote Collaboration',
    anchor: [0.0, 1.35, -0.35],
  },
  Python: {
    id: 'python',
    subDomain: 'General Programming',
    anchor: [1.45, 1.05, 0.45],
  },
  'C#': {
    id: 'csharp',
    subDomain: 'Object-Oriented',
    anchor: [-1.65, 0.0, -0.45],
  },
  'Node.js Fundamentals': {
    id: 'nodejs-fundamentals',
    subDomain: 'Runtime Concepts',
    anchor: [0.0, 0.0, 0.95],
  },
  'MongoDB Fundamentals': {
    id: 'mongodb-fundamentals',
    subDomain: 'Document NoSQL',
    anchor: [1.65, 0.0, -0.45],
  },
  'Power BI': {
    id: 'power-bi',
    subDomain: 'BI Visualization',
    anchor: [-1.35, -1.08, 0.45],
  },
  'Azure Cloud': {
    id: 'azure-cloud',
    subDomain: 'Cloud Platform',
    anchor: [0.0, -1.32, -0.35],
  },
  'Microsoft 365': {
    id: 'microsoft-365',
    subDomain: 'Operational Suite',
    anchor: [1.35, -1.08, 0.55],
  },
}

const toolsFromDNA = CRYSTAL_DNA_NODES.filter(
  (node) => node.categoryId === 'tools-additional',
)

export const TESSERACT_TECH_NODES: readonly TesseractTechNode[] = toolsFromDNA.map(
  (node, idx) => {
    const meta = TOOL_METADATA[node.name]
    return {
      id: meta?.id ?? node.id.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      index: String(idx + 1).padStart(2, '0'),
      name: node.name,
      category: node.categoryLabel,
      subDomain: meta?.subDomain ?? 'Workflow & Fundamentals',
      description: node.description,
      implementation: node.implementation,
      anchor: meta?.anchor ?? [0, 0, 0],
    }
  },
)

/**
 * 16 vertices of a unit 4D hypercube (tesseract): (±1, ±1, ±1, ±1)
 */
export type Vec4Tuple = readonly [number, number, number, number]

export const TESSERACT_VERTICES_4D: readonly Vec4Tuple[] = (() => {
  const verts: Vec4Tuple[] = []
  for (let i = 0; i < 16; i++) {
    verts.push([
      i & 1 ? 1 : -1,
      i & 2 ? 1 : -1,
      i & 4 ? 1 : -1,
      i & 8 ? 1 : -1,
    ])
  }
  return verts
})()

/**
 * 32 edges of the 4D tesseract: pairs of vertices differing in exactly 1 bit
 */
export const TESSERACT_EDGES: readonly (readonly [number, number])[] = (() => {
  const edges: [number, number][] = []
  for (let i = 0; i < 16; i++) {
    for (let bit = 0; bit < 4; bit++) {
      const j = i ^ (1 << bit)
      if (i < j) {
        edges.push([i, j])
      }
    }
  }
  return edges
})()

/**
 * Allocation-free 4D rotation (XW, YW, ZW, XY planes) + perspective projection to 3D.
 */
export function project4DTo3D(
  v: Vec4Tuple,
  axw: number,
  ayw: number,
  azw: number,
  axy: number,
  d4: number,
  scale: number,
  out: THREE.Vector3,
): THREE.Vector3 {
  let x = v[0]
  let y = v[1]
  let z = v[2]
  let w = v[3]

  // XY plane rotation (subtle spatial twist)
  const cxy = Math.cos(axy)
  const sxy = Math.sin(axy)
  const x1 = x * cxy - y * sxy
  const y1 = x * sxy + y * cxy
  x = x1
  y = y1

  // XW plane rotation (4D depth turn)
  const cxw = Math.cos(axw)
  const sxw = Math.sin(axw)
  const x2 = x * cxw - w * sxw
  const w2 = x * sxw + w * cxw
  x = x2
  w = w2

  // YW plane rotation
  const cyw = Math.cos(ayw)
  const syw = Math.sin(ayw)
  const y3 = y * cyw - w * syw
  const w3 = y * syw + w * cyw
  y = y3
  w = w3

  // ZW plane rotation
  const czw = Math.cos(azw)
  const szw = Math.sin(azw)
  const z4 = z * czw - w * szw
  const w4 = z * szw + w * czw
  z = z4
  w = w4

  // Perspective 4D -> 3D projection
  const perspective = d4 / (d4 - w)
  out.set(x * perspective * scale, y * perspective * scale, z * perspective * scale)
  return out
}
