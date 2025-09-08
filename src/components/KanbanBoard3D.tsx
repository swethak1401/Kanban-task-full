'use client'

import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Box, Plane } from '@react-three/drei'
import * as THREE from 'three'
import { useTaskStore } from '@/store/taskStore'
import TaskCard3D from './TaskCard3D'
import ColumnHeader3D from './ColumnHeader3D'

export default function KanbanBoard3D() {
  const { board, isLoading } = useTaskStore()
  const boardRef = useRef<THREE.Group>(null)
  const [hoveredColumn, setHoveredColumn] = useState<string | null>(null)

  useFrame((state) => {
    if (boardRef.current) {
      // Gentle floating animation for the entire board
      boardRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1
      boardRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.02
    }
  })

  if (isLoading) {
    return null
  }

  return (
    <group ref={boardRef} position={[0, 0, 0]}>
      {/* Board Base Platform */}
      <Plane
        args={[25, 15]}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -3, 0]}
      >
        <meshStandardMaterial
          color="#0a0a0f"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </Plane>

      {/* Grid Lines */}
      <primitive
        object={new THREE.GridHelper(25, 25, '#06b6d4', '#06b6d4')}
        position={[0, -2.9, 0]}
      />

      {/* Board Title */}
      <Text
        position={[0, 6, 0]}
        fontSize={1.2}
        color="#06b6d4"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/orbitron/v29/yMJMMIlzdpvBhQQL_SC3X9yhF25-T1nyGy6xpmI2YjU.woff2"
      >
        {board.title.toUpperCase()}
      </Text>

      {/* Columns */}
      {board.columns.map((column, columnIndex) => (
        <group key={column.id} position={[column.position.x, column.position.y, column.position.z]}>
          {/* Column Background */}
          <Box
            args={[6, 8, 0.5]}
            position={[0, 2, -1]}
            onPointerEnter={() => setHoveredColumn(column.id)}
            onPointerLeave={() => setHoveredColumn(null)}
          >
            <meshStandardMaterial
              color={column.color}
              transparent
              opacity={hoveredColumn === column.id ? 0.15 : 0.08}
              emissive={column.color}
              emissiveIntensity={hoveredColumn === column.id ? 0.1 : 0.05}
            />
          </Box>

          {/* Column Header */}
          <ColumnHeader3D
            column={column}
            isHovered={hoveredColumn === column.id}
          />

          {/* Tasks in Column */}
          {column.tasks.map((task, taskIndex) => {
            const taskY = 4 - (taskIndex * 1.8) // Stack tasks vertically
            const taskZ = taskIndex * 0.1 // Slight depth variation
            
            return (
              <TaskCard3D
                key={task.id}
                task={task}
                position={[0, taskY, taskZ]}
                columnColor={column.color}
              />
            )
          })}

          {/* Drop Zone Indicator */}
          {hoveredColumn === column.id && (
            <Box
              args={[5.5, 0.1, 0.1]}
              position={[0, 4 - (column.tasks.length * 1.8) - 0.5, 0.2]}
            >
              <meshStandardMaterial
                color="#06b6d4"
                emissive="#06b6d4"
                emissiveIntensity={0.5}
                transparent
                opacity={0.6}
              />
            </Box>
          )}

          {/* Column Connection Lines */}
          {columnIndex < board.columns.length - 1 && (
            <Box
              args={[2, 0.05, 0.05]}
              position={[4, 2, 0]}
            >
              <meshStandardMaterial
                color="#06b6d4"
                emissive="#06b6d4"
                emissiveIntensity={0.2}
                transparent
                opacity={0.4}
              />
            </Box>
          )}
        </group>
      ))}

      {/* Floating Particles */}
      {Array.from({ length: 50 }).map((_, i) => (
        <FloatingParticle key={i} index={i} />
      ))}
    </group>
  )
}

function FloatingParticle({ index }: { index: number }) {
  const particleRef = useRef<THREE.Mesh>(null)
  const initialPosition = [
    (Math.random() - 0.5) * 30,
    Math.random() * 10 - 2,
    (Math.random() - 0.5) * 20
  ]

  useFrame((state) => {
    if (particleRef.current) {
      const time = state.clock.getElapsedTime()
      particleRef.current.position.x = initialPosition[0] + Math.sin(time * 0.3 + index) * 2
      particleRef.current.position.y = initialPosition[1] + Math.cos(time * 0.2 + index) * 1
      particleRef.current.position.z = initialPosition[2] + Math.sin(time * 0.4 + index) * 1
      
      // Gentle rotation
      particleRef.current.rotation.x = time * 0.5 + index
      particleRef.current.rotation.y = time * 0.3 + index
    }
  })

  return (
    <Box
      ref={particleRef}
      args={[0.02, 0.02, 0.02]}
      position={initialPosition as [number, number, number]}
    >
      <meshStandardMaterial
        color="#06b6d4"
        emissive="#06b6d4"
        emissiveIntensity={0.5}
        transparent
        opacity={0.6}
      />
    </Box>
  )
}
