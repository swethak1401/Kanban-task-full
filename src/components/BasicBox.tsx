'use client'

import { forwardRef } from 'react'
import * as THREE from 'three'

interface BasicBoxProps {
  args: [number, number, number]
  position?: [number, number, number]
  children?: React.ReactNode
  onClick?: (event: any) => void
  onPointerEnter?: (event: any) => void
  onPointerLeave?: (event: any) => void
  onPointerDown?: (event: any) => void
  onPointerUp?: (event: any) => void
}

const BasicBox = forwardRef<THREE.Mesh, BasicBoxProps>(
  ({ args, position = [0, 0, 0], children, ...props }, ref) => {
    return (
      <mesh ref={ref} position={position} {...props}>
        <boxGeometry args={args} />
        {children}
      </mesh>
    )
  }
)

BasicBox.displayName = 'BasicBox'

export default BasicBox
