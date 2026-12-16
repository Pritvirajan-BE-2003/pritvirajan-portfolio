import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import {
  TESSERACT_EDGES,
  TESSERACT_TECH_NODES,
  TESSERACT_VERTICES_4D,
  project4DTo3D,
  type TesseractTechNode,
} from '../../data/tesseractData'
import type { SceneTier } from '../../hooks/useSceneTier'
import type { TesseractMaterialSystem } from './tesseractMaterials'

interface TesseractArchitectureProps {
  readonly tier: Exclude<SceneTier, 'static'>
  readonly materials: TesseractMaterialSystem
  readonly activeNodeId: string | null
  readonly pinnedNodeId: string | null
  readonly onHoverNode: (node: TesseractTechNode | null) => void
  readonly onSelectNode: (node: TesseractTechNode) => void
}

const UP_AXIS = new THREE.Vector3(0, 1, 0)

export function TesseractArchitecture({
  tier,
  materials,
  activeNodeId,
  pinnedNodeId,
  onHoverNode,
  onSelectNode,
}: TesseractArchitectureProps) {
  const isDesktop = tier === 'desktop'
  const isMobile = tier === 'mobile'

  // Refs for Layer 02 (4D-to-3D Inner Lattice)
  const strutsMeshRef = useRef<THREE.InstancedMesh>(null)
  const verticesMeshRef = useRef<THREE.InstancedMesh>(null)
  const edgeLinesGeoRef = useRef<THREE.BufferGeometry>(null)

  // Refs for Layer 03 (Dimensional Corridors)
  const corridorRef = useRef<THREE.Group>(null)

  // Refs for Layer 04 (Central Focus Gimbal)
  const centralCoreRef = useRef<THREE.Group>(null)

  // Refs for Layer 05 (Active Energy Pulse & Node Scales)
  const nodeGroupRefs = useRef<Record<string, THREE.Group | null>>({})
  const pulseRefs = useRef<Record<string, THREE.Mesh | null>>({})

  // Pre-allocated scratch objects for zero-GC useFrame updates
  const scratchRef = useRef({
    projected: Array.from({ length: 16 }, () => new THREE.Vector3()),
    mid: new THREE.Vector3(),
    dir: new THREE.Vector3(),
    quat: new THREE.Quaternion(),
    scale: new THREE.Vector3(),
    mat4: new THREE.Matrix4(),
  })

  // Shared geometries for all 5 layers
  const geometries = useMemo(() => {
    // Layer 01: Outer Architectural Cubic Frame (size 4.5)
    const outerBox = new THREE.BoxGeometry(4.5, 4.5, 4.5)
    const outerEdgesGeo = new THREE.EdgesGeometry(outerBox, 15)
    outerBox.dispose()

    const outerBeamGeo = new THREE.BoxGeometry(0.045, 4.54, 0.045)

    // Layer 02: 4D Projected Struts & Vertices
    const strutGeo = new THREE.BoxGeometry(0.028, 1, 0.028)
    const vertexGeo = new THREE.OctahedronGeometry(0.048, 0)
    const edgeLinesGeo = new THREE.BufferGeometry()
    const edgePositions = new Float32Array(TESSERACT_EDGES.length * 2 * 3)
    edgeLinesGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(edgePositions, 3),
    )

    // Layer 03: Dimensional Corridor Frame (square hollow rib)
    const ribShape = new THREE.Shape()
    const outerR = 1.0
    const innerR = 0.94
    ribShape.moveTo(-outerR, -outerR)
    ribShape.lineTo(outerR, -outerR)
    ribShape.lineTo(outerR, outerR)
    ribShape.lineTo(-outerR, outerR)
    ribShape.closePath()
    const hole = new THREE.Path()
    hole.moveTo(-innerR, -innerR)
    hole.lineTo(innerR, -innerR)
    hole.lineTo(innerR, innerR)
    hole.lineTo(-innerR, innerR)
    hole.closePath()
    ribShape.holes.push(hole)

    const corridorRibGeo = new THREE.ExtrudeGeometry(ribShape, {
      depth: 0.03,
      bevelEnabled: false,
    })
    corridorRibGeo.center()
    const corridorRibEdgesGeo = new THREE.EdgesGeometry(corridorRibGeo, 20)

    // Layer 04: Central Focus & 9 Tech Target Nodes
    const centralRingGeo = new THREE.TorusGeometry(0.36, 0.012, 8, 48)
    const centralOctaGeo = new THREE.OctahedronGeometry(0.18, 0)
    const centralOctaEdges = new THREE.EdgesGeometry(centralOctaGeo, 15)

    const rawNodeGeo = new THREE.OctahedronGeometry(0.14, 0)
    rawNodeGeo.scale(1.1, 0.88, 1.1)
    const nodeGeo = rawNodeGeo.toNonIndexed()
    rawNodeGeo.dispose()
    nodeGeo.computeVertexNormals()
    const nodeEdgesGeo = new THREE.EdgesGeometry(nodeGeo, 15)

    // Unified invisible collider for zero-flicker raycasting
    const hitGeo = new THREE.SphereGeometry(0.28, 12, 10)

    // Layer 05: Travelling Crimson Energy Pulse
    const pulseGeo = new THREE.OctahedronGeometry(0.045, 0)

    // Pathway lines from each tech node to central core [0,0,0] and outer frame
    const pathwayGeos = TESSERACT_TECH_NODES.map((node) => {
      const [ax, ay, az] = node.anchor
      const outerX = ax * 1.48
      const outerY = ay * 1.48
      const outerZ = az * 1.48
      const pts = [
        new THREE.Vector3(outerX, outerY, outerZ),
        new THREE.Vector3(ax, ay, az),
        new THREE.Vector3(0, 0, 0),
      ]
      return new THREE.BufferGeometry().setFromPoints(pts)
    })

    return {
      outerEdgesGeo,
      outerBeamGeo,
      strutGeo,
      vertexGeo,
      edgeLinesGeo,
      corridorRibGeo,
      corridorRibEdgesGeo,
      centralRingGeo,
      centralOctaGeo,
      centralOctaEdges,
      nodeGeo,
      nodeEdgesGeo,
      hitGeo,
      pulseGeo,
      pathwayGeos,
    }
  }, [])

  useEffect(() => {
    edgeLinesGeoRef.current = geometries.edgeLinesGeo
    return () => {
      geometries.outerEdgesGeo.dispose()
      geometries.outerBeamGeo.dispose()
      geometries.strutGeo.dispose()
      geometries.vertexGeo.dispose()
      geometries.edgeLinesGeo.dispose()
      geometries.corridorRibGeo.dispose()
      geometries.corridorRibEdgesGeo.dispose()
      geometries.centralRingGeo.dispose()
      geometries.centralOctaGeo.dispose()
      geometries.centralOctaEdges.dispose()
      geometries.nodeGeo.dispose()
      geometries.nodeEdgesGeo.dispose()
      geometries.hitGeo.dispose()
      geometries.pulseGeo.dispose()
      geometries.pathwayGeos.forEach((g) => g.dispose())
      document.body.style.cursor = 'auto'
    }
  }, [geometries])

  // Precomputed corridor depth layers (Layer 03)
  const corridorLayers = useMemo(() => {
    const count = isMobile ? 5 : isDesktop ? 9 : 7
    return Array.from({ length: count }, (_, i) => {
      const t = i / (count - 1)
      const z = -0.4 - t * 6.8
      const s = 2.15 * Math.pow(0.84, i)
      return { z, s, key: i }
    })
  }, [isDesktop, isMobile])

  // Outer frame 12 beam transforms (Layer 01)
  const outerBeams = useMemo(() => {
    const h = 2.25
    const beams: { pos: [number, number, number]; rot: [number, number, number] }[] = []
    // 4 vertical beams
    for (const sx of [-h, h]) {
      for (const sz of [-h, h]) {
        beams.push({ pos: [sx, 0, sz], rot: [0, 0, 0] })
      }
    }
    // 4 horizontal X beams
    for (const sy of [-h, h]) {
      for (const sz of [-h, h]) {
        beams.push({ pos: [0, sy, sz], rot: [0, 0, Math.PI / 2] })
      }
    }
    // 4 depth Z beams
    for (const sx of [-h, h]) {
      for (const sy of [-h, h]) {
        beams.push({ pos: [sx, sy, 0], rot: [Math.PI / 2, 0, 0] })
      }
    }
    return beams
  }, [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime
    const damp = 1 - Math.exp(-7.5 * dt)

    // 1. Update Layer 02: 4D-to-3D Tesseract Projection (deterministic, slow, deliberate)
    const scratch = scratchRef.current
    const axw = t * 0.16
    const ayw = t * 0.11 + 0.35
    const azw = Math.sin(t * 0.09) * 0.45
    const axy = t * 0.06
    const d4 = 3.25
    const tesseractScale = 0.88

    for (let i = 0; i < 16; i++) {
      project4DTo3D(
        TESSERACT_VERTICES_4D[i],
        axw,
        ayw,
        azw,
        axy,
        d4,
        tesseractScale,
        scratch.projected[i],
      )
    }

    // Update 16 vertex instances
    if (verticesMeshRef.current) {
      for (let i = 0; i < 16; i++) {
        scratch.mat4.makeTranslation(
          scratch.projected[i].x,
          scratch.projected[i].y,
          scratch.projected[i].z,
        )
        verticesMeshRef.current.setMatrixAt(i, scratch.mat4)
      }
      verticesMeshRef.current.instanceMatrix.needsUpdate = true
    }

    // Update 32 strut instances & 32 edge line segments
    const edgeAttr = edgeLinesGeoRef.current?.getAttribute(
      'position',
    ) as THREE.BufferAttribute | undefined
    const edgeArr = edgeAttr?.array as Float32Array | undefined

    if (strutsMeshRef.current) {
      for (let e = 0; e < TESSERACT_EDGES.length; e++) {
        const [i, j] = TESSERACT_EDGES[e]
        const p1 = scratch.projected[i]
        const p2 = scratch.projected[j]

        scratch.mid.addVectors(p1, p2).multiplyScalar(0.5)
        scratch.dir.subVectors(p2, p1)
        const len = scratch.dir.length()
        if (len > 0.0001) {
          scratch.dir.divideScalar(len)
          scratch.quat.setFromUnitVectors(UP_AXIS, scratch.dir)
        } else {
          scratch.quat.identity()
        }
        scratch.scale.set(1, len, 1)
        scratch.mat4.compose(scratch.mid, scratch.quat, scratch.scale)
        strutsMeshRef.current.setMatrixAt(e, scratch.mat4)

        if (edgeArr) {
          const offset = e * 6
          edgeArr[offset] = p1.x
          edgeArr[offset + 1] = p1.y
          edgeArr[offset + 2] = p1.z
          edgeArr[offset + 3] = p2.x
          edgeArr[offset + 4] = p2.y
          edgeArr[offset + 5] = p2.z
        }
      }
      strutsMeshRef.current.instanceMatrix.needsUpdate = true
    }

    if (edgeAttr) {
      edgeAttr.needsUpdate = true
    }

    // 2. Subtle depth oscillation of Layer 03 Dimensional Corridors
    if (corridorRef.current) {
      corridorRef.current.position.z = Math.sin(t * 0.28) * 0.16
      corridorRef.current.rotation.z = Math.sin(t * 0.14) * 0.03
    }

    // 3. Central Focus Gimbal (Layer 04)
    if (centralCoreRef.current) {
      centralCoreRef.current.rotation.y = t * 0.22
      centralCoreRef.current.rotation.x = Math.sin(t * 0.3) * 0.24
      const targetCoreScale = pinnedNodeId ? 1.24 : activeNodeId ? 1.12 : 1.0
      const nextCoreScale = THREE.MathUtils.lerp(
        centralCoreRef.current.scale.x,
        targetCoreScale,
        damp,
      )
      centralCoreRef.current.scale.setScalar(nextCoreScale)
    }

    // 4. Smoothly scale tech nodes & animate travelling crimson energy pulses (Layer 05)
    for (let i = 0; i < TESSERACT_TECH_NODES.length; i++) {
      const node = TESSERACT_TECH_NODES[i]
      const isAct = activeNodeId === node.id
      const isDim = activeNodeId !== null && activeNodeId !== node.id

      const grp = nodeGroupRefs.current[node.id]
      if (grp) {
        const targetS = isAct ? 1.32 : isDim ? 0.86 : 1.0
        const nextS = THREE.MathUtils.lerp(grp.scale.x, targetS, damp)
        grp.scale.setScalar(nextS)
        grp.rotation.y = t * 0.35 + i * 0.7
      }

      const pulse = pulseRefs.current[node.id]
      if (pulse) {
        pulse.visible = isAct
        if (isAct) {
          // Travel smoothly from outer frame -> node -> central core
          const phase = (t * 0.75) % 1
          const [ax, ay, az] = node.anchor
          if (phase < 0.5) {
            const k = phase * 2
            pulse.position.set(
              ax * (1.48 - 0.48 * k),
              ay * (1.48 - 0.48 * k),
              az * (1.48 - 0.48 * k),
            )
          } else {
            const k = (phase - 0.5) * 2
            pulse.position.set(ax * (1 - k), ay * (1 - k), az * (1 - k))
          }
        }
      }
    }
  })

  return (
    <group>
      {/* LAYER 01 — OUTER ARCHITECTURAL FRAME */}
      <group>
        {outerBeams.map((beam, idx) => (
          <mesh
            key={idx}
            position={beam.pos}
            rotation={beam.rot}
            geometry={geometries.outerBeamGeo}
            material={materials.outerFrameMat}
          />
        ))}
        <lineSegments
          geometry={geometries.outerEdgesGeo}
          material={materials.outerEdgeMat}
        />
      </group>

      {/* LAYER 02 — INNER 4D-TO-3D TESSERACT LATTICE */}
      <group>
        <instancedMesh
          ref={strutsMeshRef}
          args={[geometries.strutGeo, materials.strutMat, TESSERACT_EDGES.length]}
          frustumCulled={false}
        />
        <instancedMesh
          ref={verticesMeshRef}
          args={[geometries.vertexGeo, materials.vertexMat, 16]}
          frustumCulled={false}
        />
        <lineSegments
          geometry={geometries.edgeLinesGeo}
          material={materials.crimsonEdgeMat}
          frustumCulled={false}
        />
      </group>

      {/* LAYER 03 — DIMENSIONAL CORRIDORS (Interstellar-inspired depth ribs) */}
      <group ref={corridorRef}>
        {corridorLayers.map((layer) => (
          <group
            key={layer.key}
            position={[0, 0, layer.z]}
            scale={[layer.s, layer.s, 1]}
          >
            <mesh
              geometry={geometries.corridorRibGeo}
              material={materials.corridorRibMat}
            />
            <lineSegments
              geometry={geometries.corridorRibEdgesGeo}
              material={
                layer.key % 2 === 0
                  ? materials.outerEdgeMat
                  : materials.crimsonEdgeMat
              }
            />
          </group>
        ))}
      </group>

      {/* LAYER 04 — CENTRAL FOCUS CORE */}
      <group ref={centralCoreRef}>
        <mesh
          geometry={geometries.centralRingGeo}
          material={materials.vertexMat}
        />
        <mesh
          rotation={[Math.PI / 2, 0, 0]}
          geometry={geometries.centralRingGeo}
          material={materials.vertexMat}
        />
        <mesh
          geometry={geometries.centralOctaGeo}
          material={
            pinnedNodeId ? materials.nodeActiveMat : materials.nodeIdleMat
          }
        />
        <lineSegments
          geometry={geometries.centralOctaEdges}
          material={
            pinnedNodeId ? materials.ivoryEdgeMat : materials.crimsonEdgeMat
          }
        />
      </group>

      {/* LAYER 04 & 05 — 9 VERIFIED TECHNOLOGY TARGETS & ENERGY PATHWAYS */}
      {TESSERACT_TECH_NODES.map((node, idx) => {
        const isActive = activeNodeId === node.id
        const isDimmed = activeNodeId !== null && activeNodeId !== node.id

        const nodeMat = isActive
          ? materials.nodeActiveMat
          : isDimmed
            ? materials.nodeDimmedMat
            : materials.nodeIdleMat

        const edgeMat = isActive
          ? materials.ivoryEdgeMat
          : materials.crimsonEdgeMat

        const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
          if (e.pointerType !== 'mouse') return
          e.stopPropagation()
          document.body.style.cursor = 'pointer'
          onHoverNode(node)
        }

        const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
          if (e.pointerType !== 'mouse') return
          e.stopPropagation()
          document.body.style.cursor = 'auto'
          onHoverNode(null)
        }

        const handleClick = (e: ThreeEvent<MouseEvent>) => {
          e.stopPropagation()
          onSelectNode(node)
        }

        return (
          <group key={node.id}>
            {/* Dimensional Energy Pathway */}
            <lineSegments
              geometry={geometries.pathwayGeos[idx]}
              material={
                isActive ? materials.pathwayActiveMat : materials.pathwayIdleMat
              }
            />

            {/* Travelling Crimson Energy Pulse */}
            <mesh
              ref={(el) => {
                pulseRefs.current[node.id] = el
              }}
              geometry={geometries.pulseGeo}
              material={materials.pulseMat}
              visible={false}
            />

            {/* Interactive Geometric Target */}
            <group position={node.anchor}>
              {/* Unified Invisible Collider for zero-flicker raycasting */}
              <mesh
                geometry={geometries.hitGeo}
                material={materials.hitMat}
                onPointerOver={handlePointerOver}
                onPointerOut={handlePointerOut}
                onClick={handleClick}
              />

              <group
                ref={(el) => {
                  nodeGroupRefs.current[node.id] = el
                }}
              >
                <mesh geometry={geometries.nodeGeo} material={nodeMat} />
                <lineSegments
                  geometry={geometries.nodeEdgesGeo}
                  material={edgeMat}
                />
              </group>
            </group>
          </group>
        )
      })}
    </group>
  )
}
