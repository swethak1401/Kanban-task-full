'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, User, Flag, Calendar } from 'lucide-react'
import { Task } from '@/types/task'
import { useTaskStore } from '@/store/taskStore'

interface TaskCardProps {
  task: Task
  index: number
  onDragStart: (taskId: string) => void
  onDragEnd: () => void
  isDragging: boolean
}

export default function TaskCard({ task, index, onDragStart, onDragEnd, isDragging }: TaskCardProps) {
  const { setSelectedTask, selectedTask } = useTaskStore()
  const [isHovered, setIsHovered] = useState(false)

  const isSelected = selectedTask?.id === task.id

  const handleDragStart = (e: React.DragEvent) => {
    onDragStart(task.id)
    e.dataTransfer.setData('text/plain', task.id)
  }

  const handleClick = () => {
    setSelectedTask(isSelected ? null : task)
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
        return '#6b7280'
    }
  }

  const getPriorityIcon = (priority: string) => {
    const color = getPriorityColor(priority)
    return <Flag className="w-4 h-4" style={{ color }} />
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: isDragging ? 0.5 : 1, 
        y: 0,
        scale: isSelected ? 1.02 : 1
      }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -2 }}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`bg-gray-800/40 backdrop-blur-sm rounded-md p-4 border cursor-pointer transition-all duration-200 ${
        isSelected
          ? 'border-gray-500/60 bg-gray-700/30'
          : 'border-gray-700/40 hover:border-gray-600/60 hover:bg-gray-800/50'
      }`}
      style={{
        backgroundColor: task.color ? `${task.color}10` : undefined,
        borderColor: isSelected ? '#6b7280' : task.color ? `${task.color}30` : undefined
      }}
    >
      {/* Priority and Status */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          {getPriorityIcon(task.priority)}
          <span className="text-xs font-medium text-gray-400 uppercase">
            {task.priority}
          </span>
        </div>
        <div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: task.color || '#6b7280' }}
        />
      </div>

      {/* Task Title */}
      <h3 className="text-gray-200 font-medium mb-2 line-clamp-2">
        {task.title}
      </h3>

      {/* Task Description */}
      {task.description && (
        <p className="text-gray-400 text-sm mb-3 line-clamp-2 font-light">
          {task.description}
        </p>
      )}

      {/* Task Meta */}
      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1">
            <Calendar className="w-3 h-3" />
            <span>{new Date(task.createdAt).toLocaleDateString()}</span>
          </div>
          {task.updatedAt !== task.createdAt && (
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>Updated</span>
            </div>
          )}
        </div>
      </div>

      {/* Customization Indicator */}
      {task.customization && (
        <div className="mt-3 flex items-center space-x-2">
          <div className="text-xs text-gray-500">
            Customized
          </div>
          <div className="flex space-x-1">
            {task.customization.size !== 1 && (
              <div className="w-2 h-2 bg-blue-400 rounded-full" title="Custom size" />
            )}
            {task.customization.opacity !== 0.9 && (
              <div className="w-2 h-2 bg-green-400 rounded-full" title="Custom opacity" />
            )}
            {task.customization.glowIntensity !== 1 && (
              <div className="w-2 h-2 bg-purple-400 rounded-full" title="Custom glow" />
            )}
          </div>
        </div>
      )}

      {/* Hover Effect */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none rounded-lg"
        />
      )}

      {/* Selection Glow */}
      {isSelected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-blue-400/10 pointer-events-none rounded-lg"
        />
      )}
    </motion.div>
  )
}
