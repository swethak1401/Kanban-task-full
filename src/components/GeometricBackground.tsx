'use client'

import { useEffect, useRef } from 'react'

export default function GeometricBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Geometric shapes array
    const shapes: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
      rotation: number
      rotationSpeed: number
      type: 'triangle' | 'square' | 'hexagon' | 'line'
      opacity: number
    }> = []

    // Create geometric shapes
    const createShapes = () => {
      for (let i = 0; i < 30; i++) {
        const types: ('triangle' | 'square' | 'hexagon' | 'line')[] = ['triangle', 'square', 'hexagon', 'line']
        shapes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 40 + 20,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.01,
          type: types[Math.floor(Math.random() * types.length)],
          opacity: Math.random() * 0.1 + 0.02
        })
      }
    }

    // Draw triangle
    const drawTriangle = (x: number, y: number, size: number, rotation: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.beginPath()
      ctx.moveTo(0, -size / 2)
      ctx.lineTo(-size / 2, size / 2)
      ctx.lineTo(size / 2, size / 2)
      ctx.closePath()
      ctx.restore()
    }

    // Draw square
    const drawSquare = (x: number, y: number, size: number, rotation: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.beginPath()
      ctx.rect(-size / 2, -size / 2, size, size)
      ctx.restore()
    }

    // Draw hexagon
    const drawHexagon = (x: number, y: number, size: number, rotation: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.beginPath()
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3
        const px = Math.cos(angle) * size / 2
        const py = Math.sin(angle) * size / 2
        if (i === 0) {
          ctx.moveTo(px, py)
        } else {
          ctx.lineTo(px, py)
        }
      }
      ctx.closePath()
      ctx.restore()
    }

    // Draw line
    const drawLine = (x: number, y: number, size: number, rotation: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.beginPath()
      ctx.moveTo(-size / 2, 0)
      ctx.lineTo(size / 2, 0)
      ctx.restore()
    }

    // Update shapes
    const updateShapes = () => {
      shapes.forEach(shape => {
        // Move shapes
        shape.x += shape.vx
        shape.y += shape.vy
        shape.rotation += shape.rotationSpeed

        // Boundary check
        if (shape.x < -shape.size) shape.x = canvas.width + shape.size
        if (shape.x > canvas.width + shape.size) shape.x = -shape.size
        if (shape.y < -shape.size) shape.y = canvas.height + shape.size
        if (shape.y > canvas.height + shape.size) shape.y = -shape.size

        // Subtle pulsing opacity
        shape.opacity = 0.02 + Math.sin(Date.now() * 0.001 + shape.x * 0.01) * 0.03
      })
    }

    // Draw shapes
    const draw = () => {
      // Clear canvas with blackish grey gradient background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      gradient.addColorStop(0, '#0f0f0f')    // Very dark grey/black
      gradient.addColorStop(0.3, '#1a1a1a')  // Dark grey
      gradient.addColorStop(0.7, '#262626')  // Slightly lighter dark grey
      gradient.addColorStop(1, '#1a1a1a')    // Dark grey
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw grid pattern
      ctx.strokeStyle = 'rgba(75, 75, 75, 0.02)' // Darker grid with very low opacity
      ctx.lineWidth = 1
      const gridSize = 50
      for (let x = 0; x <= canvas.width; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }
      for (let y = 0; y <= canvas.height; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }

      // Draw geometric shapes
      shapes.forEach(shape => {
        ctx.globalAlpha = shape.opacity
        ctx.strokeStyle = '#4a4a4a' // Darker grey for shapes
        ctx.fillStyle = 'rgba(74, 74, 74, 0.03)' // Very subtle fill
        ctx.lineWidth = 1.5

        switch (shape.type) {
          case 'triangle':
            drawTriangle(shape.x, shape.y, shape.size, shape.rotation)
            break
          case 'square':
            drawSquare(shape.x, shape.y, shape.size, shape.rotation)
            break
          case 'hexagon':
            drawHexagon(shape.x, shape.y, shape.size, shape.rotation)
            break
          case 'line':
            drawLine(shape.x, shape.y, shape.size, shape.rotation)
            break
        }

        ctx.stroke()
        ctx.fill()
      })

      ctx.globalAlpha = 1
    }

    // Animation loop
    const animate = () => {
      updateShapes()
      draw()
      requestAnimationFrame(animate)
    }

    // Initialize
    createShapes()
    animate()

    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #0f0f0f 100%)' }}
    />
  )
}
