export function Window() {
  return (
    <group position={[0, 1.5, -2]}>
      {/* Window frame */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[4, 5, 0.2]} />
        <meshStandardMaterial color="#8b6f47" />
      </mesh>

      {/* Glass pane */}
      <mesh position={[0, 0, 0.11]}>
        <planeGeometry args={[3.6, 4.6]} />
        <meshPhysicalMaterial
          color="#e6f7ff"
          transparent
          opacity={0.3}
          transmission={0.9}
          roughness={0.1}
          metalness={0.1}
        />
      </mesh>

      {/* Cross bars */}
      <mesh position={[0, 0, 0.15]}>
        <boxGeometry args={[0.1, 4.8, 0.05]} />
        <meshStandardMaterial color="#8b6f47" />
      </mesh>
      <mesh position={[0, 0, 0.15]}>
        <boxGeometry args={[3.8, 0.1, 0.05]} />
        <meshStandardMaterial color="#8b6f47" />
      </mesh>
    </group>
  )
}
