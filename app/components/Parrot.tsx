import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function Parrot() {
  const groupRef = useRef<THREE.Group>(null)
  const leftWingRef = useRef<THREE.Group>(null)
  const rightWingRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    const time = state.clock.getElapsedTime()

    // Flight path - flying away
    if (groupRef.current) {
      groupRef.current.position.x = 1.5 + Math.sin(time * 0.5) * 0.3
      groupRef.current.position.y = 2.5 + Math.sin(time * 2) * 0.15
      groupRef.current.position.z = -1 - time * 0.3
      groupRef.current.rotation.y = Math.sin(time * 0.8) * 0.2 + Math.PI / 6
      groupRef.current.rotation.x = Math.sin(time * 1.5) * 0.1 - 0.1
    }

    // Wing flapping with motion blur effect
    const flapSpeed = 8
    const flapAngle = Math.sin(time * flapSpeed) * 1.2

    if (leftWingRef.current) {
      leftWingRef.current.rotation.z = flapAngle
    }
    if (rightWingRef.current) {
      rightWingRef.current.rotation.z = -flapAngle
    }
  })

  return (
    <group ref={groupRef} position={[1.5, 2.5, -1]}>
      {/* Body */}
      <mesh castShadow>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshStandardMaterial color="#2ecc71" roughness={0.5} metalness={0.2} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 0.25, 0.15]} castShadow>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#27ae60" roughness={0.5} />
      </mesh>

      {/* Beak */}
      <mesh position={[0, 0.25, 0.28]} castShadow>
        <coneGeometry args={[0.06, 0.15, 16]} />
        <meshStandardMaterial
          color="#e74c3c"
          roughness={0.3}
          metalness={0.6}
          emissive="#e74c3c"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.08, 0.3, 0.22]} castShadow>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0.08, 0.3, 0.22]} castShadow>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[-0.08, 0.3, 0.25]}>
        <sphereGeometry args={[0.02, 16, 16]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh position={[0.08, 0.3, 0.25]}>
        <sphereGeometry args={[0.02, 16, 16]} />
        <meshStandardMaterial color="#000000" />
      </mesh>

      {/* Tail */}
      <group position={[0, -0.05, -0.3]} rotation={[-0.5, 0, 0]}>
        {[...Array(5)].map((_, i) => (
          <mesh key={i} position={[(i - 2) * 0.08, 0, 0]} castShadow>
            <boxGeometry args={[0.06, 0.35, 0.02]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#3498db" : "#e74c3c"}
              roughness={0.5}
            />
          </mesh>
        ))}
      </group>

      {/* Left Wing with motion blur */}
      <group ref={leftWingRef} position={[-0.25, 0.05, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.5, 0.15, 0.05]} />
          <meshStandardMaterial
            color="#2ecc71"
            roughness={0.5}
            transparent
            opacity={0.85}
          />
        </mesh>
        {/* Wing tips */}
        <mesh position={[-0.3, 0, 0]}>
          <boxGeometry args={[0.15, 0.12, 0.03]} />
          <meshStandardMaterial
            color="#27ae60"
            transparent
            opacity={0.6}
          />
        </mesh>
      </group>

      {/* Right Wing with motion blur */}
      <group ref={rightWingRef} position={[0.25, 0.05, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.5, 0.15, 0.05]} />
          <meshStandardMaterial
            color="#2ecc71"
            roughness={0.5}
            transparent
            opacity={0.85}
          />
        </mesh>
        {/* Wing tips */}
        <mesh position={[0.3, 0, 0]}>
          <boxGeometry args={[0.15, 0.12, 0.03]} />
          <meshStandardMaterial
            color="#27ae60"
            transparent
            opacity={0.6}
          />
        </mesh>
      </group>

      {/* Emotional glow */}
      <pointLight
        position={[0, 0, 0]}
        intensity={0.8}
        distance={2}
        color="#ffd700"
      />
    </group>
  )
}
