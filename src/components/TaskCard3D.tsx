'use client'

import { useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Text, Box, Plane } from '@react-three/drei'
import * as THREE from 'three'
import { Task } from '@/types/task'
import { useTaskStore } from '@/store/taskStore'

interface TaskCard3DProps {
  task: Task
  position: [number, number, number]
  columnColor: string
}

export default function TaskCard3D({ task, position, columnColor }: TaskCard3DProps) {
  const { selectedTask, setSelectedTask, moveTask } = useTaskStore()
  const cardRef = useRef<THREE.Group>(null)
  const glowRef = useRef<THREE.Mesh>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const { camera, gl } = useThree()

  const isSelected = selectedTask?.id === task.id
  const customization = task.customization || { size: 1, opacity: 0.9, glowIntensity: 1 }

  useFrame((state) => {
    if (cardRef.current) {
      // Floating animation
      const floatOffset = Math.sin(state.clock.getElapsedTime() * 2 + position[0]) * 0.05
      cardRef.current.position.y = position[1] + floatOffset

      // Hover and selection scaling
      const targetScale = isSelected ? 1.1 : isHovered ? 1.05 : 1
      cardRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)

      // Rotation effects
      if (isSelected) {
        cardRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 3) * 0.1
      } else {
        cardRef.current.rotation.y = THREE.MathUtils.lerp(cardRef.current.rotation.y, 0, 0.1)
      }
    }

    if (glowRef.current) {
      // Dynamic glow intensity
      const baseIntensity = customization.glowIntensity * 0.3
      const pulseIntensity = Math.sin(state.clock.getElapsedTime() * 4) * 0.1
      // @ts-ignore
      glowRef.current.material.emissiveIntensity = baseIntensity + pulseIntensity + (isSelected ? 0.2 : 0)
    }
  })

  const handleClick = (event: any) => {
    event.stopPropagation()
    setSelectedTask(isSelected ? null : task)
  }

  const handlePointerDown = (event: any) => {
    event.stopPropagation()
    setIsDragging(true)
    gl.domElement.style.cursor = 'grabbing'
  }

  const handlePointerUp = (event: any) => {
    event.stopPropagation()
    setIsDragging(false)
    gl.domElement.style.cursor = 'auto'
  }

  const getPriorityColor = (priority: string): string => {
    switch (priority) {
      case 'high':
        return '#ef4444'
      case 'medium':
        return '#f59e0b'
      case 'low':
        return '#10b981'
      default:
        return '#06b6d4'
    }
  }

  const cardColor = task.color || columnColor

  return (
    <group
      ref={cardRef}
      position={position}
      onClick={handleClick}
      onPointerEnter={() => {
        setIsHovered(true)
        gl.domElement.style.cursor = 'pointer'
      }}
      onPointerLeave={() => {
        setIsHovered(false)
        if (!isDragging) {
          gl.domElement.style.cursor = 'auto'
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {/* Card Background */}
      <Box args={[4.5 * customization.size, 1.4 * customization.size, 0.2]}>
        <meshStandardMaterial
          color={cardColor}
          transparent
          opacity={customization.opacity * 0.8}
          emissive={cardColor}
          emissiveIntensity={0.1}
        />
      </Box>

      {/* Glow Effect */}
      <Box
        ref={glowRef}
        args={[4.8 * customization.size, 1.6 * customization.size, 0.1]}
        position={[0, 0, -0.05]}
      >
        <meshStandardMaterial
          color={cardColor}
          transparent
          opacity={customization.opacity * 0.3}
          emissive={cardColor}
          emissiveIntensity={customization.glowIntensity * 0.3}
        />
      </Box>

      {/* Selection Indicator */}
      {isSelected && (
        <Box args={[5 * customization.size, 1.8 * customization.size, 0.05]} position={[0, 0, -0.1]}>
          <meshStandardMaterial
            color="#06b6d4"
            transparent
            opacity={0.2}
            emissive="#06b6d4"
            emissiveIntensity={0.5}
          />
        </Box>
      )}

      {/* Task Title */}
      <Text
        position={[0, 0.3, 0.15]}
        fontSize={0.25 * customization.size}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={4}
        font="https://fonts.gstatic.com/s/orbitron/v29/yMJMMIlzdpvBhQQL_SC3X9yhF25-T1nyGy6xpmI2YjU.woff2"
      >
        {task.title.toUpperCase()}
      </Text>

      {/* Task Description */}
      <Text
        position={[0, -0.1, 0.15]}
        fontSize={0.15 * customization.size}
        color="#a0a0a0"
        anchorX="center"
        anchorY="middle"
        maxWidth={4}
        font="https://fonts.gstatic.com/s/orbitron/v29/yMJMMIlzdpvBhQQL_SC3X9yhF25-T1nyGy6xpmI2YjU.woff2"
      >
        {task.description}
      </Text>

      {/* Priority Indicator */}
      <Box
        args={[0.3, 0.3, 0.1]}
        position={[1.8 * customization.size, 0.5 * customization.size, 0.15]}
      >
        <meshStandardMaterial
          color={getPriorityColor(task.priority)}
          emissive={getPriorityColor(task.priority)}
          emissiveIntensity={0.8}
        />
      </Box>

      {/* Priority Label */}
      <Text
        position={[1.8 * customization.size, 0.2 * customization.size, 0.15]}
        fontSize={0.12 * customization.size}
        color={getPriorityColor(task.priority)}
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/orbitron/v29/yMJMMIlzdpvBhQQL_SC3X9yhF25-T1nyGy6xpmI2YjU.woff2"
      >
        {task.priority.toUpperCase()}
      </Text>

      {/* Created Date */}
      <Text
        position={[0, -0.5, 0.15]}
        fontSize={0.1 * customization.size}
        color="#606060"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/orbitron/v29/yMJMMIlzdpvBhQQL_SC3X9yhF25-T1nyGy6xpmI2YjU.woff2"
      >
        {new Date(task.createdAt).toLocaleDateString()}
      </Text>

      {/* Decorative Corner Elements */}
      <Box args={[0.1, 0.1, 0.05]} position={[-2 * customization.size, 0.6 * customization.size, 0.15]}>
        <meshStandardMaterial
          color={cardColor}
          emissive={cardColor}
          emissiveIntensity={0.8}
        />
      </Box>
      <Box args={[0.1, 0.1, 0.05]} position={[2 * customization.size, 0.6 * customization.size, 0.15]}>
        <meshStandardMaterial
          color={cardColor}
          emissive={cardColor}
          emissiveIntensity={0.8}
        />
      </Box>
      <Box args={[0.1, 0.1, 0.05]} position={[-2 * customization.size, -0.6 * customization.size, 0.15]}>
        <meshStandardMaterial
          color={cardColor}
          emissive={cardColor}
          emissiveIntensity={0.8}
        />
      </Box>
      <Box args={[0.1, 0.1, 0.05]} position={[2 * customization.size, -0.6 * customization.size, 0.15]}>
        <meshStandardMaterial
          color={cardColor}
          emissive={cardColor}
          emissiveIntensity={0.8}
        />
      </Box>
    </group>
  )
}
