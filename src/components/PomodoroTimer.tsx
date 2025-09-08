'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, RotateCcw, Timer, Coffee, Target } from 'lucide-react'

interface PomodoroTimerProps {
  isOpen: boolean
  onClose: () => void
}

export default function PomodoroTimer({ isOpen, onClose }: PomodoroTimerProps) {
  const [timeLeft, setTimeLeft] = useState(25 * 60) // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false)
  const [mode, setMode] = useState<'work' | 'shortBreak' | 'longBreak'>('work')
  const [session, setSession] = useState(1)
  const [completedSessions, setCompletedSessions] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const modes = {
    work: { duration: 25 * 60, label: 'Focus Time', icon: Target, color: '#ef4444' },
    shortBreak: { duration: 5 * 60, label: 'Short Break', icon: Coffee, color: '#10b981' },
    longBreak: { duration: 15 * 60, label: 'Long Break', icon: Coffee, color: '#3b82f6' }
  }

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false)
            handleSessionComplete()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning, timeLeft])

  const handleSessionComplete = () => {
    // Play notification sound (browser notification)
    if ('Notification' in window) {
      new Notification('Pomodoro Timer', {
        body: `${modes[mode].label} completed!`,
        icon: '/favicon.ico'
      })
    }

    if (mode === 'work') {
      setCompletedSessions(prev => prev + 1)
      const nextMode = session % 4 === 0 ? 'longBreak' : 'shortBreak'
      setMode(nextMode)
      setTimeLeft(modes[nextMode].duration)
      if (session % 4 === 0) {
        setSession(1)
      } else {
        setSession(prev => prev + 1)
      }
    } else {
      setMode('work')
      setTimeLeft(modes.work.duration)
    }
  }

  const toggleTimer = () => {
    setIsRunning(!isRunning)
  }

  const resetTimer = () => {
    setIsRunning(false)
    setTimeLeft(modes[mode].duration)
  }

  const switchMode = (newMode: 'work' | 'shortBreak' | 'longBreak') => {
    setIsRunning(false)
    setMode(newMode)
    setTimeLeft(modes[newMode].duration)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const progress = ((modes[mode].duration - timeLeft) / modes[mode].duration) * 100

  // Request notification permission on component mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  if (!isOpen) return null

  const CurrentIcon = modes[mode].icon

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
        className="w-full max-w-md mx-4 p-8 bg-gradient-to-br from-gray-900/95 to-gray-800/95 rounded-2xl border border-gray-600/30 backdrop-blur-lg"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <CurrentIcon 
              className="w-8 h-8 mr-3" 
              style={{ color: modes[mode].color }}
            />
            <h2 className="text-2xl font-bold text-white">
              {modes[mode].label}
            </h2>
          </div>
          <p className="text-gray-400">Session {session} • {completedSessions} completed</p>
        </div>

        {/* Timer Display */}
        <div className="relative mb-8">
          {/* Progress Ring */}
          <div className="relative w-48 h-48 mx-auto">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke={modes[mode].color}
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 45}`}
                strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl font-mono font-bold text-white mb-2">
                  {formatTime(timeLeft)}
                </div>
                <div className="text-sm text-gray-400">
                  {isRunning ? 'Running' : 'Paused'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mode Selector */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          {Object.entries(modes).map(([key, modeData]) => (
            <motion.button
              key={key}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => switchMode(key as any)}
              className={`p-3 rounded-lg text-xs font-medium transition-all ${
                mode === key
                  ? 'text-white border-2'
                  : 'bg-gray-800/50 text-gray-400 border border-gray-600/30 hover:bg-gray-700/50'
              }`}
              style={{
                backgroundColor: mode === key ? `${modeData.color}20` : undefined,
                borderColor: mode === key ? modeData.color : undefined
              }}
            >
              {modeData.label}
            </motion.button>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center space-x-4 mb-6">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTimer}
            className="flex items-center justify-center w-16 h-16 rounded-full text-white transition-all"
            style={{ backgroundColor: modes[mode].color }}
          >
            {isRunning ? (
              <Pause className="w-6 h-6" />
            ) : (
              <Play className="w-6 h-6 ml-1" />
            )}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={resetTimer}
            className="flex items-center justify-center w-12 h-12 bg-gray-700 rounded-full text-gray-300 hover:text-white transition-all"
          >
            <RotateCcw className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="text-center p-3 bg-gray-800/50 rounded-lg">
            <div className="text-2xl font-bold text-white">{completedSessions}</div>
            <div className="text-xs text-gray-400">Sessions Today</div>
          </div>
          <div className="text-center p-3 bg-gray-800/50 rounded-lg">
            <div className="text-2xl font-bold text-white">{Math.floor(completedSessions * 25 / 60)}h {(completedSessions * 25) % 60}m</div>
            <div className="text-xs text-gray-400">Focus Time</div>
          </div>
        </div>

        {/* Close Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onClose}
          className="w-full py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-all"
        >
          Close Timer
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
