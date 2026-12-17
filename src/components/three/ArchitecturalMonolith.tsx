import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import type { Touch3DGestureState } from '../../hooks/useTouch3DGestures'
import type { SceneTier } from '../../hooks/useSceneTier'

interface ArchitecturalMonolithProps {
  readonly tier: Exclude<SceneTier, 'static'>
  readonly gestureRef?: RefObject<Touch3DGestureState>
}

function createCoreMonolithGeometry(bevelSegments: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape()
  // Asymmetrical chamfered monolith silhouette with recessed architectural notch
  shape.moveTo(-0.34, -1.32)
  shape.lineTo(0.06, -1.52)
  shape.lineTo(0.46, -1.26)
  shape.lineTo(0.46, -0.14)
  shape.lineTo(0.32, 0.0)
  shape.lineTo(0.46, 0.14)
  shape.lineTo(0.46, 1.18)
  shape.lineTo(0.14, 1.54)
  shape.lineTo(-0.36, 1.3)
  shape.lineTo(-0.36, 0.42)
  shape.lineTo(-0.24, 0.28)
  shape.lineTo(-0.36, 0.14)
  shape.closePath()

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.045,
    bevelSegments,
  })
  geometry.center()
  geometry.computeVertexNormals()
  return geometry
}

function createWingGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape()
  shape.moveTo(-0.28, -0.96)
  shape.lineTo(0.24, -1.16)
  shape.lineTo(0.28, 0.92)
  shape.lineTo(-0.24, 1.12)
  shape.closePath()

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 1,
  })
  geometry.center()
  geometry.computeVertexNormals()
  return geometry
}

