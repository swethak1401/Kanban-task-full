'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, 
  Clock, 
  BarChart3, 
  Calendar, 
  Target, 
  Award,
  TrendingUp,
  Activity,
  CheckCircle,
  Timer
} from 'lucide-react'
import { useTaskStore } from '@/store/taskStore'
import GoalSetter from './GoalSetter'
import ReportViewer from './ReportViewer'
import Scheduler from './Scheduler'

interface ProductivityDashboardProps {
  isOpen: boolean
  onClose: () => void
}

export default function ProductivityDashboard({ isOpen, onClose }: ProductivityDashboardProps) {
  const { board } = useTaskStore()
  const [timeSpent, setTimeSpent] = useState(0)
  const [dailyGoal, setDailyGoal] = useState(8) // hours
  const [streak, setStreak] = useState(5)
  const [showGoalSetter, setShowGoalSetter] = useState(false)
  const [showReportViewer, setShowReportViewer] = useState(false)
  const [showScheduler, setShowScheduler] = useState(false)
  const [showTimerModal, setShowTimerModal] = useState(false)
  const [savedGoals, setSavedGoals] = useState({
    weeklyTasks: 35,
    monthlyProjects: 3
  })

  // Calculate task statistics
  const totalTasks = board.columns.reduce((acc, col) => acc + col.tasks.length, 0)
  const completedTasks = board.columns.find(col => col.id === 'done')?.tasks.length || 0
  const inProgressTasks = board.columns.find(col => col.id === 'inprogress')?.tasks.length || 0
  const todoTasks = board.columns.find(col => col.id === 'todo')?.tasks.length || 0
  
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  // Mock productivity data (in a real app, this would come from a proper store)
  const [productivityData] = useState({
    weeklyStats: [
      { day: 'Mon', tasks: 8, hours: 7.5 },
      { day: 'Tue', tasks: 6, hours: 6.2 },
      { day: 'Wed', tasks: 10, hours: 8.1 },
      { day: 'Thu', tasks: 7, hours: 7.8 },
      { day: 'Fri', tasks: 9, hours: 8.5 },
      { day: 'Sat', tasks: 4, hours: 4.2 },
      { day: 'Sun', tasks: 3, hours: 3.1 }
    ],
    achievements: [
      { title: 'Early Bird', description: 'Started work before 8 AM', earned: true },
      { title: 'Task Master', description: 'Completed 10+ tasks in a day', earned: true },
      { title: 'Focus Champion', description: 'Maintained focus for 4+ hours', earned: false },
      { title: 'Consistent Worker', description: '7-day work streak', earned: true }
    ]
  })

  // Simulate time tracking
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeSpent(prev => prev + 1)
    }, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [])

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  const progressPercent = (timeSpent / 60 / dailyGoal) * 100

  const handleGoalSave = (newGoal: number) => {
    setDailyGoal(newGoal)
    localStorage.setItem('dailyGoal', newGoal.toString())
    
    // Also load the updated goals from localStorage
    const savedProductivityGoals = localStorage.getItem('productivityGoals')
    if (savedProductivityGoals) {
      try {
        const goals = JSON.parse(savedProductivityGoals)
        setSavedGoals({
          weeklyTasks: goals.weeklyTasks || 35,
          monthlyProjects: goals.monthlyProjects || 3
        })
      } catch (error) {
        console.error('Error loading updated goals:', error)
      }
    }
  }

  const startTimer = () => {
    setShowTimerModal(true)
    // This will open the timer functionality
  }

  // Load saved goals on mount
  useEffect(() => {
    const savedGoal = localStorage.getItem('dailyGoal')
    if (savedGoal) {
      setDailyGoal(parseInt(savedGoal))
    }

    const savedProductivityGoals = localStorage.getItem('productivityGoals')
    if (savedProductivityGoals) {
      try {
        const goals = JSON.parse(savedProductivityGoals)
        setSavedGoals({
          weeklyTasks: goals.weeklyTasks || 35,
          monthlyProjects: goals.monthlyProjects || 3
        })
        if (goals.dailyHours) {
          setDailyGoal(goals.dailyHours)
        }
      } catch (error) {
        console.error('Error loading productivity goals:', error)
      }
    }
  }, [])

  if (!isOpen) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-gray-900/95 to-gray-800/95 rounded-2xl border border-gray-600/30 backdrop-blur-lg"
      >
        {/* Header */}
        <div className="sticky top-0 bg-gray-900/80 backdrop-blur-sm p-6 border-b border-gray-600/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <BarChart3 className="w-6 h-6 text-blue-400" />
              <h2 className="text-2xl font-bold text-white">Productivity Dashboard</h2>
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
        </div>

        <div className="p-6 space-y-6">
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 p-4 rounded-lg border border-blue-500/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-200 text-sm">Today's Focus</p>
                  <p className="text-2xl font-bold text-white">{formatTime(timeSpent)}</p>
                </div>
                <Clock className="w-8 h-8 text-blue-400" />
              </div>
              <div className="mt-2">
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(progressPercent, 100)}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  Goal: {dailyGoal}h ({Math.round(progressPercent)}%) • Weekly: {savedGoals.weeklyTasks} tasks
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 p-4 rounded-lg border border-green-500/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-200 text-sm">Completed</p>
                  <p className="text-2xl font-bold text-white">{completedTasks}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
              <p className="text-xs text-gray-400 mt-2">
                {completionRate}% completion rate
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 p-4 rounded-lg border border-orange-500/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-200 text-sm">In Progress</p>
                  <p className="text-2xl font-bold text-white">{inProgressTasks}</p>
                </div>
                <Activity className="w-8 h-8 text-orange-400" />
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Active tasks
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 p-4 rounded-lg border border-purple-500/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-200 text-sm">Streak</p>
                  <p className="text-2xl font-bold text-white">{streak} days</p>
                </div>
                <Award className="w-8 h-8 text-purple-400" />
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Monthly goal: {savedGoals.monthlyProjects} projects
              </p>
            </div>
          </div>

          {/* Weekly Progress Chart */}
          <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-600/30">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-blue-400" />
              Weekly Progress
            </h3>
            <div className="grid grid-cols-7 gap-2">
              {productivityData.weeklyStats.map((day, index) => (
                <div key={day.day} className="text-center">
                  <div className="mb-2">
                    <div 
                      className="bg-blue-500 rounded-t mx-auto transition-all duration-300"
                      style={{ 
                        height: `${(day.hours / 10) * 80}px`,
                        width: '24px'
                      }}
                    ></div>
                    <div 
                      className="bg-green-500 rounded-b mx-auto transition-all duration-300"
                      style={{ 
                        height: `${(day.tasks / 12) * 40}px`,
                        width: '24px'
                      }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-400">{day.day}</p>
                  <p className="text-xs text-white">{day.hours}h</p>
                  <p className="text-xs text-green-400">{day.tasks} tasks</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center mt-4 space-x-6 text-xs">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded mr-2"></div>
                <span className="text-gray-400">Hours Worked</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
                <span className="text-gray-400">Tasks Completed</span>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-600/30">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Award className="w-5 h-5 mr-2 text-yellow-400" />
              Achievements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {productivityData.achievements.map((achievement, index) => (
                <div 
                  key={index}
                  className={`p-4 rounded-lg border transition-all ${
                    achievement.earned
                      ? 'bg-yellow-500/20 border-yellow-500/30 text-yellow-200'
                      : 'bg-gray-700/50 border-gray-600/30 text-gray-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{achievement.title}</h4>
                      <p className="text-sm opacity-80">{achievement.description}</p>
                    </div>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      achievement.earned ? 'bg-yellow-500' : 'bg-gray-600'
                    }`}>
                      {achievement.earned && <Award className="w-4 h-4 text-gray-900" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-600/30">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Target className="w-5 h-5 mr-2 text-green-400" />
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={startTimer}
                className="p-4 bg-blue-500/20 border border-blue-500/30 rounded-lg text-center hover:bg-blue-500/30 transition-all"
              >
                <Timer className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                <p className="text-sm text-white">Start Timer</p>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowGoalSetter(true)}
                className="p-4 bg-green-500/20 border border-green-500/30 rounded-lg text-center hover:bg-green-500/30 transition-all"
              >
                <Target className="w-6 h-6 text-green-400 mx-auto mb-2" />
                <p className="text-sm text-white">Set Goal</p>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowReportViewer(true)}
                className="p-4 bg-purple-500/20 border border-purple-500/30 rounded-lg text-center hover:bg-purple-500/30 transition-all"
              >
                <BarChart3 className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                <p className="text-sm text-white">View Report</p>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowScheduler(true)}
                className="p-4 bg-orange-500/20 border border-orange-500/30 rounded-lg text-center hover:bg-orange-500/30 transition-all"
              >
                <Calendar className="w-6 h-6 text-orange-400 mx-auto mb-2" />
                <p className="text-sm text-white">Schedule</p>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Sub-modals */}
      <AnimatePresence>
        {showGoalSetter && (
          <GoalSetter
            isOpen={showGoalSetter}
            onClose={() => setShowGoalSetter(false)}
            currentGoal={dailyGoal}
            onSaveGoal={handleGoalSave}
          />
        )}
        {showReportViewer && (
          <ReportViewer
            isOpen={showReportViewer}
            onClose={() => setShowReportViewer(false)}
            taskData={board}
          />
        )}
        {showScheduler && (
          <Scheduler
            isOpen={showScheduler}
            onClose={() => setShowScheduler(false)}
          />
        )}
        {showTimerModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gray-800 p-6 rounded-lg border border-gray-600 max-w-md mx-4"
            >
              <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                <Timer className="w-5 h-5 mr-2 text-blue-400" />
                Start Focus Session
              </h3>
              <p className="text-gray-300 mb-4">
                This will close the dashboard and open the Pomodoro timer. 
                You can access analytics again anytime from the header.
              </p>
              <div className="flex space-x-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowTimerModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setShowTimerModal(false)
                    onClose() // Close dashboard
                    // Note: In a real app, you'd trigger the Pomodoro timer here
                    alert('Pomodoro timer would start here! Use the Pomodoro button in the header.')
                  }}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-500 transition-colors"
                >
                  Start Timer
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
