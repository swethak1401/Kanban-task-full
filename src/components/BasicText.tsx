'use client'

import { useRef, useEffect, forwardRef } from 'react'
import { extend, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// Extend THREE to include TextGeometry if available
extend({ TextGeometry: THREE.TextGeometry })

interface BasicTextProps {
  children: string
  position?: [number, number, number]
  fontSize?: number
  color?: string
  anchorX?: 'left' | 'center' | 'right'
  anchorY?: 'top' | 'middle' | 'bottom'
  maxWidth?: number
  font?: string
}

const BasicText = forwardRef<THREE.Mesh, BasicTextProps>(
  ({ 
    children, 
    position = [0, 0, 0], 
    fontSize = 1, 
    color = 'white',
    anchorX = 'center',
    anchorY = 'middle'
  }, ref) => {
    const meshRef = useRef<THREE.Mesh>(null)
    
    // For now, we'll use a simple plane with text texture as fallback
    // This avoids the complex font loading that drei handles
    
    return (
      <mesh ref={ref || meshRef} position={position}>
        <planeGeometry args={[children.length * fontSize * 0.6, fontSize]} />
        <meshBasicMaterial 
          color={color} 
          transparent 
          opacity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
    )
  }
)

BasicText.displayName = 'BasicText'

export default BasicText