export function ArchitecturalMonolith({
  tier,
  gestureRef,
}: ArchitecturalMonolithProps) {
  const rootGroupRef = useRef<THREE.Group>(null)
  const leftWingRef = useRef<THREE.Group>(null)
  const rightWingRef = useRef<THREE.Group>(null)
  const datumRingRef = useRef<THREE.Mesh>(null)

  const isDesktop = tier === 'desktop'
  const isTablet = tier === 'tablet'
  const isMobile = tier === 'mobile'

  const resources = useMemo(() => {
    const coreGeo = createCoreMonolithGeometry(isMobile ? 1 : 2)
    const coreEdgesGeo = new THREE.EdgesGeometry(coreGeo, 20)

    const wingGeo = createWingGeometry()
    const wingEdgesGeo = new THREE.EdgesGeometry(wingGeo, 22)

    const spineGeo = new THREE.BoxGeometry(0.024, 2.28, 0.49)
    const datumRingGeo = new THREE.TorusGeometry(1.52, 0.008, 8, isDesktop ? 96 : 64)
    const plinthGeo = new THREE.CylinderGeometry(1.05, 1.12, 0.03, 48)

    const obsidianCoreMat = new THREE.MeshStandardMaterial({
      color: '#121218',
      metalness: 0.86,
      roughness: 0.24,
    })

    const obsidianWingMat = new THREE.MeshStandardMaterial({
      color: '#17171f',
      metalness: 0.82,
      roughness: 0.3,
    })

    const crimsonEdgeMat = new THREE.LineBasicMaterial({
      color: '#cf3a49',
      transparent: true,
      opacity: isMobile ? 0.68 : 0.72,
    })

    const subtleEdgeMat = new THREE.LineBasicMaterial({
      color: '#f3efe6',
      transparent: true,
      opacity: 0.14,
    })

    const crimsonSpineMat = new THREE.MeshStandardMaterial({
      color: '#9e1b28',
      emissive: '#cf3a49',
      emissiveIntensity: isMobile ? 1.55 : 1.75,
      metalness: 0.4,
      roughness: 0.25,
    })

    const datumRingMat = new THREE.MeshStandardMaterial({
      color: '#2b2b34',
      metalness: 0.75,
      roughness: 0.4,
    })

    return {
      coreGeo,
      coreEdgesGeo,
      wingGeo,
      wingEdgesGeo,
      spineGeo,
      datumRingGeo,
      plinthGeo,
      obsidianCoreMat,
      obsidianWingMat,
      crimsonEdgeMat,
      subtleEdgeMat,
      crimsonSpineMat,
      datumRingMat,
    }
  }, [isDesktop, isMobile])

  useEffect(() => {
    return () => {
      resources.coreGeo.dispose()
      resources.coreEdgesGeo.dispose()
      resources.wingGeo.dispose()
      resources.wingEdgesGeo.dispose()
      resources.spineGeo.dispose()
      resources.datumRingGeo.dispose()
      resources.plinthGeo.dispose()
      resources.obsidianCoreMat.dispose()
      resources.obsidianWingMat.dispose()
      resources.crimsonEdgeMat.dispose()
      resources.subtleEdgeMat.dispose()
      resources.crimsonSpineMat.dispose()
      resources.datumRingMat.dispose()
    }
  }, [resources])

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime

    if (rootGroupRef.current) {
      const idleRotY = Math.sin(t * 0.42) * 0.22
      const idleRotX = Math.cos(t * 0.31) * 0.06
      const idleY = Math.sin(t * 0.65) * (isMobile ? 0.055 : 0.07)

      const pointerScale = isDesktop ? 0.34 : isTablet ? 0.12 : 0
      const gestureRotY = gestureRef?.current.rotY ?? 0
      const gestureRotX = gestureRef?.current.rotX ?? 0
      const targetRotY = idleRotY + state.pointer.x * pointerScale + gestureRotY
      const targetRotX =
        idleRotX - state.pointer.y * (pointerScale * 0.55) + gestureRotX

      const damping = 1 - Math.exp(-4.2 * clampedDelta)
      rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.y,
        targetRotY,
        damping,
      )
      rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.x,
        targetRotX,
        damping,
      )
      rootGroupRef.current.position.y = THREE.MathUtils.lerp(
        rootGroupRef.current.position.y,
        idleY,
        damping,
      )
    }

    if (leftWingRef.current) {
      leftWingRef.current.position.y = Math.sin(t * 0.72 + 0.9) * 0.05
    }

    if (rightWingRef.current) {
      rightWingRef.current.position.y = Math.cos(t * 0.68 + 0.4) * 0.055
    }

    if (datumRingRef.current) {
      datumRingRef.current.rotation.z += clampedDelta * 0.08
    }
  })

  return (
    <group position={[0, 0.06, 0]} scale={isMobile ? 0.94 : 0.96}>
      <group
        ref={rootGroupRef}
        rotation={isMobile ? [0.1, -0.4, 0.02] : [0.08, -0.32, 0.02]}
      >
        {/* Sculptural Core Obsidian Monolith */}
        <mesh
          geometry={resources.coreGeo}
          material={resources.obsidianCoreMat}
          castShadow={isDesktop}
          receiveShadow={isDesktop}
        />
        <lineSegments
          geometry={resources.coreEdgesGeo}
          material={resources.crimsonEdgeMat}
        />

        {/* Recessed Crimson Emissive Seam */}
        <mesh
          position={[0.04, 0, 0]}
          geometry={resources.spineGeo}
          material={resources.crimsonSpineMat}
        />

        {/* Secondary Layered Wing */}
        <group
          ref={rightWingRef}
          position={[0.64, 0.04, -0.26]}
          rotation={[0.05, -0.44, -0.04]}
        >
          <mesh
            geometry={resources.wingGeo}
            material={resources.obsidianWingMat}
            castShadow={isDesktop}
            receiveShadow={isDesktop}
          />
          <lineSegments
            geometry={resources.wingEdgesGeo}
            material={resources.crimsonEdgeMat}
          />
        </group>

        {/* Opposite Counter-Folded Wing */}
        <group
          ref={leftWingRef}
          position={[-0.68, -0.06, 0.2]}
          rotation={[-0.04, 0.42, 0.05]}
        >
          <mesh
            geometry={resources.wingGeo}
            material={resources.obsidianWingMat}
            castShadow={isDesktop}
            receiveShadow={isDesktop}
          />
          <lineSegments
            geometry={resources.wingEdgesGeo}
            material={resources.subtleEdgeMat}
          />
        </group>
      </group>

      {/* Architectural Orbital Datum Ring */}
      <mesh
        ref={datumRingRef}
        position={[0, -0.05, -0.2]}
        rotation={[1.28, 0.24, 0]}
        geometry={resources.datumRingGeo}
        material={resources.datumRingMat}
      />

      {/* Grounded Architectural Shadow Plane (Desktop) */}
      {isDesktop ? (
        <mesh
          position={[0, -1.78, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={[8, 8]} />
          <shadowMaterial transparent opacity={0.42} />
        </mesh>
      ) : null}
    </group>
  )
}
