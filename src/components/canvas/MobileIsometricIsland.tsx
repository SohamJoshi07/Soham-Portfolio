import { useEffect, useMemo, useRef, type MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import * as THREE from 'three'

interface MobileIsometricIslandProps {
  progressRef: MutableRefObject<number>
  activeZone: number
}

// 5 elevated isometric zone coordinates along a spatial S-curve
const ZONE_CENTERS: [number, number, number][] = [
  [-4.8, 0.0, 2.0], // Zone 01: Early Spark
  [-2.4, 0.45, -0.7], // Zone 02: BBA Foundation
  [0.1, 0.9, 1.7], // Zone 03: Analytics Craft
  [2.5, 1.35, -0.8], // Zone 04: AI Awakening
  [5.0, 1.8, 1.1], // Zone 05: DAVV MBA (IT + Management)
]

const ZONE_LABELS = [
  'ZONE 01 · EARLY SPARK',
  'ZONE 02 · BBA + PYTHON',
  'ZONE 03 · SQL & BI CRAFT',
  'ZONE 04 · 3D GRAPH AI',
  'ZONE 05 · DAVV MBA BRIDGE',
]

// Zone 04 GNN Nodes (relative to Zone 04 center)
const GNN_NODES: [number, number, number][] = [
  [0.0, 0.72, 0.0],
  [0.45, 0.48, 0.25],
  [-0.44, 0.52, 0.22],
  [0.25, 0.98, -0.32],
  [-0.28, 0.95, -0.28],
  [0.0, 1.18, 0.15],
  [0.36, 0.34, -0.36],
  [-0.34, 0.36, -0.32],
]

const GNN_EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [1, 5],
  [2, 5],
  [3, 5],
  [4, 5],
  [1, 6],
  [2, 7],
  [3, 6],
  [4, 7],
]

const _targetPoint = new THREE.Vector3()
const _lastTarget = new THREE.Vector3(-4.8, 0.4, 2.0)
const _deltaMove = new THREE.Vector3()
const _upVec = new THREE.Vector3(0, 1, 0)

