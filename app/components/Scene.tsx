'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { Child } from './Child'
import { Parrot } from './Parrot'
import { Window } from './Window'
import { Sky } from './Sky'
import { Lighting } from './Lighting'

export default function Scene() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#fef3e8' }}>
      <Canvas shadows dpr={[1, 2]} style={{ aspectRatio: '9/16', margin: '0 auto', maxHeight: '100vh', maxWidth: '56.25vh' }}>
        <PerspectiveCamera makeDefault position={[0, 1.5, 8]} fov={45} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 2}
        />

        <Lighting />
        <Sky />
        <Window />
        <Child />
        <Parrot />
      </Canvas>
    </div>
  )
}
