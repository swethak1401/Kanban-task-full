'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Box } from '@react-three/drei'
import * as THREE from 'three'
import { Column } from '@/types/task'

interface ColumnHeader3DProps {
  column: Column
  isHovered: boolean
}

export default function ColumnHeader3D({ column, isHovered }: ColumnHeader3DProps) {
  const headerRef = useRef<THREE.Group>(null)
  const glowRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (headerRef.current) {
      // Gentle hover animation
      const targetY = isHovered ? 0.1 : 0
      headerRef.current.position.y = THREE.MathUtils.lerp(
        headerRef.current.position.y,
        targetY,
        0.1
      )
    }

    if (glowRef.current) {
      // Pulsing glow effect
      const glowIntensity = 0.3 + Math.sin(state.clock.getElapsedTime() * 2) * 0.2
      // @ts-ignore
      glowRef.current.material.emissiveIntensity = glowIntensity
    }
  })

  const taskCount = column.tasks.length

  return (
    <group ref={headerRef} position={[0, 5.5, 0]}>
      {/* Header Background */}
      <Box args={[5.5, 1, 0.3]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color={column.color}
          transparent
          opacity={0.2}
          emissive={column.color}
          emissiveIntensity={0.1}
        />
      </Box>

      {/* Glow Effect */}
      <Box
        ref={glowRef}
        args={[5.8, 1.2, 0.1]}
        position={[0, 0, -0.1]}
      >
        <meshStandardMaterial
          color={column.color}
          transparent
          opacity={0.1}
          emissive={column.color}
          emissiveIntensity={0.3}
        />
      </Box>

      {/* Column Title */}
      <Text
        position={[0, 0.2, 0.2]}
        fontSize={0.4}
        color="white"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/orbitron/v29/yMJMMIlzdpvBhQQL_SC3X9yhF25-T1nyGy6xpmI2YjU.woff2"
      >
        {column.title.toUpperCase()}
      </Text>

      {/* Task Count */}
      <Text
        position={[0, -0.25, 0.2]}
        fontSize={0.25}
        color={column.color}
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/orbitron/v29/yMJMMIlzdpvBhQQL_SC3X9yhF25-T1nyGy6xpmI2YjU.woff2"
      >
        {taskCount} {taskCount === 1 ? 'TASK' : 'TASKS'}
      </Text>

      {/* Decorative Elements */}
      <Box args={[0.1, 0.1, 0.1]} position={[-2.5, 0, 0.2]}>
        <meshStandardMaterial
          color={column.color}
          emissive={column.color}
          emissiveIntensity={0.8}
        />
      </Box>
      <Box args={[0.1, 0.1, 0.1]} position={[2.5, 0, 0.2]}>
        <meshStandardMaterial
          color={column.color}
          emissive={column.color}
          emissiveIntensity={0.8}
        />
      </Box>

      {/* Status Indicator */}
      <Box args={[0.2, 0.2, 0.05]} position={[2.2, 0.3, 0.2]}>
        <meshStandardMaterial
          color={getStatusColor(column.status)}
          emissive={getStatusColor(column.status)}
          emissiveIntensity={0.6}
        />
      </Box>
    </group>
  )
}

function getStatusColor(status: string): string {
  switch (status) {
    case 'todo':
      return '#ef4444'
    case 'inprogress':
      return '#f59e0b'
    case 'done':
      return '#10b981'
    default:
      return '#06b6d4'
  }
}