function IslandScene({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const { camera } = useThree()
  const controlsRef = useRef<OrbitControlsImpl | null>(null)
  const smoothedProgressRef = useRef(0)

  const sparkRefs = useRef<Array<THREE.Mesh | null>>([])
  const pythonRingRef = useRef<THREE.Group>(null)
  const gnnGroupRef = useRef<THREE.Group>(null)
  const pulseRefs = useRef<Array<THREE.Mesh | null>>([])

  const pathCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3(
      ZONE_CENTERS.map(([x, y, z]) => new THREE.Vector3(x, y + 0.38, z)),
      false,
      'catmullrom',
      0.45,
    )
  }, [])

  const targetCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3(
      ZONE_CENTERS.map(([x, y, z]) => new THREE.Vector3(x, y + 0.42, z)),
      false,
      'catmullrom',
      0.45,
    )
  }, [])

  const assets = useMemo(() => {
    const boxGeo = new THREE.BoxGeometry(1, 1, 1)
    const boxEdgesGeo = new THREE.EdgesGeometry(boxGeo)
    const cylGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 20)
    const sphereGeo = new THREE.SphereGeometry(0.5, 16, 16)
    const pathTubeGeo = new THREE.TubeGeometry(pathCurve, 84, 0.055, 8, false)

    // Zone 05 MBA Bridge Arch
    const bridgeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.75, 0.15, 0),
      new THREE.Vector3(-0.35, 0.92, 0),
      new THREE.Vector3(0.0, 1.08, 0),
      new THREE.Vector3(0.35, 0.92, 0),
      new THREE.Vector3(0.75, 0.15, 0),
    ])
    const bridgeArchGeo = new THREE.TubeGeometry(bridgeCurve, 32, 0.065, 8, false)

    // Neo-Brutalist Electric Cobalt (#2563EB), Acid Lime (#A3E635), Matte White (#FFFFFF) & Pitch Ink (#09090B)
    const inkMat = new THREE.MeshStandardMaterial({
      color: '#09090B',
      roughness: 0.55,
      metalness: 0.16,
    })

    const wireframeInkMat = new THREE.LineBasicMaterial({
      color: '#09090B',
      transparent: true,
      opacity: 0.85,
    })

    const wireframeMeshMat = new THREE.MeshBasicMaterial({
      color: '#09090B',
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    })

    const ceramicMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.34,
      metalness: 0.04,
    })

    const terracottaMat = new THREE.MeshStandardMaterial({
      color: '#2563EB',
      emissive: new THREE.Color('#1D4ED8'),
      emissiveIntensity: 0.24,
      roughness: 0.28,
      metalness: 0.12,
    })

    const marigoldGlowMat = new THREE.MeshStandardMaterial({
      color: '#A3E635',
      emissive: new THREE.Color('#84CC16'),
      emissiveIntensity: 0.65,
      roughness: 0.2,
    })

    const glassMat = new THREE.MeshStandardMaterial({
      color: '#C7D2FE',
      emissive: new THREE.Color('#38BDF8'),
      emissiveIntensity: 0.18,
      transparent: true,
      opacity: 0.72,
      roughness: 0.18,
      metalness: 0.08,
    })

    const pathwayMat = new THREE.MeshStandardMaterial({
      color: '#09090B',
      roughness: 0.4,
      metalness: 0.25,
    })

    return {
      boxGeo,
      boxEdgesGeo,
      cylGeo,
      sphereGeo,
      pathTubeGeo,
      bridgeArchGeo,
      inkMat,
      wireframeInkMat,
      wireframeMeshMat,
      ceramicMat,
      terracottaMat,
      marigoldGlowMat,
      glassMat,
      pathwayMat,
    }
  }, [pathCurve])

  useEffect(() => {
    return () => {
      assets.boxGeo.dispose()
      assets.boxEdgesGeo.dispose()
      assets.cylGeo.dispose()
      assets.sphereGeo.dispose()
      assets.pathTubeGeo.dispose()
      assets.bridgeArchGeo.dispose()
      assets.inkMat.dispose()
      assets.wireframeInkMat.dispose()
      assets.wireframeMeshMat.dispose()
      assets.ceramicMat.dispose()
      assets.terracottaMat.dispose()
      assets.marigoldGlowMat.dispose()
      assets.glassMat.dispose()
      assets.pathwayMat.dispose()
    }
  }, [assets])

  const gnnEdgeTransforms = useMemo(() => {
    const a = new THREE.Vector3()
    const b = new THREE.Vector3()
    return GNN_EDGES.map(([u, v]) => {
      a.set(...GNN_NODES[u])
      b.set(...GNN_NODES[v])
      const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5)
      const dir = new THREE.Vector3().subVectors(b, a)
      const len = dir.length()
      const quat = new THREE.Quaternion().setFromUnitVectors(_upVec, dir.normalize())
      return { mid, len, quat }
    })
  }, [])

  // Position camera cleanly on initial Zone 01
  useEffect(() => {
    const first = ZONE_CENTERS[0]
    _lastTarget.set(first[0], first[1] + 0.42, first[2])
    camera.position.set(first[0] + 3.4, first[1] + 3.2, first[2] + 4.1)
    if (controlsRef.current) {
      controlsRef.current.target.copy(_lastTarget)
      controlsRef.current.update()
    }
  }, [camera])

  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime
    const nextProgress = THREE.MathUtils.clamp(progressRef.current, 0, 1)
    smoothedProgressRef.current = THREE.MathUtils.damp(
      smoothedProgressRef.current,
      nextProgress,
      5.5,
      delta,
    )

    // Smoothly fly camera + OrbitControls target together so touch-drag never fights chapter glide
    targetCurve.getPointAt(smoothedProgressRef.current, _targetPoint)
    _deltaMove.subVectors(_targetPoint, _lastTarget)
    _lastTarget.copy(_targetPoint)

    camera.position.add(_deltaMove)
    if (controlsRef.current) {
      controlsRef.current.target.add(_deltaMove)
      controlsRef.current.update()
    }

    // Zone 01 rising warm marigold/terracotta code sparks
    for (let i = 0; i < 8; i++) {
      const spark = sparkRefs.current[i]
      if (!spark) continue
      const cycle = (elapsed * 0.45 + i * 0.17) % 1
      spark.position.set(
        Math.sin(i * 1.9) * 0.34,
        0.55 + cycle * 0.85,
        Math.cos(i * 2.3) * 0.25,
      )
      spark.scale.setScalar(Math.sin(cycle * Math.PI) * 0.08 + 0.01)
    }

    // Zone 02 Python ring spin
    if (pythonRingRef.current) {
      pythonRingRef.current.rotation.y = elapsed * 0.75
      pythonRingRef.current.rotation.z = Math.sin(elapsed * 0.9) * 0.2
    }

    // Zone 04 GNN subtle rotation + pulse
    if (gnnGroupRef.current) {
      gnnGroupRef.current.rotation.y = elapsed * 0.42
      const s = 1 + Math.sin(elapsed * 2.6) * 0.035
      gnnGroupRef.current.scale.setScalar(s)
    }

    // Traveling sunlit pathway pulses
    for (let p = 0; p < 10; p++) {
      const pulse = pulseRefs.current[p]
      if (!pulse) continue
      const t = (smoothedProgressRef.current * 0.85 + elapsed * 0.12 + p * 0.1) % 1
      pathCurve.getPointAt(t, pulse.position)
    }
  })

  return (
    <>
      <color attach="background" args={['#EFF6FF']} />
      <fog attach="fog" args={['#EFF6FF', 13, 30]} />

      {/* Crisp ice-blue daylight for Electric Cobalt & Acid Lime */}
      <ambientLight intensity={1.18} color="#FFFFFF" />
      <directionalLight position={[6, 11, 7]} intensity={1.45} color="#FFFFFF" />
      <directionalLight position={[-6, 4, -5]} intensity={0.85} color="#C7D2FE" />

      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.25}
      />

      {/* Deep Espresso Pathway Rail + Marigold/Ceramic Light Pulses */}
      <mesh geometry={assets.pathTubeGeo} material={assets.pathwayMat} />

      {Array.from({ length: 10 }).map((_, idx) => (
        <mesh
          key={`path-pulse-${idx}`}
          ref={(el) => {
            pulseRefs.current[idx] = el
          }}
          geometry={assets.sphereGeo}
          material={idx % 2 === 0 ? assets.ceramicMat : assets.terracottaMat}
          scale={0.14}
        />
      ))}

      {/* ZONE 01: Early Spark (Retro CRT Monitor + Code Sparks) */}
      <group position={ZONE_CENTERS[0]}>
        <mesh geometry={assets.boxGeo} material={assets.ceramicMat} scale={[1.7, 0.24, 1.7]} />
        <lineSegments geometry={assets.boxEdgesGeo} material={assets.wireframeInkMat} scale={[1.71, 0.25, 1.71]} />
        <mesh geometry={assets.boxGeo} material={assets.terracottaMat} position={[0, 0.13, 0]} scale={[1.74, 0.04, 1.74]} />
        {/* Desk */}
        <mesh geometry={assets.boxGeo} material={assets.ceramicMat} position={[0, 0.28, 0]} scale={[1.05, 0.08, 0.72]} />
        {/* Retro CRT */}
        <mesh geometry={assets.boxGeo} material={assets.inkMat} position={[0, 0.56, -0.1]} scale={[0.56, 0.44, 0.34]} />
        <mesh geometry={assets.boxGeo} material={assets.marigoldGlowMat} position={[0, 0.57, 0.08]} scale={[0.44, 0.32, 0.02]} />
        {/* Keyboard */}
        <mesh geometry={assets.boxGeo} material={assets.inkMat} position={[0, 0.34, 0.2]} scale={[0.46, 0.04, 0.18]} />
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh
            key={`z1-spark-${i}`}
            ref={(el) => {
              sparkRefs.current[i] = el
            }}
            geometry={assets.sphereGeo}
            material={i % 2 === 0 ? assets.terracottaMat : assets.ceramicMat}
          />
        ))}
      </group>

      {/* ZONE 02: BBA Foundation (Ascending Pillars + Python Ring) */}
      <group position={ZONE_CENTERS[1]}>
        <mesh geometry={assets.boxGeo} material={assets.ceramicMat} scale={[1.75, 0.24, 1.75]} />
        <lineSegments geometry={assets.boxEdgesGeo} material={assets.wireframeInkMat} scale={[1.76, 0.25, 1.76]} />
        <mesh geometry={assets.boxGeo} material={assets.terracottaMat} position={[0, 0.13, 0]} scale={[1.79, 0.04, 1.79]} />
        {[
          { x: -0.45, h: 0.45, z: 0.2 },
          { x: -0.15, h: 0.72, z: -0.1 },
          { x: 0.15, h: 1.0, z: 0.15 },
          { x: 0.45, h: 1.28, z: -0.12 },
        ].map((p, idx) => (
          <group key={`z2-p-${idx}`} position={[p.x, 0.15 + p.h * 0.5, p.z]}>
            <mesh geometry={assets.boxGeo} material={assets.ceramicMat} scale={[0.22, p.h, 0.22]} />
            <lineSegments geometry={assets.boxEdgesGeo} material={assets.wireframeInkMat} scale={[0.225, p.h + 0.005, 0.225]} />
            <mesh geometry={assets.boxGeo} material={assets.inkMat} position={[0, p.h * 0.5 + 0.02, 0]} scale={[0.24, 0.05, 0.24]} />
          </group>
        ))}
        <group ref={pythonRingRef} position={[0, 0.75, 0]}>
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[0.78, 0.036, 10, 40]} />
            <primitive object={assets.terracottaMat} attach="material" />
          </mesh>
        </group>
      </group>

      {/* ZONE 03: Analytics Craft (SQL Cylinders + Rising KPI Bars) */}
      <group position={ZONE_CENTERS[2]}>
        <mesh geometry={assets.boxGeo} material={assets.ceramicMat} scale={[1.8, 0.24, 1.8]} />
        <lineSegments geometry={assets.boxEdgesGeo} material={assets.wireframeInkMat} scale={[1.81, 0.25, 1.81]} />
        <mesh geometry={assets.boxGeo} material={assets.terracottaMat} position={[0, 0.13, 0]} scale={[1.84, 0.04, 1.84]} />
        {/* Translucent SQL Database Stack */}
        <group position={[-0.38, 0.28, 0.1]}>
          {[0, 0.22, 0.44].map((y, idx) => (
            <group key={`z3-sql-${idx}`} position={[0, y, 0]}>
              <mesh geometry={assets.cylGeo} material={assets.glassMat} scale={[0.52, 0.16, 0.52]} />
              <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.08, 0]}>
                <torusGeometry args={[0.26, 0.018, 8, 28]} />
                <primitive object={assets.inkMat} attach="material" />
              </mesh>
            </group>
          ))}
        </group>
        {/* Rising Terracotta & Ink KPI Bars */}
        {[0.35, 0.58, 0.82, 1.08].map((h, idx) => (
          <mesh
            key={`z3-kpi-${idx}`}
            geometry={assets.boxGeo}
            material={idx % 2 === 0 ? assets.terracottaMat : assets.inkMat}
            position={[0.16 + idx * 0.2, 0.15 + h * 0.5, -0.08]}
            scale={[0.14, h, 0.14]}
          />
        ))}
      </group>

      {/* ZONE 04: AI Awakening (Pulsing 3D Graph Neural Network Tower) */}
      <group position={ZONE_CENTERS[3]}>
        <mesh geometry={assets.boxGeo} material={assets.ceramicMat} scale={[1.8, 0.24, 1.8]} />
        <lineSegments geometry={assets.boxEdgesGeo} material={assets.wireframeInkMat} scale={[1.81, 0.25, 1.81]} />
        <mesh geometry={assets.boxGeo} material={assets.terracottaMat} position={[0, 0.13, 0]} scale={[1.84, 0.04, 1.84]} />
        <group ref={gnnGroupRef}>
          {GNN_NODES.map(([nx, ny, nz], idx) => (
            <mesh
              key={`z4-n-${idx}`}
              position={[nx, ny, nz]}
              geometry={assets.sphereGeo}
              material={idx === 0 || idx === 5 ? assets.terracottaMat : idx % 2 === 0 ? assets.inkMat : assets.ceramicMat}
              scale={idx === 0 ? 0.24 : 0.15}
            />
          ))}
          {gnnEdgeTransforms.map((edge, idx) => (
            <mesh
              key={`z4-e-${idx}`}
              position={edge.mid}
              quaternion={edge.quat}
              geometry={assets.cylGeo}
              material={assets.inkMat}
              scale={[0.024, edge.len, 0.024]}
            />
          ))}
        </group>
      </group>

      {/* ZONE 05: DAVV MBA (Grand Interlocking Glass, Ceramic & Ink Bridge) */}
      <group position={ZONE_CENTERS[4]}>
        <mesh geometry={assets.boxGeo} material={assets.ceramicMat} scale={[2.1, 0.26, 1.9]} />
        <lineSegments geometry={assets.boxEdgesGeo} material={assets.wireframeInkMat} scale={[2.11, 0.27, 1.91]} />
        <mesh geometry={assets.boxGeo} material={assets.terracottaMat} position={[0, 0.14, 0]} scale={[2.14, 0.04, 1.94]} />
        {/* Left: Enterprise IT Server Towers with Espresso Wireframe Cage */}
        <mesh geometry={assets.boxGeo} material={assets.inkMat} position={[-0.72, 0.56, -0.15]} scale={[0.24, 0.82, 0.24]} />
        <mesh geometry={assets.boxGeo} material={assets.glassMat} position={[-0.52, 0.48, 0.18]} scale={[0.22, 0.66, 0.22]} />
        <mesh geometry={assets.boxGeo} material={assets.wireframeMeshMat} position={[-0.52, 0.48, 0.18]} scale={[0.23, 0.67, 0.23]} />
        {/* Right: Management Strategy Pillars */}
        <mesh geometry={assets.boxGeo} material={assets.ceramicMat} position={[0.72, 0.62, -0.12]} scale={[0.24, 0.94, 0.24]} />
        <lineSegments geometry={assets.boxEdgesGeo} material={assets.wireframeInkMat} position={[0.72, 0.62, -0.12]} scale={[0.245, 0.945, 0.245]} />
        <mesh geometry={assets.boxGeo} material={assets.terracottaMat} position={[0.72, 1.11, -0.12]} scale={[0.26, 0.06, 0.26]} />
        <mesh geometry={assets.boxGeo} material={assets.ceramicMat} position={[0.5, 0.48, 0.2]} scale={[0.22, 0.66, 0.22]} />
        <lineSegments geometry={assets.boxEdgesGeo} material={assets.wireframeInkMat} position={[0.5, 0.48, 0.2]} scale={[0.225, 0.665, 0.225]} />
        {/* Central Interlocking Glass & Terracotta Arch */}
        <mesh geometry={assets.bridgeArchGeo} material={assets.glassMat} />
        <mesh geometry={assets.bridgeArchGeo} material={assets.terracottaMat} position={[0, -0.05, -0.08]} scale={[0.96, 0.96, 0.96]} />
      </group>
    </>
  )
}

export function MobileIsometricIsland({
  progressRef,
  activeZone,
}: MobileIsometricIslandProps) {
  const safeZone = Math.max(1, Math.min(5, activeZone))

  return (
    <div className="relative h-[34dvh] min-h-[240px] w-full overflow-hidden">
      <Canvas
        shadows={false}
        dpr={[1, 1.25]}
        camera={{ position: [-1.4, 3.2, 6.1], fov: 36, near: 0.1, far: 80 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
          stencil: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <IslandScene progressRef={progressRef} />
      </Canvas>

      {/* Top HUD Overlay inside 3D Stage */}
      <div className="pointer-events-none absolute top-3 right-3.5 left-3.5 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-white px-3 py-1 font-sans text-[11px] font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B]">
          <span className="h-2 w-2 rounded-full border border-[#09090B] bg-[#A3E635]" />
          {ZONE_LABELS[safeZone - 1]}
        </span>
        <span className="rounded-full border-2 border-[#09090B] bg-[#2563EB] px-2.5 py-1 font-sans text-[10px] font-extrabold tracking-wider text-white uppercase shadow-[3px_3px_0px_#09090B]">
          Drag 3D Island
        </span>
      </div>
    </div>
  )
}
