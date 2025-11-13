import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function Child() {
  const groupRef = useRef<THREE.Group>(null)
  const rightArmRef = useRef<THREE.Group>(null)
  const leftEyeRef = useRef<THREE.Mesh>(null)
  const rightEyeRef = useRef<THREE.Mesh>(null)
  const tearRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const time = state.clock.getElapsedTime()

    // Wave animation
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z = Math.sin(time * 3) * 0.4 - 0.5
    }

    // Slight body sway
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(time * 0.5) * 0.05
    }

    // Glistening tear effect
    if (tearRef.current && tearRef.current.material) {
      const material = tearRef.current.material as THREE.MeshPhysicalMaterial
      material.opacity = 0.7 + Math.sin(time * 4) * 0.3
      tearRef.current.position.y = -0.12 - Math.abs(Math.sin(time * 2)) * 0.03
    }
  })

  return (
    <group ref={groupRef} position={[-1.5, 0, 0]}>
      {/* Head */}
      <mesh position={[0, 1.8, 0]} castShadow>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#d4a574" roughness={0.7} />
      </mesh>

      {/* Messy hair */}
      <group position={[0, 2.1, 0]}>
        {[...Array(12)].map((_, i) => {
          const angle = (i / 12) * Math.PI * 2
          const radius = 0.4
          const x = Math.cos(angle) * radius
          const z = Math.sin(angle) * radius
          const rotation = Math.random() * 0.5
          return (
            <mesh
              key={i}
              position={[x, Math.random() * 0.2, z]}
              rotation={[rotation, angle, rotation]}
              castShadow
            >
              <cylinderGeometry args={[0.08, 0.05, 0.4, 8]} />
              <meshStandardMaterial color="#2c1810" roughness={0.9} />
            </mesh>
          )
        })}
      </group>

      {/* Eyes */}
      <mesh ref={leftEyeRef} position={[-0.15, 1.85, 0.35]} castShadow>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#3d2817" />
      </mesh>
      <mesh ref={rightEyeRef} position={[0.15, 1.85, 0.35]} castShadow>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#3d2817" />
      </mesh>

      {/* Eye highlights */}
      <mesh position={[-0.13, 1.88, 0.42]}>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0.17, 1.88, 0.42]}>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Tear */}
      <mesh ref={tearRef} position={[0.18, 1.75, 0.42]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshPhysicalMaterial
          color="#a8d8ea"
          transparent
          opacity={0.7}
          transmission={0.8}
          roughness={0}
          metalness={0.1}
        />
      </mesh>

      {/* Nose */}
      <mesh position={[0, 1.72, 0.48]} castShadow>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#c89b6d" />
      </mesh>

      {/* Mouth (slight sad smile) */}
      <mesh position={[0, 1.58, 0.42]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.12, 0.02, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#8b5a3c" />
      </mesh>

      {/* Body */}
      <mesh position={[0, 1.0, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.4, 0.8, 32]} />
        <meshStandardMaterial color="#6b9bd1" />
      </mesh>

      {/* Left Arm */}
      <group position={[-0.45, 1.2, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.6, 16]} />
          <meshStandardMaterial color="#d4a574" />
        </mesh>
      </group>

      {/* Right Arm (waving) */}
      <group ref={rightArmRef} position={[0.45, 1.2, 0]}>
        <mesh rotation={[0, 0, -0.5]} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.6, 16]} />
          <meshStandardMaterial color="#d4a574" />
        </mesh>
        {/* Hand */}
        <mesh position={[0.25, -0.25, 0]} castShadow>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#d4a574" />
        </mesh>
      </group>

      {/* Legs */}
      <mesh position={[-0.15, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.1, 0.7, 16]} />
        <meshStandardMaterial color="#4a5f3f" />
      </mesh>
      <mesh position={[0.15, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.1, 0.7, 16]} />
        <meshStandardMaterial color="#4a5f3f" />
      </mesh>
    </group>
  )
}
