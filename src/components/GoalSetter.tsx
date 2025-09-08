'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, Target, Save } from 'lucide-react'

interface GoalSetterProps {
  isOpen: boolean
  onClose: () => void
  currentGoal: number
  onSaveGoal: (goal: number) => void
}

export default function GoalSetter({ isOpen, onClose, currentGoal, onSaveGoal }: GoalSetterProps) {
  const [dailyHours, setDailyHours] = useState(currentGoal)
  const [weeklyTasks, setWeeklyTasks] = useState(35)
  const [monthlyProjects, setMonthlyProjects] = useState(3)

  // Load saved goals on component mount
  useEffect(() => {
    const savedGoals = localStorage.getItem('productivityGoals')
    if (savedGoals) {
      try {
        const goals = JSON.parse(savedGoals)
        setDailyHours(goals.dailyHours || currentGoal)
        setWeeklyTasks(goals.weeklyTasks || 35)
        setMonthlyProjects(goals.monthlyProjects || 3)
      } catch (error) {
        console.error('Error loading saved goals:', error)
      }
    }
  }, [currentGoal, isOpen])

  const handleSave = () => {
    onSaveGoal(dailyHours)
    // Save other goals to localStorage
    localStorage.setItem('productivityGoals', JSON.stringify({
      dailyHours,
      weeklyTasks,
      monthlyProjects
    }))
    onClose()
  }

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
        className="w-full max-w-md mx-4 p-6 bg-gradient-to-br from-gray-900/95 to-gray-800/95 rounded-2xl border border-gray-600/30 backdrop-blur-lg"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Target className="w-6 h-6 text-green-400" />
            <h2 className="text-xl font-bold text-white">Set Goals</h2>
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

        <div className="space-y-6">
          {/* Daily Hours Goal */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Daily Focus Hours
            </label>
            <div className="flex items-center space-x-4">
              <input
                type="range"
                min="1"
                max="16"
                value={dailyHours}
                onChange={(e) => setDailyHours(parseInt(e.target.value))}
                className="flex-1 accent-green-500"
              />
              <span className="text-white font-semibold w-12 text-center">
                {dailyHours}h
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Recommended: 6-8 hours per day
            </p>
          </div>

          {/* Weekly Tasks Goal */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Weekly Tasks Target
            </label>
            <div className="flex items-center space-x-4">
              <input
                type="range"
                min="10"
                max="100"
                value={weeklyTasks}
                onChange={(e) => setWeeklyTasks(parseInt(e.target.value))}
                className="flex-1 accent-blue-500"
              />
              <span className="text-white font-semibold w-12 text-center">
                {weeklyTasks}
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Average: 5 tasks per day
            </p>
          </div>

          {/* Monthly Projects Goal */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Monthly Projects
            </label>
            <div className="flex items-center space-x-4">
              <input
                type="range"
                min="1"
                max="10"
                value={monthlyProjects}
                onChange={(e) => setMonthlyProjects(parseInt(e.target.value))}
                className="flex-1 accent-purple-500"
              />
              <span className="text-white font-semibold w-12 text-center">
                {monthlyProjects}
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Major projects or milestones
            </p>
          </div>

          {/* Preview */}
          <div className="bg-gray-800/50 p-4 rounded-lg">
            <h4 className="text-sm font-medium text-gray-300 mb-2">Goal Summary</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Daily Focus:</span>
                <span className="text-white">{dailyHours} hours</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Weekly Tasks:</span>
                <span className="text-white">{weeklyTasks} tasks</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Monthly Projects:</span>
                <span className="text-white">{monthlyProjects} projects</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-3 mt-6">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="px-4 py-2 text-gray-400 border border-gray-600/30 rounded-lg hover:text-white hover:border-gray-400/30 transition-all"
          >
            Cancel
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSave}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-500 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Save Goals</span>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}
