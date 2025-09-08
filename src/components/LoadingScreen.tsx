'use client'

import { useRef } from 'react'
import { Text, Sphere } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function LoadingScreen() {
  const sphereRef = useRef<THREE.Mesh>(null)
  const textRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x = state.clock.getElapsedTime() * 0.5
      sphereRef.current.rotation.y = state.clock.getElapsedTime() * 0.3
    }
    if (textRef.current) {
      textRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 2) * 0.1
    }
  })

  return (
    <group>
      <Sphere ref={sphereRef} args={[1, 32, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial 
          color="#06b6d4" 
          emissive="#06b6d4"
          emissiveIntensity={0.2}
          transparent
          opacity={0.6}
          wireframe
        />
      </Sphere>
      
      <Text
        ref={textRef}
        position={[0, -2, 0]}
        fontSize={0.5}
        color="#06b6d4"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/orbitron/v29/yMJMMIlzdpvBhQQL_SC3X9yhF25-T1nyGy6xpmI2YjU.woff2"
      >
        INITIALIZING SPACE STATION...
      </Text>
    </group>
  )
}
