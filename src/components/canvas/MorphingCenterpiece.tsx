import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollCoordinator } from '../../store/scrollState'

const SHARD_COUNT = 24
const CH1_PARTICLE_COUNT = 14
const CH2_PILLAR_HEIGHTS = [0.85, 1.3, 1.75, 2.2, 2.65]
const CH3_KPI_HEIGHTS = [0.34, 0.52, 0.72, 0.94]

const CH4_GNN_NODES: Array<[number, number, number, 'orange' | 'amber' | 'alabaster']> = [
  [0.0, 0.0, 0.0, 'orange'],
  [0.52, 0.28, 0.18, 'amber'],
  [-0.46, 0.36, 0.26, 'orange'],
  [0.24, -0.44, 0.34, 'amber'],
  [-0.32, -0.34, -0.42, 'alabaster'],
  [0.44, 0.18, -0.44, 'orange'],
  [-0.54, -0.06, 0.28, 'amber'],
  [0.12, 0.56, -0.18, 'alabaster'],
  [0.62, -0.22, -0.08, 'orange'],
  [-0.18, 0.48, 0.46, 'amber'],
  [-0.24, -0.52, 0.18, 'orange'],
  [0.34, 0.46, 0.38, 'alabaster'],
  [-0.48, 0.28, -0.34, 'amber'],
  [0.14, -0.46, -0.48, 'orange'],
]

const CH4_GNN_EDGES: Array<[number, number]> = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7],
  [1, 5], [1, 8], [1, 11], [2, 6], [2, 9], [2, 12],
  [3, 8], [3, 10], [4, 12], [4, 13], [5, 7], [5, 13],
  [6, 10], [7, 11], [9, 11],
]

const CH5_AI_NODES: Array<[number, number, number]> = [
  [1.18, 0.35, 0.08],
  [1.48, 0.68, -0.16],
  [1.52, -0.04, 0.24],
  [1.05, -0.16, -0.2],
  [1.72, 0.38, 0.06],
  [1.26, 0.82, 0.22],
  [1.36, -0.38, -0.04],
]

const CH5_AI_EDGES: Array<[number, number]> = [
  [0, 1], [0, 2], [0, 3], [0, 4], [1, 4], [1, 5],
  [2, 4], [2, 6], [3, 6], [5, 0],
]

function seeded(index: number, salt = 1): number {
  const x = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453123
  return x - Math.floor(x)
}

const _tmpVecA = new THREE.Vector3()
const _tmpVecB = new THREE.Vector3()
const _upVec = new THREE.Vector3(0, 1, 0)

