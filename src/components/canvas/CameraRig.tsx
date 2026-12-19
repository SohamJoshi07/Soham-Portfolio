import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import * as THREE from 'three'
import { scrollCoordinator } from '../../store/scrollState'

const DESKTOP_CAM_POINTS = [
  new THREE.Vector3(0.0, 0.45, 8.4),
  new THREE.Vector3(0.45, 0.85, 7.6),
  new THREE.Vector3(-0.35, 0.95, 7.4),
  new THREE.Vector3(0.35, 1.1, 7.3),
  new THREE.Vector3(-0.3, 0.95, 7.5),
  new THREE.Vector3(0.2, 1.05, 8.0),
  new THREE.Vector3(0.0, 0.7, 9.6),
]

const DESKTOP_LOOKAT_POINTS = [
  new THREE.Vector3(0.0, 0.0, 0.0),
  new THREE.Vector3(-0.15, -0.35, 0.0),
  new THREE.Vector3(-0.2, -0.25, 0.0),
  new THREE.Vector3(-0.15, -0.2, 0.0),
  new THREE.Vector3(-0.2, -0.15, 0.0),
  new THREE.Vector3(-0.15, -0.2, 0.0),
  new THREE.Vector3(0.0, 0.0, 0.0),
]

const MOBILE_CAM_POINTS = [
  new THREE.Vector3(0.0, 0.25, 9.8),
  new THREE.Vector3(3.2, 1.05, 8.2),
  new THREE.Vector3(-2.1, 1.3, 8.8),
  new THREE.Vector3(2.4, 1.5, 8.5),
  new THREE.Vector3(-2.2, 1.15, 8.6),
  new THREE.Vector3(1.0, 1.95, 11.6),
  new THREE.Vector3(0.0, 1.0, 11.4),
]

const MOBILE_LOOKAT_POINTS = [
  new THREE.Vector3(0.0, -0.72, 0.0),
  new THREE.Vector3(0.0, -1.45, 0.0),
  new THREE.Vector3(0.0, -1.42, 0.0),
  new THREE.Vector3(0.0, -1.38, 0.0),
  new THREE.Vector3(0.0, -1.35, 0.0),
  new THREE.Vector3(0.0, -2.08, 0.0),
  new THREE.Vector3(0.0, 0.0, 0.0),
]

const _camPos = new THREE.Vector3()
const _lookTarget = new THREE.Vector3()
const _smoothedCam = new THREE.Vector3(0, 0.5, 8.2)
const _smoothedLook = new THREE.Vector3(-1.55, 0, 0)

export function ScrollBridge() {
  const scroll = useScroll()
  const { size } = useThree()
  const smoothedOffsetRef = useRef(0)
  const lastChapterRef = useRef(0)

  useEffect(() => {
    scrollCoordinator.scrollEl = scroll.el
    return () => {
      if (scrollCoordinator.scrollEl === scroll.el) {
        scrollCoordinator.scrollEl = null
      }
    }
  }, [scroll.el])

  useEffect(() => {
    scrollCoordinator.isMobile = size.width < 768
  }, [size.width])

  useFrame((_, delta) => {
    const el = scroll.el
    let targetOffset = scroll.offset
    if (el) {
      const maxScroll = el.scrollHeight - el.clientHeight
      if (maxScroll > 0) {
        targetOffset = el.scrollTop / maxScroll
      }
    }
    smoothedOffsetRef.current = THREE.MathUtils.damp(
      smoothedOffsetRef.current,
      targetOffset,
      6.67,
      delta,
    )
    const newChapter = Math.max(0, Math.min(6, Math.round(smoothedOffsetRef.current * 6)))
    if (newChapter !== lastChapterRef.current) {
      lastChapterRef.current = newChapter
    }
    scrollCoordinator.updateFromFrame(smoothedOffsetRef.current)
  })

  return null
}

export function CameraRig() {
  const { camera, size } = useThree()
  const parallaxRef = useRef({ x: 0, y: 0 })

  const curves = useMemo(() => {
    return {
      desktopCam: new THREE.CatmullRomCurve3(DESKTOP_CAM_POINTS, false, 'catmullrom', 0.55),
      desktopLook: new THREE.CatmullRomCurve3(DESKTOP_LOOKAT_POINTS, false, 'catmullrom', 0.55),
      mobileCam: new THREE.CatmullRomCurve3(MOBILE_CAM_POINTS, false, 'catmullrom', 0.55),
      mobileLook: new THREE.CatmullRomCurve3(MOBILE_LOOKAT_POINTS, false, 'catmullrom', 0.55),
    }
  }, [])

  useFrame((state, delta) => {
    const isMobile = size.width < 768
    const t = THREE.MathUtils.clamp(scrollCoordinator.offset, 0, 1)

    const camCurve = isMobile ? curves.mobileCam : curves.desktopCam
    const lookCurve = isMobile ? curves.mobileLook : curves.desktopLook

    camCurve.getPointAt(t, _camPos)
    lookCurve.getPointAt(t, _lookTarget)

    const parallaxStrength = isMobile ? 0.12 : 0.36
    parallaxRef.current.x = THREE.MathUtils.damp(
      parallaxRef.current.x,
      state.pointer.x * parallaxStrength,
      4.5,
      delta,
    )
    parallaxRef.current.y = THREE.MathUtils.damp(
      parallaxRef.current.y,
      state.pointer.y * (parallaxStrength * 0.65),
      4.5,
      delta,
    )

    _camPos.x += parallaxRef.current.x
    _camPos.y += parallaxRef.current.y
    _lookTarget.x += parallaxRef.current.x * 0.25
    _lookTarget.y += parallaxRef.current.y * 0.2

    _smoothedCam.x = THREE.MathUtils.damp(_smoothedCam.x, _camPos.x, 6.0, delta)
    _smoothedCam.y = THREE.MathUtils.damp(_smoothedCam.y, _camPos.y, 6.0, delta)
    _smoothedCam.z = THREE.MathUtils.damp(_smoothedCam.z, _camPos.z, 6.0, delta)

    _smoothedLook.x = THREE.MathUtils.damp(_smoothedLook.x, _lookTarget.x, 6.5, delta)
    _smoothedLook.y = THREE.MathUtils.damp(_smoothedLook.y, _lookTarget.y, 6.5, delta)
    _smoothedLook.z = THREE.MathUtils.damp(_smoothedLook.z, _lookTarget.z, 6.5, delta)

    camera.position.copy(_smoothedCam)
    camera.lookAt(_smoothedLook)
  })

  return null
}
