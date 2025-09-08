'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, Palette, Zap, Eye, Trash2 } from 'lucide-react'
import { Task } from '@/types/task'
import { useTaskStore } from '@/store/taskStore'

interface TaskCustomizerProps {
  isOpen: boolean
  onClose: () => void
  task: Task
}

export default function TaskCustomizer({ isOpen, onClose, task }: TaskCustomizerProps) {
  const { updateTask, updateTaskCustomization, deleteTask } = useTaskStore()
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description)
  const [priority, setPriority] = useState(task.priority)
  const [color, setColor] = useState(task.color || '#06b6d4')
  const [size, setSize] = useState(task.customization?.size || 1)
  const [opacity, setOpacity] = useState(task.customization?.opacity || 0.9)
  const [glowIntensity, setGlowIntensity] = useState(task.customization?.glowIntensity || 1)

  useEffect(() => {
    if (isOpen) {
      setTitle(task.title)
      setDescription(task.description)
      setPriority(task.priority)
      setColor(task.color || '#06b6d4')
      setSize(task.customization?.size || 1)
      setOpacity(task.customization?.opacity || 0.9)
      setGlowIntensity(task.customization?.glowIntensity || 1)
    }
  }, [isOpen, task])

  const handleSave = () => {
    updateTask(task.id, {
      title,
      description,
      priority,
      color
    })

    updateTaskCustomization(task.id, {
      size,
      opacity,
      glowIntensity
    })

    onClose()
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id)
      onClose()
    }
  }

  const colorPresets = [
    '#06b6d4', // cyan
    '#3b82f6', // blue
    '#6366f1', // indigo
    '#8b5cf6', // purple
    '#ec4899', // pink
    '#ef4444', // red
    '#f59e0b', // amber
    '#10b981', // emerald
    '#84cc16', // lime
    '#f97316'  // orange
  ]

  if (!isOpen) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-2xl mx-4 p-6 bg-gradient-to-br from-space-dark/90 to-gray-900/90 rounded-2xl border border-space-cyan/30 cyber-glow hologram"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Palette className="w-6 h-6 text-space-cyan" />
            <h2 className="text-xl font-bold text-white font-cyber">
              CUSTOMIZE TASK
            </h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Basic Properties */}
          <div className="space-y-4">
            <h3 className="text-lg font-cyber text-space-cyan mb-4">BASIC PROPERTIES</h3>
            
            {/* Title */}
            <div>
              <label className="block text-sm font-cyber text-gray-300 mb-2">
                TASK TITLE
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 bg-space-dark/50 border border-space-cyan/30 rounded-lg text-white font-cyber placeholder-gray-500 focus:border-space-cyan focus:outline-none"
                placeholder="Enter task title..."
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-cyber text-gray-300 mb-2">
                DESCRIPTION
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full px-4 py-2 bg-space-dark/50 border border-space-cyan/30 rounded-lg text-white font-cyber placeholder-gray-500 focus:border-space-cyan focus:outline-none resize-none"
                placeholder="Enter task description..."
              />
            </div>

            {/* Priority */}
            <div>
              <label className="block text-sm font-cyber text-gray-300 mb-2">
                PRIORITY LEVEL
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
                className="w-full px-4 py-2 bg-space-dark/50 border border-space-cyan/30 rounded-lg text-white font-cyber focus:border-space-cyan focus:outline-none"
              >
                <option value="low">LOW PRIORITY</option>
                <option value="medium">MEDIUM PRIORITY</option>
                <option value="high">HIGH PRIORITY</option>
              </select>
            </div>
          </div>

          {/* Visual Customization */}
          <div className="space-y-4">
            <h3 className="text-lg font-cyber text-space-cyan mb-4">VISUAL CUSTOMIZATION</h3>

            {/* Color */}
            <div>
              <label className="block text-sm font-cyber text-gray-300 mb-2">
                TASK COLOR
              </label>
              <div className="grid grid-cols-5 gap-2 mb-3">
                {colorPresets.map((preset) => (
                  <motion.button
                    key={preset}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setColor(preset)}
                    className={`w-10 h-10 rounded-lg border-2 transition-all ${
                      color === preset
                        ? 'border-white scale-110'
                        : 'border-gray-600 hover:border-gray-400'
                    }`}
                    style={{ backgroundColor: preset }}
                  />
                ))}
              </div>
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full h-10 bg-space-dark/50 border border-space-cyan/30 rounded-lg cursor-pointer"
              />
            </div>

            {/* Size */}
            <div>
              <label className="block text-sm font-cyber text-gray-300 mb-2">
                SIZE: {size.toFixed(1)}x
              </label>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={size}
                onChange={(e) => setSize(parseFloat(e.target.value))}
                className="w-full accent-space-cyan"
              />
            </div>

            {/* Opacity */}
            <div>
              <label className="block text-sm font-cyber text-gray-300 mb-2">
                OPACITY: {Math.round(opacity * 100)}%
              </label>
              <input
                type="range"
                min="0.3"
                max="1"
                step="0.1"
                value={opacity}
                onChange={(e) => setOpacity(parseFloat(e.target.value))}
                className="w-full accent-space-cyan"
              />
            </div>

            {/* Glow Intensity */}
            <div>
              <label className="block text-sm font-cyber text-gray-300 mb-2">
                GLOW INTENSITY: {glowIntensity.toFixed(1)}x
              </label>
              <input
                type="range"
                min="0"
                max="3"
                step="0.1"
                value={glowIntensity}
                onChange={(e) => setGlowIntensity(parseFloat(e.target.value))}
                className="w-full accent-space-cyan"
              />
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="mt-6 p-4 bg-space-dark/30 rounded-lg border border-space-cyan/20">
          <h4 className="text-sm font-cyber text-gray-300 mb-2">PREVIEW</h4>
          <div
            className="p-4 rounded-lg border transition-all duration-300"
            style={{
              backgroundColor: color + '20',
              borderColor: color + '50',
              opacity: opacity,
              transform: `scale(${Math.min(size, 1.2)})`,
              boxShadow: `0 0 ${glowIntensity * 20}px ${color}40`
            }}
          >
            <h5 className="font-cyber text-white text-sm">{title || 'Task Title'}</h5>
            <p className="text-gray-300 text-xs mt-1">{description || 'Task description'}</p>
            <span
              className="inline-block mt-2 px-2 py-1 text-xs rounded font-cyber"
              style={{
                backgroundColor: priority === 'high' ? '#ef4444' : priority === 'medium' ? '#f59e0b' : '#10b981',
                color: 'white'
              }}
            >
              {priority.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mt-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDelete}
            className="flex items-center space-x-2 px-4 py-2 bg-red-600/20 text-red-400 border border-red-600/30 rounded-lg hover:bg-red-600/30 transition-all"
          >
            <Trash2 className="w-4 h-4" />
            <span className="font-cyber">DELETE</span>
          </motion.button>

          <div className="flex items-center space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="px-6 py-2 text-gray-400 border border-gray-600/30 rounded-lg hover:text-white hover:border-gray-400/30 transition-all font-cyber"
            >
              CANCEL
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              className="px-6 py-2 bg-gradient-to-r from-space-purple to-space-blue text-white border border-space-cyan/30 rounded-lg hover:border-space-cyan/60 transition-all cyber-glow font-cyber"
            >
              SAVE CHANGES
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
