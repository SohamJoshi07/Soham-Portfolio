import { ContactShadows } from '@react-three/drei'

export function StudioEnvironment() {
  return (
    <>
      {/* Transparent canvas lets DesktopPortfolio's #EFF6FF + architectural dot-grid show cleanly */}
      <ambientLight intensity={1.16} color="#FFFFFF" />
      <directionalLight position={[6, 10, 7]} intensity={1.34} color="#FFFFFF" />
      <directionalLight position={[-7, 4, -5]} intensity={0.82} color="#C7D2FE" />

      {/* Static baked contact shadow anchored under the left-stage diorama (x = -2.2) */}
      <ContactShadows
        position={[-2.2, -2.55, 0]}
        opacity={0.18}
        scale={14}
        blur={2.2}
        far={6.5}
        frames={1}
        resolution={256}
        color="#09090B"
      />
    </>
  )
}