export function MorphingCenterpiece() {
  const heroGroupRef = useRef<THREE.Group>(null)
  const shardRefs = useRef<Array<THREE.Mesh | null>>([])

  const dioramaGroupRef = useRef<THREE.Group>(null)
  const plinthRef = useRef<THREE.Group>(null)
  const charRootRef = useRef<THREE.Group>(null)
  const torsoRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Group>(null)
  const leftArmRef = useRef<THREE.Group>(null)
  const rightArmRef = useRef<THREE.Group>(null)
  const leftLegRef = useRef<THREE.Group>(null)
  const rightLegRef = useRef<THREE.Group>(null)
  const blazerGroupRef = useRef<THREE.Group>(null)
  const hoodieAccentRef = useRef<THREE.Mesh>(null)
  const tabletPropRef = useRef<THREE.Group>(null)

  const ch1PropsRef = useRef<THREE.Group>(null)
  const ch1ParticleRefs = useRef<Array<THREE.Mesh | null>>([])

  const ch2PropsRef = useRef<THREE.Group>(null)
  const ch2PillarRefs = useRef<Array<THREE.Mesh | null>>([])
  const ch2RibbonRef = useRef<THREE.Group>(null)

  const ch3PropsRef = useRef<THREE.Group>(null)
  const ch3SqlRef = useRef<THREE.Group>(null)
  const ch3BarRefs = useRef<Array<THREE.Mesh | null>>([])

  const ch4PropsRef = useRef<THREE.Group>(null)
  const ch4PulseRefs = useRef<Array<THREE.Mesh | null>>([])

  const ch5PropsRef = useRef<THREE.Group>(null)

  const shardData = useMemo(() => {
    return Array.from({ length: SHARD_COUNT }).map((_, i) => {
      const a0 = (i / SHARD_COUNT) * Math.PI * 3.1
      const r0 = 1.25 + seeded(i, 2) * 1.75
      const y0 = (i / SHARD_COUNT - 0.5) * 3.3 + (seeded(i, 3) - 0.5) * 0.45

      const a6 = (i / SHARD_COUNT) * Math.PI * 2
      const r6 = 4.2 + seeded(i, 10) * 2.3
      const y6 = (seeded(i, 11) - 0.5) * 4.2

      return {
        // Subtle 3D geometric accents tucked cleanly behind the Hero Right Column (x ≈ +2.3)
        heroPos: new THREE.Vector3(2.35 + Math.cos(a0) * r0 * 0.72, y0 * 0.95, Math.sin(a0) * r0 * 0.7 - 0.6),
        heroRot: new THREE.Euler(seeded(i, 4) * 1.5 - 0.75, a0, seeded(i, 5) * 1.2 - 0.6),
        heroScale: new THREE.Vector3(
          0.18 + seeded(i, 6) * 0.12,
          0.72 + seeded(i, 7) * 0.5,
          0.08 + seeded(i, 8) * 0.07,
        ),
        haloPos: new THREE.Vector3(Math.cos(a6) * r6, y6, Math.sin(a6) * r6 - 1.2),
        haloRot: new THREE.Euler(seeded(i, 12), a6, seeded(i, 13)),
        haloScale: new THREE.Vector3(
          0.4 + seeded(i, 14) * 0.25,
          0.4 + seeded(i, 15) * 0.3,
          0.16 + seeded(i, 16) * 0.16,
        ),
      }
    })
  }, [])

  const assets = useMemo(() => {
    const boxGeo = new THREE.BoxGeometry(1, 1, 1)
    const boxEdgesGeo = new THREE.EdgesGeometry(boxGeo)
    const sphereGeo = new THREE.SphereGeometry(0.5, 22, 22)
    const cylGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 28)
    const torsoCapsuleGeo = new THREE.CapsuleGeometry(0.24, 0.36, 12, 24)
    const limbCapsuleGeo = new THREE.CapsuleGeometry(0.08, 0.28, 8, 16)
    const legCapsuleGeo = new THREE.CapsuleGeometry(0.095, 0.34, 8, 16)

    const ribbonPointsA: THREE.Vector3[] = []
    const ribbonPointsB: THREE.Vector3[] = []
    for (let k = 0; k <= 36; k++) {
      const p = (k / 36) * Math.PI * 2
      ribbonPointsA.push(
        new THREE.Vector3(
          Math.sin(p) * 0.95,
          Math.sin(p * 2) * 0.42 + 0.18,
          Math.cos(p) * 0.72 - 0.35,
        ),
      )
      ribbonPointsB.push(
        new THREE.Vector3(
          Math.sin(p + Math.PI) * 0.85,
          Math.cos(p * 2) * 0.36 + 0.22,
          Math.cos(p + Math.PI) * 0.65 - 0.35,
        ),
      )
    }
    const pythonTubeGeoA = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(ribbonPointsA, true),
      72,
      0.036,
      10,
      true,
    )
    const pythonTubeGeoB = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(ribbonPointsB, true),
      72,
      0.028,
      10,
      true,
    )

    const bridgeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.25, -0.55, -0.3),
      new THREE.Vector3(-0.62, 0.62, -0.3),
      new THREE.Vector3(0.0, 0.88, -0.3),
      new THREE.Vector3(0.62, 0.62, -0.3),
      new THREE.Vector3(1.22, -0.2, -0.15),
    ])
    const bridgeArchGeo = new THREE.TubeGeometry(bridgeCurve, 48, 0.085, 12, false)

    // Fast MeshStandardMaterial instances (Matte White #FFFFFF, Electric Cobalt #2563EB, Acid Lime #A3E635, Pitch Ink #09090B)
    const glassMat = new THREE.MeshStandardMaterial({
      color: '#C7D2FE',
      emissive: new THREE.Color('#2563EB'),
      emissiveIntensity: 0.14,
      transparent: true,
      opacity: 0.72,
      roughness: 0.22,
      metalness: 0.08,
    })

    const ceramicMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.36,
      metalness: 0.04,
    })

    const skinMat = new THREE.MeshStandardMaterial({
      color: '#F2CFAF',
      roughness: 0.52,
      metalness: 0.02,
    })

    const charcoalMat = new THREE.MeshStandardMaterial({
      color: '#09090B',
      roughness: 0.48,
      metalness: 0.08,
    })

    const darkSuitMat = new THREE.MeshStandardMaterial({
      color: '#09090B',
      roughness: 0.44,
      metalness: 0.12,
    })

    const burntOrangeMat = new THREE.MeshStandardMaterial({
      color: '#2563EB',
      emissive: new THREE.Color('#1D4ED8'),
      emissiveIntensity: 0.24,
      roughness: 0.3,
      metalness: 0.14,
    })

    const amberGlowMat = new THREE.MeshStandardMaterial({
      color: '#A3E635',
      emissive: new THREE.Color('#84CC16'),
      emissiveIntensity: 0.65,
      roughness: 0.2,
    })

    const screenGlowMat = new THREE.MeshStandardMaterial({
      color: '#A3E635',
      emissive: new THREE.Color('#84CC16'),
      emissiveIntensity: 1.05,
      roughness: 0.15,
    })

    const bronzeEdgeMat = new THREE.MeshStandardMaterial({
      color: '#09090B',
      metalness: 0.55,
      roughness: 0.32,
    })

    const gnnEdgeMat = new THREE.MeshStandardMaterial({
      color: '#2563EB',
      emissive: new THREE.Color('#2563EB'),
      emissiveIntensity: 0.55,
      transparent: true,
      opacity: 0.85,
      roughness: 0.2,
    })

    const inkWireMat = new THREE.LineBasicMaterial({
      color: '#09090B',
      transparent: true,
      opacity: 0.78,
    })

    return {
      boxGeo,
      boxEdgesGeo,
      sphereGeo,
      cylGeo,
      torsoCapsuleGeo,
      limbCapsuleGeo,
      legCapsuleGeo,
      pythonTubeGeoA,
      pythonTubeGeoB,
      bridgeArchGeo,
      glassMat,
      ceramicMat,
      skinMat,
      charcoalMat,
      darkSuitMat,
      burntOrangeMat,
      amberGlowMat,
      screenGlowMat,
      bronzeEdgeMat,
      gnnEdgeMat,
      inkWireMat,
    }
  }, [])

  useEffect(() => {
    return () => {
      assets.boxGeo.dispose()
      assets.boxEdgesGeo.dispose()
      assets.sphereGeo.dispose()
      assets.cylGeo.dispose()
      assets.torsoCapsuleGeo.dispose()
      assets.limbCapsuleGeo.dispose()
      assets.legCapsuleGeo.dispose()
      assets.pythonTubeGeoA.dispose()
      assets.pythonTubeGeoB.dispose()
      assets.bridgeArchGeo.dispose()
      assets.glassMat.dispose()
      assets.ceramicMat.dispose()
      assets.skinMat.dispose()
      assets.charcoalMat.dispose()
      assets.darkSuitMat.dispose()
      assets.burntOrangeMat.dispose()
      assets.amberGlowMat.dispose()
      assets.screenGlowMat.dispose()
      assets.bronzeEdgeMat.dispose()
      assets.gnnEdgeMat.dispose()
      assets.inkWireMat.dispose()
    }
  }, [assets])

  const ch4EdgeTransforms = useMemo(() => {
    return CH4_GNN_EDGES.map(([u, v]) => {
      const a = _tmpVecA.set(CH4_GNN_NODES[u][0], CH4_GNN_NODES[u][1], CH4_GNN_NODES[u][2])
      const b = _tmpVecB.set(CH4_GNN_NODES[v][0], CH4_GNN_NODES[v][1], CH4_GNN_NODES[v][2])
      const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5)
      const dir = new THREE.Vector3().subVectors(b, a)
      const len = dir.length()
      const quat = new THREE.Quaternion().setFromUnitVectors(_upVec, dir.normalize())
      return { mid, len, quat }
    })
  }, [])

  const ch5EdgeTransforms = useMemo(() => {
    return CH5_AI_EDGES.map(([u, v]) => {
      const a = _tmpVecA.set(...CH5_AI_NODES[u])
      const b = _tmpVecB.set(...CH5_AI_NODES[v])
      const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5)
      const dir = new THREE.Vector3().subVectors(b, a)
      const len = dir.length()
      const quat = new THREE.Quaternion().setFromUnitVectors(_upVec, dir.normalize())
      return { mid, len, quat }
    })
  }, [])

  const weights = useRef({
    heroHalo: 1,
    diorama: 0,
    w1: 0,
    w2: 0,
    w3: 0,
    w4: 0,
    w5: 0,
  })

  useFrame((state, delta) => {
    const t = THREE.MathUtils.clamp(scrollCoordinator.offset, 0, 1) * 6
    const elapsed = state.clock.elapsedTime
    const w = weights.current

    const targetHero = t < 0.7 ? 1 - THREE.MathUtils.smoothstep(t, 0.15, 0.75) : 0
    const targetHalo = t > 5.2 ? THREE.MathUtils.smoothstep(t, 5.2, 6.0) : 0
    const targetHeroHalo = Math.max(targetHero, targetHalo)

    const targetW1 = Math.max(0, 1 - Math.abs(t - 1) * 1.38)
    const targetW2 = Math.max(0, 1 - Math.abs(t - 2) * 1.38)
    const targetW3 = Math.max(0, 1 - Math.abs(t - 3) * 1.38)
    const targetW4 = Math.max(0, 1 - Math.abs(t - 4) * 1.38)
    const targetW5 = Math.max(0, 1 - Math.abs(t - 5) * 1.38)

    const targetDiorama =
      t >= 0.3 && t <= 5.75
        ? Math.min(
            THREE.MathUtils.smoothstep(t, 0.3, 0.95),
            1 - THREE.MathUtils.smoothstep(t, 5.15, 5.78),
          )
        : 0

    w.heroHalo = THREE.MathUtils.damp(w.heroHalo, targetHeroHalo, 5.2, delta)
    w.diorama = THREE.MathUtils.damp(w.diorama, targetDiorama, 5.2, delta)
    w.w1 = THREE.MathUtils.damp(w.w1, targetW1, 5.5, delta)
    w.w2 = THREE.MathUtils.damp(w.w2, targetW2, 5.5, delta)
    w.w3 = THREE.MathUtils.damp(w.w3, targetW3, 5.5, delta)
    w.w4 = THREE.MathUtils.damp(w.w4, targetW4, 5.5, delta)
    w.w5 = THREE.MathUtils.damp(w.w5, targetW5, 5.5, delta)

    if (heroGroupRef.current) {
      heroGroupRef.current.visible = w.heroHalo > 0.02
      heroGroupRef.current.rotation.y = elapsed * 0.1
      const haloBlend = THREE.MathUtils.smoothstep(t, 4.5, 5.8)

      for (let i = 0; i < SHARD_COUNT; i++) {
        const mesh = shardRefs.current[i]
        if (!mesh) continue
        const sData = shardData[i]

        _tmpVecA.lerpVectors(sData.heroPos, sData.haloPos, haloBlend)
        _tmpVecA.y += Math.sin(elapsed * 1.1 + i * 0.6) * 0.08
        _tmpVecB.lerpVectors(sData.heroScale, sData.haloScale, haloBlend).multiplyScalar(w.heroHalo)

        mesh.position.x = THREE.MathUtils.damp(mesh.position.x, _tmpVecA.x, 5.2, delta)
        mesh.position.y = THREE.MathUtils.damp(mesh.position.y, _tmpVecA.y, 5.2, delta)
        mesh.position.z = THREE.MathUtils.damp(mesh.position.z, _tmpVecA.z, 5.2, delta)

        mesh.rotation.x = THREE.MathUtils.lerp(sData.heroRot.x, sData.haloRot.x, haloBlend)
        mesh.rotation.y = THREE.MathUtils.lerp(sData.heroRot.y, sData.haloRot.y, haloBlend)
        mesh.rotation.z = THREE.MathUtils.lerp(sData.heroRot.z, sData.haloRot.z, haloBlend)

        mesh.scale.copy(_tmpVecB)
      }
    }

    if (dioramaGroupRef.current) {
      dioramaGroupRef.current.visible = w.diorama > 0.015
      dioramaGroupRef.current.position.x = scrollCoordinator.isMobile ? 0 : -2.2
      dioramaGroupRef.current.scale.setScalar(0.3 + w.diorama * 0.7)
    }

    if (plinthRef.current) {
      plinthRef.current.scale.set(w.diorama, 1, w.diorama)
    }

    const sumW = Math.max(0.0001, w.w1 + w.w2 + w.w3 + w.w4 + w.w5)
    const p1 = w.w1 / sumW
    const p2 = w.w2 / sumW
    const p3 = w.w3 / sumW
    const p4 = w.w4 / sumW
    const p5 = w.w5 / sumW

    const idleBreath = Math.sin(elapsed * 2.1) * 0.022
    const typingPulse = Math.sin(elapsed * 9.5) * 0.04 * p1

    if (charRootRef.current) {
      const targetHeightScale =
        p1 * 0.74 + p2 * 0.94 + p3 * 1.0 + p4 * 1.04 + p5 * 1.09
      const targetX = p1 * -0.44 + p3 * -0.14
      const targetY =
        p1 * -0.96 + (p2 + p3 + p4 + p5) * -0.76 + idleBreath * 0.65
      const targetZ = p1 * 0.14 + p3 * -0.12
      const targetRotY = p1 * 0.88 + p2 * 0.12 + p3 * 0.25 + p4 * 0.18

      const nextScale = THREE.MathUtils.damp(
        charRootRef.current.scale.x,
        targetHeightScale,
        5.5,
        delta,
      )
      charRootRef.current.scale.setScalar(nextScale)
      charRootRef.current.position.x = THREE.MathUtils.damp(
        charRootRef.current.position.x,
        targetX,
        5.5,
        delta,
      )
      charRootRef.current.position.y = THREE.MathUtils.damp(
        charRootRef.current.position.y,
        targetY,
        5.5,
        delta,
      )
      charRootRef.current.position.z = THREE.MathUtils.damp(
        charRootRef.current.position.z,
        targetZ,
        5.5,
        delta,
      )
      charRootRef.current.rotation.y = THREE.MathUtils.damp(
        charRootRef.current.rotation.y,
        targetRotY,
        5.0,
        delta,
      )
    }

    if (torsoRef.current) {
      const torsoLean = p1 * 0.24 + p3 * 0.08
      torsoRef.current.rotation.x = THREE.MathUtils.damp(
        torsoRef.current.rotation.x,
        torsoLean,
        5.5,
        delta,
      )
      torsoRef.current.position.y = 0.36 + idleBreath
    }

    if (headRef.current) {
      const headPitch = p1 * 0.16 + p2 * 0.14 + p3 * 0.04 + p4 * -0.06
      const headYaw =
        p2 * -0.08 + p3 * -0.2 + p4 * 0.24 + Math.sin(elapsed * 0.9) * 0.05
      headRef.current.rotation.x = THREE.MathUtils.damp(
        headRef.current.rotation.x,
        headPitch,
        5.0,
        delta,
      )
      headRef.current.rotation.y = THREE.MathUtils.damp(
        headRef.current.rotation.y,
        headYaw,
        5.0,
        delta,
      )
    }

    if (leftArmRef.current) {
      const lRotX =
        p1 * (-0.98 + typingPulse) +
        p2 * -0.78 +
        p3 * -0.52 +
        p4 * -0.18 +
        p5 * -0.26
      const lRotZ = p1 * -0.14 + p2 * -0.24 + p3 * 0.12 + p4 * 0.22 + p5 * 0.16
      leftArmRef.current.rotation.x = THREE.MathUtils.damp(
        leftArmRef.current.rotation.x,
        lRotX,
        5.5,
        delta,
      )
      leftArmRef.current.rotation.z = THREE.MathUtils.damp(
        leftArmRef.current.rotation.z,
        lRotZ,
        5.5,
        delta,
      )
    }

    if (rightArmRef.current) {
      const rRotX =
        p1 * (-0.98 - typingPulse) +
        p2 * -0.78 +
        p3 * -1.1 +
        p4 * -1.24 +
        p5 * -0.26
      const rRotZ = p1 * 0.14 + p2 * 0.24 + p3 * -0.34 + p4 * -0.68 + p5 * -0.16
      rightArmRef.current.rotation.x = THREE.MathUtils.damp(
        rightArmRef.current.rotation.x,
        rRotX,
        5.5,
        delta,
      )
      rightArmRef.current.rotation.z = THREE.MathUtils.damp(
        rightArmRef.current.rotation.z,
        rRotZ,
        5.5,
        delta,
      )
    }

    const legSitAngle = p1 * -1.32
    if (leftLegRef.current) {
      leftLegRef.current.rotation.x = THREE.MathUtils.damp(
        leftLegRef.current.rotation.x,
        legSitAngle,
        5.5,
        delta,
      )
    }
    if (rightLegRef.current) {
      rightLegRef.current.rotation.x = THREE.MathUtils.damp(
        rightLegRef.current.rotation.x,
        legSitAngle,
        5.5,
        delta,
      )
    }

    if (blazerGroupRef.current) {
      const targetBlazer = w.w5 > 0.35 ? 1 : 0.001
      const blazerScale = THREE.MathUtils.damp(
        blazerGroupRef.current.scale.x,
        targetBlazer,
        7.0,
        delta,
      )
      blazerGroupRef.current.scale.setScalar(blazerScale)
      blazerGroupRef.current.visible = blazerScale > 0.02
    }
    if (hoodieAccentRef.current) {
      const hoodieVis = Math.max(0.001, 1 - w.w5)
      hoodieAccentRef.current.scale.setScalar(hoodieVis)
      hoodieAccentRef.current.visible = hoodieVis > 0.02
    }

    if (tabletPropRef.current) {
      tabletPropRef.current.visible = w.w2 > 0.03
      tabletPropRef.current.scale.setScalar(w.w2)
    }

    if (ch1PropsRef.current) {
      ch1PropsRef.current.visible = w.w1 > 0.02
      ch1PropsRef.current.scale.setScalar(0.2 + w.w1 * 0.8)
      for (let k = 0; k < CH1_PARTICLE_COUNT; k++) {
        const pt = ch1ParticleRefs.current[k]
        if (!pt) continue
        const cycle = (elapsed * (0.35 + (k % 3) * 0.12) + k * 0.21) % 1
        pt.position.set(
          0.32 + (seeded(k, 31) - 0.5) * 0.42,
          -0.36 + cycle * 0.95,
          -0.02 + (seeded(k, 32) - 0.5) * 0.28,
        )
        const fade = Math.sin(cycle * Math.PI) * w.w1
        pt.scale.setScalar(Math.max(0.001, fade * 0.055))
      }
    }

    if (ch2PropsRef.current) {
      ch2PropsRef.current.visible = w.w2 > 0.02
      for (let i = 0; i < CH2_PILLAR_HEIGHTS.length; i++) {
        const pillar = ch2PillarRefs.current[i]
        if (!pillar) continue
        const h = CH2_PILLAR_HEIGHTS[i] * Math.max(0.001, w.w2)
        pillar.scale.set(1, h, 1)
        pillar.position.y = -1.58 + h * 0.5
      }
      if (ch2RibbonRef.current) {
        ch2RibbonRef.current.scale.setScalar(w.w2)
        ch2RibbonRef.current.rotation.y = elapsed * 0.55
        ch2RibbonRef.current.position.y = Math.sin(elapsed * 1.4) * 0.06
      }
    }

    if (ch3PropsRef.current) {
      ch3PropsRef.current.visible = w.w3 > 0.02
      ch3PropsRef.current.scale.setScalar(0.25 + w.w3 * 0.75)
      if (ch3SqlRef.current) {
        ch3SqlRef.current.position.y = 0.05 + Math.sin(elapsed * 1.7) * 0.07
        ch3SqlRef.current.rotation.y = elapsed * 0.35
      }
      for (let b = 0; b < CH3_KPI_HEIGHTS.length; b++) {
        const bar = ch3BarRefs.current[b]
        if (!bar) continue
        const bh = CH3_KPI_HEIGHTS[b] * Math.max(0.001, w.w3)
        bar.scale.set(0.11, bh, 0.11)
        bar.position.y = -0.58 + bh * 0.5
      }
    }

    if (ch4PropsRef.current) {
      ch4PropsRef.current.visible = w.w4 > 0.02
      ch4PropsRef.current.scale.setScalar(w.w4)
      ch4PropsRef.current.rotation.y = elapsed * 0.48
      ch4PropsRef.current.rotation.x = Math.sin(elapsed * 0.7) * 0.14
      for (let e = 0; e < 10; e++) {
        const pulse = ch4PulseRefs.current[e]
        if (!pulse) continue
        const [u, v] = CH4_GNN_EDGES[e]
        const prog = (elapsed * (0.55 + (e % 3) * 0.14) + e * 0.23) % 1
        _tmpVecA.set(CH4_GNN_NODES[u][0], CH4_GNN_NODES[u][1], CH4_GNN_NODES[u][2])
        _tmpVecB.set(CH4_GNN_NODES[v][0], CH4_GNN_NODES[v][1], CH4_GNN_NODES[v][2])
        pulse.position.lerpVectors(_tmpVecA, _tmpVecB, prog)
      }
    }

    if (ch5PropsRef.current) {
      ch5PropsRef.current.visible = w.w5 > 0.02
      ch5PropsRef.current.scale.setScalar(0.25 + w.w5 * 0.75)
    }
  })

  return (
    <group>
      <group ref={heroGroupRef}>
        {shardData.map((_, i) => (
          <mesh
            key={`shard-${i}`}
            ref={(el) => {
              shardRefs.current[i] = el
            }}
            geometry={assets.boxGeo}
            material={
              i % 3 === 0
                ? assets.glassMat
                : i % 3 === 1
                  ? assets.ceramicMat
                  : i % 6 === 2
                    ? assets.burntOrangeMat
                    : assets.amberGlowMat
            }
            castShadow
            receiveShadow
          >
            <lineSegments geometry={assets.boxEdgesGeo} material={assets.inkWireMat} scale={1.01} />
          </mesh>
        ))}
      </group>

      <group ref={dioramaGroupRef} visible={false}>
        <group ref={plinthRef} position={[0, -1.65, 0]}>
          <mesh geometry={assets.cylGeo} material={assets.ceramicMat} scale={[4.6, 0.14, 4.6]} receiveShadow />
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.075, 0]}>
            <torusGeometry args={[2.3, 0.022, 8, 64]} />
            <primitive object={assets.burntOrangeMat} attach="material" />
          </mesh>
        </group>

        <group ref={charRootRef} position={[0, -0.78, 0]}>
          <group ref={torsoRef} position={[0, 0.36, 0]}>
            <mesh geometry={assets.torsoCapsuleGeo} material={assets.ceramicMat} castShadow receiveShadow />

            <mesh
              ref={hoodieAccentRef}
              position={[0, 0.16, 0.02]}
              material={assets.burntOrangeMat}
              castShadow
            >
              <torusGeometry args={[0.19, 0.045, 10, 24]} />
            </mesh>

            <group ref={blazerGroupRef} visible={false}>
              <mesh
                geometry={assets.torsoCapsuleGeo}
                material={assets.darkSuitMat}
                scale={[1.13, 1.08, 1.13]}
                castShadow
              />
              <mesh position={[0, 0.14, 0.21]} rotation={[0.15, 0, 0]} material={assets.ceramicMat}>
                <boxGeometry args={[0.12, 0.24, 0.06]} />
              </mesh>
              <mesh position={[-0.085, 0.13, 0.23]} rotation={[0.12, 0, -0.26]} material={assets.charcoalMat}>
                <boxGeometry args={[0.065, 0.26, 0.04]} />
              </mesh>
              <mesh position={[0.085, 0.13, 0.23]} rotation={[0.12, 0, 0.26]} material={assets.charcoalMat}>
                <boxGeometry args={[0.065, 0.26, 0.04]} />
              </mesh>
              <mesh position={[0.12, 0.08, 0.25]} rotation={[0, 0, 0.18]} material={assets.burntOrangeMat}>
                <boxGeometry args={[0.06, 0.03, 0.02]} />
              </mesh>
            </group>

            <group ref={headRef} position={[0, 0.56, 0.02]}>
              <mesh geometry={assets.sphereGeo} material={assets.skinMat} scale={[0.56, 0.58, 0.54]} castShadow />
              <mesh
                geometry={assets.sphereGeo}
                material={assets.charcoalMat}
                position={[0, 0.11, -0.03]}
                scale={[0.58, 0.44, 0.56]}
                castShadow
              />
              <mesh
                geometry={assets.boxGeo}
                material={assets.charcoalMat}
                position={[0, 0.25, 0.05]}
                rotation={[-0.25, 0, 0.08]}
                scale={[0.36, 0.14, 0.34]}
              />
              <mesh geometry={assets.sphereGeo} material={assets.charcoalMat} position={[-0.09, 0.01, 0.255]} scale={[0.055, 0.07, 0.04]} />
              <mesh geometry={assets.sphereGeo} material={assets.charcoalMat} position={[0.09, 0.01, 0.255]} scale={[0.055, 0.07, 0.04]} />
            </group>

            <group ref={leftArmRef} position={[-0.31, 0.18, 0]}>
              <mesh geometry={assets.limbCapsuleGeo} material={assets.ceramicMat} position={[0, -0.18, 0]} castShadow />
              <mesh geometry={assets.sphereGeo} material={assets.skinMat} position={[0, -0.39, 0]} scale={0.14} />
            </group>

            <group ref={rightArmRef} position={[0.31, 0.18, 0]}>
              <mesh geometry={assets.limbCapsuleGeo} material={assets.ceramicMat} position={[0, -0.18, 0]} castShadow />
              <mesh geometry={assets.sphereGeo} material={assets.skinMat} position={[0, -0.39, 0]} scale={0.14} />
            </group>

            <group ref={tabletPropRef} position={[0, -0.05, 0.42]} rotation={[-0.55, 0, 0]} visible={false}>
              <mesh geometry={assets.boxGeo} material={assets.charcoalMat} scale={[0.42, 0.3, 0.03]} castShadow />
              <mesh geometry={assets.boxGeo} material={assets.screenGlowMat} position={[0, 0, 0.018]} scale={[0.36, 0.24, 0.01]} />
            </group>
          </group>

          <group ref={leftLegRef} position={[-0.12, -0.02, 0]}>
            <mesh geometry={assets.legCapsuleGeo} material={assets.charcoalMat} position={[0, -0.26, 0]} castShadow />
            <mesh geometry={assets.boxGeo} material={assets.ceramicMat} position={[0, -0.52, 0.05]} scale={[0.15, 0.09, 0.24]} castShadow />
          </group>

          <group ref={rightLegRef} position={[0.12, -0.02, 0]}>
            <mesh geometry={assets.legCapsuleGeo} material={assets.charcoalMat} position={[0, -0.26, 0]} castShadow />
            <mesh geometry={assets.boxGeo} material={assets.ceramicMat} position={[0, -0.52, 0.05]} scale={[0.15, 0.09, 0.24]} castShadow />
          </group>
        </group>

        <group ref={ch1PropsRef} visible={false}>
          <mesh geometry={assets.cylGeo} material={assets.ceramicMat} position={[-0.44, -1.24, 0.14]} scale={[0.5, 0.08, 0.5]} castShadow />
          <mesh geometry={assets.cylGeo} material={assets.bronzeEdgeMat} position={[-0.44, -1.44, 0.14]} scale={[0.08, 0.36, 0.08]} />

          <group position={[0.32, 0, -0.08]} rotation={[0, -0.68, 0]}>
            <mesh geometry={assets.boxGeo} material={assets.ceramicMat} position={[0, -0.82, 0]} scale={[1.24, 0.07, 0.72]} castShadow receiveShadow>
              <lineSegments geometry={assets.boxEdgesGeo} material={assets.inkWireMat} scale={1.01} />
            </mesh>
            <mesh geometry={assets.boxGeo} material={assets.bronzeEdgeMat} position={[-0.54, -1.22, 0]} scale={[0.07, 0.74, 0.58]} />
            <mesh geometry={assets.boxGeo} material={assets.bronzeEdgeMat} position={[0.54, -1.22, 0]} scale={[0.07, 0.74, 0.58]} />

            <group position={[0, -0.44, -0.14]}>
              <mesh geometry={assets.boxGeo} material={assets.ceramicMat} scale={[0.72, 0.56, 0.38]} castShadow>
                <lineSegments geometry={assets.boxEdgesGeo} material={assets.inkWireMat} scale={1.01} />
              </mesh>
              <mesh geometry={assets.boxGeo} material={assets.ceramicMat} position={[0, 0, -0.22]} scale={[0.48, 0.4, 0.2]} />
              <mesh geometry={assets.cylGeo} material={assets.bronzeEdgeMat} position={[0, -0.32, 0]} scale={[0.24, 0.1, 0.24]} />
              <mesh geometry={assets.boxGeo} material={assets.screenGlowMat} position={[0, 0.02, 0.195]} scale={[0.56, 0.4, 0.02]} />
            </group>

            <mesh geometry={assets.boxGeo} material={assets.charcoalMat} position={[0, -0.76, 0.18]} rotation={[-0.14, 0, 0]} scale={[0.52, 0.04, 0.2]} castShadow />
            <mesh geometry={assets.boxGeo} material={assets.ceramicMat} position={[0, -0.738, 0.18]} rotation={[-0.14, 0, 0]} scale={[0.44, 0.015, 0.14]} />
          </group>

          {Array.from({ length: CH1_PARTICLE_COUNT }).map((_, k) => (
            <mesh
              key={`ch1-pt-${k}`}
              ref={(el) => {
                ch1ParticleRefs.current[k] = el
              }}
              geometry={assets.sphereGeo}
              material={k % 2 === 0 ? assets.amberGlowMat : assets.ceramicMat}
              scale={0.03}
            />
          ))}
        </group>

        <group ref={ch2PropsRef} visible={false}>
          {CH2_PILLAR_HEIGHTS.map((_, idx) => {
            const angle = -2.45 + idx * 0.34
            const px = Math.cos(angle) * 1.32
            const pz = Math.sin(angle) * 1.15 - 0.15
            return (
              <mesh
                key={`ch2-pillar-${idx}`}
                ref={(el) => {
                  ch2PillarRefs.current[idx] = el
                }}
                position={[px, -1.58, pz]}
                geometry={assets.boxGeo}
                material={assets.ceramicMat}
                scale={[0.3, 1, 0.3]}
                castShadow
                receiveShadow
              >
                <lineSegments geometry={assets.boxEdgesGeo} material={assets.inkWireMat} scale={1.01} />
                <mesh position={[0, 0.51, 0]} geometry={assets.boxGeo} material={assets.burntOrangeMat} scale={[1.06, 0.05, 1.06]} />
              </mesh>
            )
          })}

          <group ref={ch2RibbonRef} position={[0, 0.15, 0]}>
            <mesh geometry={assets.pythonTubeGeoA} material={assets.burntOrangeMat} />
            <mesh geometry={assets.pythonTubeGeoB} material={assets.amberGlowMat} />
          </group>
        </group>

        <group ref={ch3PropsRef} visible={false}>
          <mesh geometry={assets.boxGeo} material={assets.glassMat} position={[-0.08, -0.62, 0.48]} scale={[2.0, 0.06, 0.56]} castShadow receiveShadow />
          <mesh geometry={assets.cylGeo} material={assets.bronzeEdgeMat} position={[-0.96, -1.1, 0.48]} scale={[0.05, 0.94, 0.05]} />
          <mesh geometry={assets.cylGeo} material={assets.bronzeEdgeMat} position={[0.8, -1.1, 0.48]} scale={[0.05, 0.94, 0.05]} />

          <group ref={ch3SqlRef} position={[-0.92, 0.02, 0.34]}>
            {[0, 0.2, 0.4].map((yOff, tier) => (
              <group key={`sql-tier-${tier}`} position={[0, yOff, 0]}>
                <mesh geometry={assets.cylGeo} material={assets.ceramicMat} scale={[0.32, 0.12, 0.32]} castShadow />
                <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
                  <torusGeometry args={[0.16, 0.013, 8, 28]} />
                  <primitive object={assets.burntOrangeMat} attach="material" />
                </mesh>
              </group>
            ))}
          </group>

          <group position={[0.88, 0, -0.02]}>
            {CH3_KPI_HEIGHTS.map((_, b) => (
              <mesh
                key={`kpi-bar-${b}`}
                ref={(el) => {
                  ch3BarRefs.current[b] = el
                }}
                position={[(b - 1.5) * 0.16, -0.58, 0]}
                geometry={assets.boxGeo}
                material={b % 2 === 0 ? assets.burntOrangeMat : assets.amberGlowMat}
                scale={[0.1, 1, 0.1]}
                castShadow
              />
            ))}
          </group>
        </group>

        <group ref={ch4PropsRef} position={[0.84, 0.42, 0.48]} visible={false}>
          {CH4_GNN_NODES.map(([nx, ny, nz, kind], idx) => (
            <mesh
              key={`ch4-node-${idx}`}
              position={[nx, ny, nz]}
              geometry={assets.sphereGeo}
              material={
                kind === 'orange'
                  ? assets.burntOrangeMat
                  : kind === 'amber'
                    ? assets.amberGlowMat
                    : assets.ceramicMat
              }
              scale={idx === 0 ? 0.18 : 0.11}
              castShadow
            />
          ))}
          {ch4EdgeTransforms.map((edge, idx) => (
            <mesh
              key={`ch4-edge-${idx}`}
              position={edge.mid}
              quaternion={edge.quat}
              scale={[0.022, edge.len, 0.022]}
              geometry={assets.cylGeo}
              material={assets.gnnEdgeMat}
            />
          ))}
          {Array.from({ length: 10 }).map((_, p) => (
            <mesh
              key={`ch4-pulse-${p}`}
              ref={(el) => {
                ch4PulseRefs.current[p] = el
              }}
              geometry={assets.sphereGeo}
              material={assets.ceramicMat}
              scale={0.048}
            />
          ))}
        </group>

        <group ref={ch5PropsRef} visible={false}>
          <group position={[-1.22, -1.55, -0.22]}>
            <mesh geometry={assets.boxGeo} material={assets.charcoalMat} position={[0, 0.06, 0]} scale={[0.92, 0.12, 0.85]} receiveShadow />
            {[
              { x: -0.28, h: 0.9, z: 0.08 },
              { x: 0.0, h: 1.35, z: -0.08 },
              { x: 0.28, h: 1.78, z: 0.06 },
            ].map((p, idx) => (
              <mesh
                key={`ch5-biz-${idx}`}
                position={[p.x, 0.12 + p.h * 0.5, p.z]}
                geometry={assets.boxGeo}
                material={assets.ceramicMat}
                scale={[0.24, p.h, 0.24]}
                castShadow
              >
                <lineSegments geometry={assets.boxEdgesGeo} material={assets.inkWireMat} scale={1.01} />
                <mesh position={[0, 0.51, 0]} geometry={assets.boxGeo} material={assets.burntOrangeMat} scale={[1.08, 0.06, 1.08]} />
              </mesh>
            ))}
          </group>

          <group>
            {CH5_AI_NODES.map(([x, y, z], idx) => (
              <mesh
                key={`ch5-ai-node-${idx}`}
                position={[x, y, z]}
                geometry={assets.sphereGeo}
                material={idx % 2 === 0 ? assets.burntOrangeMat : assets.amberGlowMat}
                scale={idx === 0 ? 0.22 : 0.14}
                castShadow
              />
            ))}
            {ch5EdgeTransforms.map((edge, idx) => (
              <mesh
                key={`ch5-ai-edge-${idx}`}
                position={edge.mid}
                quaternion={edge.quat}
                scale={[0.025, edge.len, 0.025]}
                geometry={assets.cylGeo}
                material={assets.gnnEdgeMat}
              />
            ))}
          </group>

          <mesh geometry={assets.bridgeArchGeo} material={assets.glassMat} castShadow />
          <mesh geometry={assets.bridgeArchGeo} material={assets.ceramicMat} scale={[0.98, 0.98, 0.98]} position={[0, -0.06, -0.08]} />
        </group>
      </group>
    </group>
  )
}
