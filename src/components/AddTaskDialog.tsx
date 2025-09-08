'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Plus } from 'lucide-react'
import { useTaskStore } from '@/store/taskStore'

interface AddTaskDialogProps {
  isOpen: boolean
  onClose: () => void
}

export default function AddTaskDialog({ isOpen, onClose }: AddTaskDialogProps) {
  const { board, addTask } = useTaskStore()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium')
  const [selectedColumn, setSelectedColumn] = useState('todo')
  const [color, setColor] = useState('#06b6d4')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!title.trim()) return

    addTask(selectedColumn, {
      title: title.trim(),
      description: description.trim(),
      priority,
      status: selectedColumn as 'todo' | 'inprogress' | 'done',
      color,
      customization: {
        size: 1,
        opacity: 0.9,
        glowIntensity: 1
      }
    })

    // Reset form
    setTitle('')
    setDescription('')
    setPriority('medium')
    setSelectedColumn('todo')
    setColor('#06b6d4')
    onClose()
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
        className="w-full max-w-lg mx-4 p-6 bg-gradient-to-br from-space-dark/90 to-gray-900/90 rounded-2xl border border-space-cyan/30 cyber-glow hologram"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Plus className="w-6 h-6 text-blue-400" />
            <h2 className="text-xl font-bold text-white">
              New Task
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

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Task Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:border-blue-400 focus:outline-none"
              placeholder="Enter task title..."
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-cyber text-gray-300 mb-2">
              MISSION DESCRIPTION
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 bg-space-dark/50 border border-space-cyan/30 rounded-lg text-white font-cyber placeholder-gray-500 focus:border-space-cyan focus:outline-none resize-none"
              placeholder="Describe the mission objectives..."
            />
          </div>

          {/* Column Selection */}
          <div>
            <label className="block text-sm font-cyber text-gray-300 mb-2">
              INITIAL STATUS
            </label>
            <div className="grid grid-cols-3 gap-2">
              {board.columns.map((column) => (
                <motion.button
                  key={column.id}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedColumn(column.id)}
                  className={`p-3 rounded-lg border font-cyber text-sm transition-all ${
                    selectedColumn === column.id
                      ? 'border-space-cyan bg-space-cyan/20 text-white'
                      : 'border-gray-600/30 bg-space-dark/30 text-gray-400 hover:border-gray-400/50'
                  }`}
                >
                  {column.title.toUpperCase()}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-cyber text-gray-300 mb-2">
              PRIORITY LEVEL
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['low', 'medium', 'high'] as const).map((priorityLevel) => (
                <motion.button
                  key={priorityLevel}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setPriority(priorityLevel)}
                  className={`p-3 rounded-lg border font-cyber text-sm transition-all ${
                    priority === priorityLevel
                      ? 'border-space-cyan bg-space-cyan/20 text-white'
                      : 'border-gray-600/30 bg-space-dark/30 text-gray-400 hover:border-gray-400/50'
                  }`}
                >
                  {priorityLevel.toUpperCase()}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div>
            <label className="block text-sm font-cyber text-gray-300 mb-2">
              MISSION COLOR
            </label>
            <div className="grid grid-cols-5 gap-2 mb-3">
              {colorPresets.map((preset) => (
                <motion.button
                  key={preset}
                  type="button"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setColor(preset)}
                  className={`w-12 h-12 rounded-lg border-2 transition-all ${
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
              className="w-full h-12 bg-space-dark/50 border border-space-cyan/30 rounded-lg cursor-pointer"
            />
          </div>

          {/* Preview */}
          <div className="p-4 bg-space-dark/30 rounded-lg border border-space-cyan/20">
            <h4 className="text-sm font-cyber text-gray-300 mb-2">PREVIEW</h4>
            <div
              className="p-4 rounded-lg border transition-all duration-300"
              style={{
                backgroundColor: color + '20',
                borderColor: color + '50',
                boxShadow: `0 0 20px ${color}40`
              }}
            >
              <h5 className="font-cyber text-white text-sm">
                {title || 'Mission Title'}
              </h5>
              <p className="text-gray-300 text-xs mt-1">
                {description || 'Mission description'}
              </p>
              <div className="flex items-center justify-between mt-2">
                <span
                  className="inline-block px-2 py-1 text-xs rounded font-cyber"
                  style={{
                    backgroundColor: priority === 'high' ? '#ef4444' : priority === 'medium' ? '#f59e0b' : '#10b981',
                    color: 'white'
                  }}
                >
                  {priority.toUpperCase()}
                </span>
                <span className="text-xs text-gray-400 font-cyber">
                  {board.columns.find(col => col.id === selectedColumn)?.title.toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="px-6 py-3 text-gray-400 border border-gray-600/30 rounded-lg hover:text-white hover:border-gray-400/30 transition-all font-cyber"
            >
              CANCEL
            </motion.button>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-space-purple to-space-blue text-white border border-space-cyan/30 rounded-lg hover:border-space-cyan/60 transition-all cyber-glow font-cyber"
            >
              <Plus className="w-4 h-4" />
              <span>CREATE MISSION</span>
            </motion.button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  )
}
