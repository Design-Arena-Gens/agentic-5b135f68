import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function Sky() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current && meshRef.current.material) {
      const time = state.clock.getElapsedTime()
      const material = meshRef.current.material as THREE.MeshBasicMaterial
      material.opacity = 0.85 + Math.sin(time * 0.5) * 0.05
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, -15]}>
      <planeGeometry args={[50, 50]} />
      <meshBasicMaterial
        color="#ffd4a3"
        transparent
        opacity={0.85}
      >
        <primitive
          attach="map"
          object={createGradientTexture()}
        />
      </meshBasicMaterial>
    </mesh>
  )
}

function createGradientTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')!

  const gradient = ctx.createLinearGradient(0, 0, 0, 256)
  gradient.addColorStop(0, '#ffecda')
  gradient.addColorStop(0.5, '#ffd4a3')
  gradient.addColorStop(1, '#ffb88c')

  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 256, 256)

  const texture = new THREE.CanvasTexture(canvas)
  return texture
}
