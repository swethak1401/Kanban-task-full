'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Plus, 
  Settings, 
  Palette, 
  Timer, 
  BarChart3, 
  CheckSquare,
  Clock,
  Target,
  LogOut,
  User
} from 'lucide-react'
import { useTaskStore } from '@/store/taskStore'
import { useAuth } from '@/contexts/AuthContext'
import TaskCustomizer from './TaskCustomizer'
import AddTaskDialog from './AddTaskDialog'
import PomodoroTimer from './PomodoroTimer'
import ProductivityDashboard from './ProductivityDashboard'
import DebugStorage from './DebugStorage'

export default function Header() {
  const [showAddTask, setShowAddTask] = useState(false)
  const [showCustomizer, setShowCustomizer] = useState(false)
  const [showPomodoro, setShowPomodoro] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [showDebugStorage, setShowDebugStorage] = useState(false)
  const [currentTime, setCurrentTime] = useState('')
  const [mounted, setMounted] = useState(false)
  const { selectedTask, board } = useTaskStore()
  const { user, logout } = useAuth()

  // Handle client-side mounting
  useEffect(() => {
    setMounted(true)
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleTimeString())
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  // Calculate quick stats
  const totalTasks = board.columns.reduce((acc, col) => acc + col.tasks.length, 0)
  const completedTasks = board.columns.find(col => col.id === 'done')?.tasks.length || 0

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-0 left-0 right-0 z-20 p-6 bg-black/30 backdrop-blur-md border-b border-gray-800/30"
      >
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center space-x-4"
          >
            <div className="relative">
              <CheckSquare className="w-7 h-7 text-gray-300" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-white">
                TaskFlow Pro
              </h1>
              <p className="text-xs text-gray-400 font-light">
                Productivity Dashboard
              </p>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center space-x-3"
          >
            {/* Add Task Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowAddTask(true)}
              className="flex items-center space-x-2 px-3 py-2 bg-gray-700/50 text-gray-200 rounded-md hover:bg-gray-600/50 transition-all duration-200 border border-gray-600/30"
            >
              <Plus className="w-4 h-4" />
              <span className="text-sm font-normal">New Task</span>
            </motion.button>

            {/* Pomodoro Timer Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowPomodoro(true)}
              className="flex items-center space-x-2 px-3 py-2 bg-gray-700/50 text-gray-200 rounded-md hover:bg-gray-600/50 transition-all duration-200 border border-gray-600/30"
            >
              <Timer className="w-4 h-4" />
              <span className="text-sm font-normal">Pomodoro</span>
            </motion.button>

            {/* Dashboard Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowDashboard(true)}
              className="flex items-center space-x-2 px-3 py-2 bg-gray-700/50 text-gray-200 rounded-md hover:bg-gray-600/50 transition-all duration-200 border border-gray-600/30"
            >
              <BarChart3 className="w-4 h-4" />
              <span className="text-sm font-normal">Analytics</span>
            </motion.button>

            {/* Customizer Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowCustomizer(true)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-all duration-200 border ${
                selectedTask
                  ? 'bg-gray-600/50 text-gray-200 hover:bg-gray-500/50 border-gray-500/30'
                  : 'bg-gray-800/50 text-gray-500 cursor-not-allowed border-gray-700/30'
              }`}
              disabled={!selectedTask}
            >
              <Palette className="w-4 h-4" />
              <span className="text-sm font-normal">Customize</span>
            </motion.button>

            {/* Settings Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowSettings(true)}
              className="flex items-center space-x-2 px-3 py-2 bg-gray-700/50 text-gray-200 rounded-md hover:bg-gray-600/50 transition-all duration-200 border border-gray-600/30"
            >
              <Settings className="w-4 h-4" />
              <span className="text-sm font-normal">Settings</span>
            </motion.button>

            {/* User Profile & Logout */}
            <div className="flex items-center space-x-3 ml-6">
              <div className="flex items-center space-x-2 px-3 py-2 bg-gray-700/30 rounded-md border border-gray-600/30">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-300">{user?.name || 'User'}</span>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={logout}
                className="flex items-center space-x-2 px-3 py-2 bg-red-600/20 text-red-400 rounded-md hover:bg-red-600/30 transition-all duration-200 border border-red-600/30"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-normal">Logout</span>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Status Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-4 flex items-center justify-between text-xs"
        >
          <div className="flex items-center space-x-6 text-gray-400">
            <div className="flex items-center space-x-2">
              <Target className="w-4 h-4 text-blue-400" />
              <span>Total Tasks: {totalTasks}</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckSquare className="w-4 h-4 text-green-400" />
              <span>Completed: {completedTasks}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-purple-400" />
              <span>{mounted ? currentTime : '--:--:--'}</span>
            </div>
          </div>
          {selectedTask && (
            <div className="flex items-center space-x-2 text-blue-400">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
              <span>Selected: {selectedTask.title}</span>
            </div>
          )}
        </motion.div>
      </motion.header>

      {/* Dialogs */}
      <AnimatePresence>
        {showAddTask && (
          <AddTaskDialog
            isOpen={showAddTask}
            onClose={() => setShowAddTask(false)}
          />
        )}
        {showCustomizer && selectedTask && (
          <TaskCustomizer
            isOpen={showCustomizer}
            onClose={() => setShowCustomizer(false)}
            task={selectedTask}
          />
        )}
        {showPomodoro && (
          <PomodoroTimer
            isOpen={showPomodoro}
            onClose={() => setShowPomodoro(false)}
          />
        )}
        {showDashboard && (
          <ProductivityDashboard
            isOpen={showDashboard}
            onClose={() => setShowDashboard(false)}
          />
        )}
        {showSettings && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gray-800 p-6 rounded-lg border border-gray-600"
            >
              <h3 className="text-lg font-bold text-white mb-4">Settings</h3>
              <div className="space-y-4 mb-4">
                <p className="text-gray-400">Settings panel coming soon...</p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setShowSettings(false)
                    setShowDebugStorage(true)
                  }}
                  className="w-full px-4 py-2 bg-green-600 text-white rounded hover:bg-green-500 transition-colors"
                >
                  Debug Storage (View Saved Data)
                </motion.button>
              </div>
              <button
                onClick={() => setShowSettings(false)}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-500 transition-colors"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
        {showDebugStorage && (
          <DebugStorage
            isOpen={showDebugStorage}
            onClose={() => setShowDebugStorage(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}