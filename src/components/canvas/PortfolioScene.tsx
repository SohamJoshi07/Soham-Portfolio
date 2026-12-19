import { Canvas } from '@react-three/fiber'
import { ScrollControls } from '@react-three/drei'
import * as THREE from 'three'
import { CameraRig, ScrollBridge } from './CameraRig'
import { MorphingCenterpiece } from './MorphingCenterpiece'
import { StudioEnvironment } from './StudioEnvironment'

export function PortfolioScene() {
  return (
    <div className="fixed inset-0 z-0 h-full w-full">
      <Canvas
        shadows={false}
        dpr={[1, 1.5]}
        camera={{ position: [-0.3, 0.5, 8.2], fov: 42, near: 0.1, far: 100 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
          stencil: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <StudioEnvironment />
        <ScrollControls pages={7} damping={0.15} distance={1}>
          <ScrollBridge />
          <CameraRig />
          <MorphingCenterpiece />
        </ScrollControls>
      </Canvas>
    </div>
  )
}
