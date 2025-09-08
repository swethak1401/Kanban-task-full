'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTaskStore } from '@/store/taskStore'
import TaskCard from './TaskCard'
import { Plus } from 'lucide-react'

export default function KanbanBoard() {
  const { board, addTask, moveTask } = useTaskStore()
  const [draggedTask, setDraggedTask] = useState<string | null>(null)
  const [draggedFrom, setDraggedFrom] = useState<string | null>(null)

  const handleDragStart = (taskId: string) => {
    setDraggedTask(taskId)
    // Find which column the task is currently in
    const sourceColumn = board.columns.find(col => 
      col.tasks.some(task => task.id === taskId)
    )
    setDraggedFrom(sourceColumn?.id || null)
  }

  const handleDragEnd = () => {
    setDraggedTask(null)
    setDraggedFrom(null)
  }

  const handleDrop = (columnId: string, e: React.DragEvent) => {
    e.preventDefault()
    if (draggedTask && draggedFrom && draggedFrom !== columnId) {
      moveTask(draggedTask, columnId)
    }
    setDraggedTask(null)
    setDraggedFrom(null)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  return (
    <div className="h-full overflow-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-full"
      >
        {/* Board Title */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-semibold text-gray-200 text-center mb-8"
        >
          Task Management Board
        </motion.h1>

        {/* Kanban Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full max-w-7xl mx-auto">
          {board.columns.map((column, index) => (
            <motion.div
              key={column.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            className="bg-gray-900/30 backdrop-blur-sm rounded-lg border border-gray-700/30 p-6 min-h-[600px] flex flex-col"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(column.id, e)}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div
                    className="w-3 h-3 rounded-full opacity-60"
                    style={{ backgroundColor: column.color }}
                  />
                  <h2 className="text-lg font-medium text-gray-200">
                    {column.title}
                  </h2>
                  <span className="bg-gray-600/30 text-gray-400 px-2 py-1 rounded text-xs font-light">
                    {column.tasks.length}
                  </span>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-1.5 text-gray-500 hover:text-gray-300 transition-colors"
                  title="Add new task"
                >
                  <Plus className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Tasks */}
              <div className="flex-1 space-y-4 overflow-y-auto">
                {column.tasks.map((task, taskIndex) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    index={taskIndex}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                    isDragging={draggedTask === task.id}
                  />
                ))}
                
                {/* Empty State */}
                {column.tasks.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    <div className="text-4xl mb-2">📝</div>
                    <p>No tasks yet</p>
                    <p className="text-sm">Add a new task to get started</p>
                  </div>
                )}
              </div>

              {/* Drop Zone */}
              <div
                className={`mt-4 p-4 border-2 border-dashed rounded-lg transition-all ${
                  draggedTask
                    ? 'border-blue-400 bg-blue-400/10'
                    : 'border-gray-600 bg-gray-700/20'
                }`}
              >
                <p className="text-center text-gray-400 text-sm">
                  {draggedTask ? 'Drop task here' : 'Drag tasks here'}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
